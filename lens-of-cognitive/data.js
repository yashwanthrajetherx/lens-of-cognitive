const topics = [
  {
    name: "Artificial Intelligence",
    short: "Machines that act intelligently.",
    about: "AI is the broad field of building systems that perceive, reason, learn and act. Machine learning, deep learning and LLMs are all parts of it.",
    resources: [
      { type: "Course", level: "Beginner", title: "Elements of AI (free, no coding needed)", url: "https://www.elementsofai.com" },
      { type: "Course", level: "Beginner", title: "Harvard CS50: Introduction to AI with Python", url: "https://cs50.harvard.edu/ai/" },
      { type: "Interactive", level: "Beginner", title: "Teachable Machine: train a model in your browser", url: "https://teachablemachine.withgoogle.com" },
      { type: "Book", level: "Intermediate", title: "Artificial Intelligence: A Modern Approach (AIMA)", url: "https://aima.cs.berkeley.edu" },
      { type: "GitHub", level: "Intermediate", title: "aima-python: code for the AIMA book", url: "https://github.com/aimacode/aima-python" },
      { type: "Course", level: "Intermediate", title: "NPTEL course catalogue (search: Artificial Intelligence)", url: "https://nptel.ac.in/courses" },
      { type: "Article", level: "Beginner", title: "Wikipedia: Artificial intelligence", url: "https://en.wikipedia.org/wiki/Artificial_intelligence" }
    ]
  },
  {
    name: "Machine Learning",
    short: "Learning patterns from data.",
    about: "ML lets computers learn rules from examples instead of being explicitly programmed. Think of it as fitting a function to data.",
    resources: [
      { type: "Course", level: "Beginner", title: "Machine Learning Specialization (Andrew Ng)", url: "https://www.coursera.org/specializations/machine-learning-introduction" },
      { type: "Course", level: "Beginner", title: "Google Machine Learning Crash Course", url: "https://developers.google.com/machine-learning/crash-course" },
      { type: "Course", level: "Beginner", title: "Kaggle Learn: short hands-on ML lessons", url: "https://www.kaggle.com/learn" },
      { type: "Video", level: "Beginner", title: "StatQuest with Josh Starmer (YouTube channel)", url: "https://www.youtube.com/@statquest" },
      { type: "Course", level: "Intermediate", title: "NPTEL: Introduction to Machine Learning (IIT Madras)", url: "https://nptel.ac.in/courses/106106139" },
      { type: "PDF", level: "Intermediate", title: "NPTEL Intro to ML: syllabus and reading list", url: "https://archive.nptel.ac.in/content/syllabus_pdf/106106139.pdf" },
      { type: "PDF", level: "Advanced", title: "Stanford CS229: lecture notes 1 (regression, classification)", url: "https://cs229.stanford.edu/notes-spring2019/cs229-notes1.pdf" },
      { type: "GitHub", level: "Beginner", title: "Microsoft: ML for Beginners (12 weeks)", url: "https://github.com/microsoft/ML-For-Beginners" },
      { type: "GitHub", level: "Intermediate", title: "Hands-On ML notebooks (Aurélien Géron)", url: "https://github.com/ageron/handson-ml3" },
      { type: "Docs", level: "Beginner", title: "scikit-learn user guide", url: "https://scikit-learn.org/stable/user_guide.html" },
      { type: "Article", level: "Beginner", title: "Wikipedia: Machine learning", url: "https://en.wikipedia.org/wiki/Machine_learning" }
    ]
  },
  {
    name: "Deep Learning",
    short: "Many-layered neural networks.",
    about: "Deep learning uses neural networks with many layers to learn features automatically from raw data such as images, audio and text.",
    resources: [
      { type: "Course", level: "Beginner", title: "fast.ai: Practical Deep Learning for Coders", url: "https://course.fast.ai" },
      { type: "Course", level: "Intermediate", title: "MIT 6.S191: Introduction to Deep Learning", url: "http://introtodeeplearning.com" },
      { type: "Course", level: "Intermediate", title: "Deep Learning Specialization (Coursera)", url: "https://www.coursera.org/specializations/deep-learning" },
      { type: "Course", level: "Intermediate", title: "NPTEL: Deep Learning (IIT Ropar)", url: "https://nptel.ac.in/courses/106106184" },
      { type: "Course", level: "Advanced", title: "Stanford CS231n: Deep Learning for Computer Vision", url: "https://cs231n.stanford.edu" },
      { type: "Book", level: "Intermediate", title: "Dive into Deep Learning (free, with code)", url: "https://d2l.ai" },
      { type: "Book", level: "Advanced", title: "Deep Learning (Goodfellow, Bengio, Courville)", url: "https://www.deeplearningbook.org" },
      { type: "PDF", level: "Advanced", title: "Stanford CS229: deep learning notes", url: "https://cs229.stanford.edu/notes-spring2019/cs229-notes-deep_learning.pdf" },
      { type: "Interactive", level: "Beginner", title: "CNN Explainer: see a convolutional network run", url: "https://poloclub.github.io/cnn-explainer/" },
      { type: "Docs", level: "Beginner", title: "PyTorch official tutorials", url: "https://pytorch.org/tutorials/" },
      { type: "Article", level: "Beginner", title: "Wikipedia: Deep learning", url: "https://en.wikipedia.org/wiki/Deep_learning" }
    ]
  },
  {
    name: "Neural Networks",
    short: "Neurons, weights and connections.",
    about: "A neural network is layers of simple units (neurons) joined by weights. Training adjusts those weights to reduce error.",
    resources: [
      { type: "Video", level: "Beginner", title: "3Blue1Brown: Neural Networks (playlist)", url: "https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi" },
      { type: "Article", level: "Beginner", title: "3Blue1Brown: the same series in written form", url: "https://www.3blue1brown.com/topics/neural-networks" },
      { type: "Interactive", level: "Beginner", title: "TensorFlow Playground: train a network in your browser", url: "https://playground.tensorflow.org" },
      { type: "Book", level: "Beginner", title: "Neural Networks and Deep Learning (Michael Nielsen)", url: "http://neuralnetworksanddeeplearning.com" },
      { type: "Course", level: "Intermediate", title: "Karpathy: Neural Networks, Zero to Hero", url: "https://karpathy.ai/zero-to-hero.html" },
      { type: "GitHub", level: "Intermediate", title: "nn-zero-to-hero: course code and exercises", url: "https://github.com/karpathy/nn-zero-to-hero" },
      { type: "GitHub", level: "Intermediate", title: "micrograd: a tiny neural net engine", url: "https://github.com/karpathy/micrograd" },
      { type: "PDF", level: "Advanced", title: "Stanford CS229: backpropagation notes", url: "https://cs229.stanford.edu/notes-spring2019/backprop.pdf" },
      { type: "Article", level: "Beginner", title: "Wikipedia: Neural network (machine learning)", url: "https://en.wikipedia.org/wiki/Neural_network_(machine_learning)" }
    ]
  },
  {
    name: "NLP",
    short: "Teaching computers human language.",
    about: "Natural Language Processing covers tasks such as translation, sentiment analysis, search and chatbots. It starts with turning words into numbers.",
    resources: [
      { type: "Course", level: "Beginner", title: "Hugging Face LLM Course (includes NLP fundamentals)", url: "https://huggingface.co/learn/llm-course" },
      { type: "Course", level: "Beginner", title: "spaCy: free interactive NLP course", url: "https://course.spacy.io" },
      { type: "Book", level: "Beginner", title: "Natural Language Processing with Python (NLTK book)", url: "https://www.nltk.org/book/" },
      { type: "Course", level: "Intermediate", title: "Stanford CS224N: NLP with Deep Learning", url: "https://web.stanford.edu/class/cs224n/" },
      { type: "Book", level: "Intermediate", title: "Speech and Language Processing (Jurafsky & Martin)", url: "https://web.stanford.edu/~jurafsky/slp3/" },
      { type: "Blog", level: "Intermediate", title: "The Illustrated Word2vec (Jay Alammar)", url: "https://jalammar.github.io/illustrated-word2vec/" },
      { type: "Video", level: "Intermediate", title: "Karpathy: Let's build the GPT Tokenizer", url: "https://www.youtube.com/watch?v=zduSFxRajkE" },
      { type: "Interactive", level: "Beginner", title: "OpenAI Tokenizer: see how text is split into tokens", url: "https://platform.openai.com/tokenizer" },
      { type: "GitHub", level: "Beginner", title: "Hugging Face Transformers library", url: "https://github.com/huggingface/transformers" },
      { type: "Article", level: "Beginner", title: "Wikipedia: Natural language processing", url: "https://en.wikipedia.org/wiki/Natural_language_processing" }
    ]
  },
  {
    name: "LLMs",
    short: "Predicting the next word at scale.",
    about: "Large Language Models are transformer networks trained on huge amounts of text to predict the next token. That one skill produces chat, code and reasoning.",
    resources: [
      { type: "Video", level: "Beginner", title: "Karpathy: Intro to Large Language Models", url: "https://www.youtube.com/watch?v=zjkBMFhNj_g" },
      { type: "Video", level: "Beginner", title: "3Blue1Brown: Transformers, the tech behind LLMs", url: "https://www.youtube.com/watch?v=wjZofJX0v4M" },
      { type: "Video", level: "Intermediate", title: "3Blue1Brown: Attention in transformers, step by step", url: "https://www.youtube.com/watch?v=eMlx5fFNoYc" },
      { type: "Video", level: "Intermediate", title: "Karpathy: Deep Dive into LLMs like ChatGPT", url: "https://www.youtube.com/watch?v=7xTGNNLPyMI" },
      { type: "Video", level: "Advanced", title: "Karpathy: Let's build GPT from scratch", url: "https://www.youtube.com/watch?v=kCc8FmEb1nY" },
      { type: "Interactive", level: "Beginner", title: "Transformer Explainer: run GPT-2 in your browser", url: "https://poloclub.github.io/transformer-explainer/" },
      { type: "Interactive", level: "Intermediate", title: "LLM Visualization (3D walkthrough of a GPT)", url: "https://bbycroft.net/llm" },
      { type: "Blog", level: "Intermediate", title: "The Illustrated Transformer (Jay Alammar)", url: "https://jalammar.github.io/illustrated-transformer/" },
      { type: "PDF", level: "Advanced", title: "Attention Is All You Need (original transformer paper)", url: "https://arxiv.org/pdf/1706.03762" },
      { type: "Course", level: "Beginner", title: "Hugging Face LLM Course", url: "https://huggingface.co/learn/llm-course" },
      { type: "GitHub", level: "Intermediate", title: "LLMs-from-scratch (Sebastian Raschka)", url: "https://github.com/rasbt/LLMs-from-scratch" },
      { type: "GitHub", level: "Advanced", title: "nanoGPT: a minimal GPT trainer", url: "https://github.com/karpathy/nanoGPT" },
      { type: "Article", level: "Beginner", title: "Wikipedia: Large language model", url: "https://en.wikipedia.org/wiki/Large_language_model" }
    ]
  }
];