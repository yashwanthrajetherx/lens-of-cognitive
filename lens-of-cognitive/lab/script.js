// Get HTML elements
const input1 = document.getElementById("input1");
const weight1 = document.getElementById("weight1");
const input2 = document.getElementById("input2");
const weight2 = document.getElementById("weight2");
const bias = document.getElementById("bias");
const activation = document.getElementById("activation");
const resetBtn = document.getElementById("resetBtn");

// Function to calculate activation
function activate(value, type) {

    if (type === "relu") {
        return Math.max(0, value);
    }

    if (type === "sigmoid") {
        return 1 / (1 + Math.exp(-value));
    }

    if (type === "tanh") {
        return Math.tanh(value);
    }

    return value;
}

// Main calculation function
function calculateNeuron() {

    // Read input values
    const x1 = Number(input1.value);
    const w1 = Number(weight1.value);
    const x2 = Number(input2.value);
    const w2 = Number(weight2.value);
    const b = Number(bias.value);

    // Multiply inputs by weights
    const contribution1 = x1 * w1;
    const contribution2 = x2 * w2;

    // Calculate weighted sum
    const z = contribution1 + contribution2 + b;

    // Apply activation function
    const output = activate(z, activation.value);

    // Update slider values
    document.getElementById("input1Value").textContent = x1.toFixed(1);
    document.getElementById("weight1Value").textContent = w1.toFixed(1);
    document.getElementById("input2Value").textContent = x2.toFixed(1);
    document.getElementById("weight2Value").textContent = w2.toFixed(1);
    document.getElementById("biasValue").textContent = b.toFixed(1);

    // Update mathematical breakdown
    document.getElementById("contribution1").textContent = contribution1.toFixed(2);
    document.getElementById("contribution2").textContent = contribution2.toFixed(2);
    document.getElementById("biasResult").textContent = b.toFixed(2);
    document.getElementById("weightedSum").textContent = z.toFixed(2);

    // Update output
    document.getElementById("output").textContent = output.toFixed(3);
    const outputElement = document.getElementById("output");

outputElement.classList.remove("updated");

void outputElement.offsetWidth;

outputElement.classList.add("updated");
    document.getElementById("diagramOutput").textContent = output.toFixed(2);

    // Update diagram
    document.getElementById("diagramInput1").textContent = x1.toFixed(1);
    document.getElementById("diagramInput2").textContent = x2.toFixed(1);
    document.getElementById("diagramWeight1").textContent = "w₁ = " + w1.toFixed(1);
    document.getElementById("diagramWeight2").textContent = "w₂ = " + w2.toFixed(1);

    // Update output bar
    const barWidth = Math.min(Math.abs(output) * 100, 100);
    document.getElementById("outputBar").style.width = barWidth + "%";

    // Update explanation
    const message = document.getElementById("resultMessage");

    if (output > 0) {
        message.textContent = "The neuron is producing a positive output.";
    } else if (output < 0) {
        message.textContent = "The neuron is producing a negative output.";
    } else {
        message.textContent = "The neuron output is zero.";
    }
}

// Listen for slider changes
const controls = [input1, weight1, input2, weight2, bias];

controls.forEach(function(control) {
    control.addEventListener("input", calculateNeuron);
});

// Listen for activation changes
activation.addEventListener("change", calculateNeuron);

// Reset all controls
resetBtn.addEventListener("click", function() {

    input1.value = 0.8;
    weight1.value = 0.5;
    input2.value = 0.4;
    weight2.value = 0.7;
    bias.value = 0.1;
    activation.value = "relu";

    calculateNeuron();
});

// Run calculation when page loads
calculateNeuron();
// IMAGE UPLOAD AND FEATURE EXTRACTION

const imageUpload = document.getElementById("imageUpload");
const imagePreview = document.getElementById("imagePreview");
const imageStatus = document.getElementById("imageStatus");

imageUpload.addEventListener("change", function(event) {

    const file = event.target.files[0];

    if (!file) return;

    // Check whether the selected file is an image
    if (!file.type.startsWith("image/")) {
        imageStatus.textContent = "Please select a valid image.";
        return;
    }

    // Create a temporary browser URL
    const imageURL = URL.createObjectURL(file);

    const img = new Image();

    img.onload = function() {

        // Display image preview
        imagePreview.innerHTML = "";
        imagePreview.appendChild(img);

        // Create a small canvas for image processing
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        canvas.width = 50;
        canvas.height = 50;

        ctx.drawImage(img, 0, 0, 50, 50);

        // Read image pixel information
        const pixels = ctx.getImageData(0, 0, 50, 50).data;

        let totalBrightness = 0;
        let totalColor = 0;

        // Calculate simple image features
        for (let i = 0; i < pixels.length; i += 4) {

            const red = pixels[i];
            const green = pixels[i + 1];
            const blue = pixels[i + 2];

            // Average pixel brightness
            const brightness =
                (red + green + blue) / 3;

            totalBrightness += brightness;

            // Simple color intensity measure
            const colorIntensity =
                Math.max(red, green, blue) -
                Math.min(red, green, blue);

            totalColor += colorIntensity;
        }

        const totalPixels = 50 * 50;

        const averageBrightness =
            totalBrightness / totalPixels;

        const averageColor =
            totalColor / totalPixels;

        // Normalize features between 0 and 1
        const feature1 = averageBrightness / 255;
        const feature2 = averageColor / 255;

        // Send extracted features to neuron inputs
        input1.value = feature1.toFixed(1);
        input2.value = feature2.toFixed(1);

        // Update neuron calculations
        calculateNeuron();

        imageStatus.textContent =
            "Image processed! Brightness and colour features sent to the neuron.";

        URL.revokeObjectURL(imageURL);
    };

    img.onerror = function() {
        imageStatus.textContent = "Could not load this image.";
        URL.revokeObjectURL(imageURL);
    };

    img.src = imageURL;
});