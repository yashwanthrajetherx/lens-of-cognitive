/* ---------- grab elements ---------- */
const grid = document.getElementById("topics");
const toggle = document.getElementById("theme-toggle");
const html = document.documentElement;
const canvas = document.getElementById("fx");
const ctx = canvas.getContext("2d");
const panel = document.getElementById("panel");
const overlay = document.getElementById("overlay");
const panelTitle = document.getElementById("panel-title");
const panelAbout = document.getElementById("panel-about");
const filtersBox = document.getElementById("filters");
const list = document.getElementById("resource-list");

let animating = false;
let currentTopic = null;

/* ---------- resource panel ---------- */
function openPanel(topic) {
  currentTopic = topic;
  panelTitle.textContent = topic.name;
  panelAbout.textContent = topic.about;
  buildFilters(topic);
  showResources("All");
  panel.classList.add("open");
  overlay.classList.add("open");
  panel.scrollTop = 0;
}

function closePanel() {
  panel.classList.remove("open");
  overlay.classList.remove("open");
}

function buildFilters(topic) {
  filtersBox.innerHTML = "";

  // collect each type once: ["All", "Course", "Video", ...]
  const types = ["All"];
  topic.resources.forEach(function (r) {
    if (!types.includes(r.type)) types.push(r.type);
  });

  types.forEach(function (type) {
    const btn = document.createElement("button");
    btn.className = "filter";
    btn.textContent = type;
    btn.addEventListener("click", function () {
      showResources(type);
    });
    filtersBox.appendChild(btn);
  });
}

function showResources(type) {
  // highlight the active filter button
  Array.from(filtersBox.children).forEach(function (btn) {
    btn.classList.toggle("active", btn.textContent === type);
  });

  list.innerHTML = "";
  const shown = currentTopic.resources.filter(function (r) {
    return type === "All" || r.type === type;
  });

  shown.forEach(function (r, i) {
    const li = document.createElement("li");
    li.style.animationDelay = i * 60 + "ms"; // staggered entrance

    const a = document.createElement("a");
    a.href = r.url;
    a.target = "_blank";
    a.rel = "noopener noreferrer";

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = r.type + " · ";

    const level = document.createElement("span");
    level.className = "level";
    level.textContent = r.level;
    tag.appendChild(level);

    const title = document.createElement("div");
    title.textContent = r.title;

    a.appendChild(tag);
    a.appendChild(title);
    li.appendChild(a);
    list.appendChild(li);
  });
}

document.getElementById("close-panel").addEventListener("click", closePanel);
overlay.addEventListener("click", closePanel);
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") closePanel();
});

/* ---------- topic cards ---------- */
topics.forEach(function (topic) {
  const card = document.createElement("div");
  card.className = "card";
  card.tabIndex = 0; // lets keyboard users reach the card with Tab
  card.innerHTML =
    "<h3>" + topic.name + "</h3>" +
    "<p>" + topic.short + "</p>" +
    "<span class='count'>" + topic.resources.length + " resources →</span>";

  card.addEventListener("click", function () {
    openPanel(topic);
  });
  card.addEventListener("keydown", function (e) {
    if (e.key === "Enter") openPanel(topic);
  });
  grid.appendChild(card);
});

/* ---------- theme ---------- */
function setTheme(theme) {
  html.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
}

const saved = localStorage.getItem("theme");
if (saved) html.setAttribute("data-theme", saved);

toggle.addEventListener("click", function () {
  if (animating) return;
  const next = html.getAttribute("data-theme") === "light" ? "dark" : "light";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (next === "dark" && !reduceMotion) {
    playDarkIntro();
  } else {
    setTheme(next);
  }
});

/* ---------- animation helpers ---------- */
function clamp01(n) {
  return Math.min(Math.max(n, 0), 1);
}

function easeInOut(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

// Draw "AI" on a hidden canvas, then collect the pixel positions of the letters.
function getTargets(w, h) {
  const off = document.createElement("canvas");
  off.width = w;
  off.height = h;
  const o = off.getContext("2d");

  o.fillStyle = "#fff";
  o.font = "bold " + Math.min(w * 0.4, 320) + "px sans-serif";
  o.textAlign = "center";
  o.textBaseline = "middle";
  o.fillText("AI", w / 2, h / 2 - 20);

  const pixels = o.getImageData(0, 0, w, h).data;
  const step = Math.max(8, Math.round(w / 110)); // gap between particles
  const points = [];

  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      const alpha = pixels[(y * w + x) * 4 + 3];
      if (alpha > 128) points.push({ x: x, y: y });
    }
  }
  return { points: points, step: step };
}

/* ---------- the cinematic dark-mode intro ---------- */
function playDarkIntro() {
  animating = true;

  const w = (canvas.width = window.innerWidth);
  const h = (canvas.height = window.innerHeight);
  ctx.clearRect(0, 0, w, h);
  canvas.classList.add("active");

  const target = getTargets(w, h);
  const linkDist = target.step * 1.9;

  // every particle: where it starts, where it must end up
  const particles = target.points.map(function (p) {
    const angle = Math.random() * Math.PI * 2;
    const dist = Math.max(w, h) * (0.6 + Math.random() * 0.4);
    return {
      tx: p.x,
      ty: p.y,
      sx: w / 2 + Math.cos(angle) * dist,
      sy: h / 2 + Math.sin(angle) * dist,
      delay: Math.random() * 800,
      swirl: (Math.random() - 0.5) * 160,
      x: 0,
      y: 0
    };
  });

  const startTime = performance.now();
  let switched = false;
  let fading = false;

  function frame(now) {
    const t = now - startTime; // milliseconds since the animation began

    // 1. fade the previous frame slightly -> glowing trails
    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = "rgba(5, 5, 10, 0.28)";
    ctx.fillRect(0, 0, w, h);

    // 2. lights add up when they overlap
    ctx.globalCompositeOperation = "lighter";

    // 3. move and draw particles
    particles.forEach(function (p, i) {
      const progress = clamp01((t - p.delay) / 2000);
      const e = easeInOut(progress);
      const curve = Math.sin(progress * Math.PI) * p.swirl; // spiral path

      p.x = p.sx + (p.tx - p.sx) * e + curve;
      p.y = p.sy + (p.ty - p.sy) * e - curve;

      const size = 1.6 + Math.sin(now / 200 + i) * 0.6; // twinkle
      const hue = 190 + (p.tx / w) * 90; // cyan -> violet

      ctx.shadowBlur = 12;
      ctx.shadowColor = "hsl(" + hue + ", 100%, 65%)";
      ctx.fillStyle = "hsl(" + hue + ", 100%, 70%)";
      ctx.beginPath();
      ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.shadowBlur = 0;

    // 4. once formed, connect nearby particles like a neural network
    const linkAlpha = clamp01((t - 2400) / 800);
    if (linkAlpha > 0) {
      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < linkDist) {
            ctx.strokeStyle =
              "rgba(120, 170, 255," + (1 - d / linkDist) * 0.6 * linkAlpha + ")";
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      // caption
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "rgba(160, 190, 255," + linkAlpha * 0.8 + ")";
      ctx.font = "14px monospace";
      ctx.textAlign = "center";
      ctx.fillText("INITIALIZING DARK MODE", w / 2, h * 0.85);
    }

    // 5. at the peak: flash and switch the real theme underneath
    if (t > 3300 && !switched) {
      setTheme("dark");
      switched = true;
    }
    if (t > 3300) {
      const flash = 1 - (t - 3300) / 500;
      if (flash > 0) {
        ctx.globalCompositeOperation = "source-over";
        ctx.fillStyle = "rgba(160, 190, 255," + flash * 0.5 + ")";
        ctx.fillRect(0, 0, w, h);
      }
    }

    // 6. fade the whole overlay away, revealing the dark page
    if (t > 3600 && !fading) {
      canvas.classList.remove("active");
      fading = true;
    }

    // 7. finished?
    if (t > 4400) {
      ctx.clearRect(0, 0, w, h);
      animating = false;
      return;
    }
    requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}