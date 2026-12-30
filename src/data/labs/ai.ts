import type { LabData } from "./types";
import { enrichLessons } from "./enrichment";

export const aiLab: LabData = {
  id: "ai",
  name: "AI Science Laboratory",
  shortName: "AI Science",
  code: "05",
  tagline: "Intelligence, data and responsible machines.",
  description:
    "Learn how artificial intelligence systems learn from data, build neural networks, process language and images, and how to evaluate them fairly and responsibly.",
  accent: "#4f7c78",
  accentSoft: "#edf4f3",
  accentDeep: "#365a57",
  stageInfo: "Rwanda S1–S6 foundations · Advanced high-school & introductory university",
  lessons: enrichLessons([
    {
      id: "ai-foundations",
      title: "Foundations of Artificial Intelligence",
      level: "Foundation",
      stage: "S1–S4",
      duration: "30 min",
      simulationId: "neuron",
      summary:
        "Understand what artificial intelligence is, how it differs from traditional programming, and the key ideas of data, models, training and inference.",
      objectives: [
        "Define artificial intelligence, machine learning and deep learning and distinguish them.",
        "Explain the difference between rule-based programming and learning from data.",
        "Identify the stages of a machine-learning workflow.",
        "Recognise examples of AI in daily life and science.",
      ],
      sections: [
        {
          heading: "What is AI?",
          body: "Artificial intelligence (AI) is the field of building systems that perform tasks associated with intelligent behaviour, such as recognising images, understanding language, making predictions and supporting decisions. Machine learning (ML) is a subset of AI where systems learn patterns from data rather than following only hand-written rules. Deep learning is a subset of ML using multi-layer neural networks.",
        },
        {
          heading: "Rules versus learning",
          body: "Traditional programs follow explicit if–then rules written by a programmer. A spam filter written with rules might check for certain words. A machine-learning spam filter instead learns patterns from thousands of labelled emails, adjusting its internal parameters to reduce mistakes. Learning is powerful when rules are complex or hard to specify, but it depends heavily on data quality.",
        },
        {
          heading: "The machine-learning workflow",
          body: "A typical workflow: define the problem; collect and clean data; choose features and labels; split data into training, validation and test sets; train a model by minimising a loss function; evaluate on unseen data; deploy and monitor. Iteration is normal: errors in data or evaluation often send the team back to earlier steps.",
        },
        {
          heading: "AI in science and society",
          body: "AI helps analyse medical images, predict weather, discover materials and translate languages. It is also used in agriculture to detect crop disease and in education for personalised practice. These benefits come with responsibilities: systems can make mistakes, reflect bias in data and affect privacy and jobs, so human oversight and thoughtful design matter.",
        },
      ],
      vocabulary: [
        { term: "Artificial intelligence", meaning: "The field of creating systems that perform tasks requiring intelligent behaviour." },
        { term: "Machine learning", meaning: "A branch of AI where systems learn patterns from data to make predictions or decisions." },
        { term: "Model", meaning: "A mathematical or computational representation learned from data." },
        { term: "Training", meaning: "The process of adjusting model parameters using data to reduce error." },
        { term: "Inference", meaning: "Using a trained model to make a prediction on new input." },
        { term: "Deep learning", meaning: "Machine learning using neural networks with multiple layers." },
      ],
      workedExamples: [
        {
          title: "Rules vs learning",
          problem:
            "A school wants to predict whether a student may need extra support in mathematics. Compare a rule-based approach with a machine-learning approach.",
          steps: [
            "Rule-based: use fixed criteria such as previous test score below 50% or attendance below 80%.",
            "ML: collect historical features such as past scores, attendance, homework completion and outcomes, then train a model to estimate risk.",
            "ML can find combinations of factors, but requires enough reliable data and careful checks for bias.",
            "Rules are transparent and simple; ML may be more accurate but less immediately explainable.",
          ],
          answer:
            "Rules are explicit and easy to audit; ML learns patterns from data but needs quality data, validation and fairness checks.",
        },
        {
          title: "Training, validation and test sets",
          problem:
            "A dataset has 10,000 labelled images. Suggest a reasonable split and explain why the test set must stay separate.",
          steps: [
            "A common split is 70% training (7,000), 15% validation (1,500) and 15% test (1,500).",
            "Training adjusts parameters; validation helps choose models and settings.",
            "The test set is used once at the end to estimate performance on unseen data.",
            "If test data influenced training, performance would be overestimated.",
          ],
          answer:
            "About 70/15/15 split; the test set must remain untouched during training to give an honest measure of generalisation.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "Give one example of an AI system you have used and identify its inputs and outputs.",
          hint: "Think of a translation app, voice assistant, photo search or recommendation feed.",
          solution:
            "Example: a translation app takes text or speech in one language (input) and produces translated text (output). It relies on learned language patterns and may offer several candidate translations.",
        },
      ],
      quiz: [
        {
          id: "ai-found-1",
          question: "What is a model in machine learning?",
          options: [
            "A physical classroom",
            "A learned mathematical or computational representation",
            "A database password",
            "A computer monitor",
          ],
          answer: 1,
          explanation:
            "A model is a mathematical or computational structure whose parameters are adjusted during training to capture patterns in data.",
        },
        {
          id: "ai-found-2",
          question: "Which statement best distinguishes machine learning from traditional programming?",
          options: [
            "Machine learning never uses data",
            "Machine learning learns patterns from data instead of relying only on hand-written rules",
            "Traditional programs cannot use computers",
            "Machine learning always gives perfect predictions",
          ],
          answer: 1,
          explanation:
            "In machine learning, patterns and parameters are learned from data, whereas traditional programs rely on explicit rules written by programmers.",
        },
      ],
    },
    {
      id: "data-science",
      title: "Data Science and Data Preparation",
      level: "Intermediate",
      stage: "S2–S5",
      duration: "35 min",
      simulationId: "dataset",
      summary:
        "Learn how to collect, clean, explore and split data, why representative data matters, and how to spot data leakage and misleading visualisations.",
      objectives: [
        "Describe the role of data science in turning data into insights and predictions.",
        "Identify and handle missing values, duplicates and outliers thoughtfully.",
        "Explain features, labels and the train–validation–test split.",
        "Recognise data leakage, sampling bias and misleading graphs.",
      ],
      sections: [
        {
          heading: "From data to insight",
          body: "Data science combines statistics, computing and domain knowledge to answer questions from data. Data may be structured (tables), semi-structured (JSON, logs) or unstructured (text, images). Exploration uses summaries and visualisations to spot patterns, anomalies and data-quality problems before modelling.",
        },
        {
          heading: "Cleaning and preparing data",
          body: "Real datasets often contain missing values, duplicated rows, inconsistent units, typos and outliers. Choices for missing values include removing rows (if few and random), filling with mean/median (with caution) or using a model to impute. Categorical data can be encoded numerically; numeric features may be scaled so features with large ranges do not dominate. Every preprocessing step that learns from data must be fitted on training data only.",
          formula: "Standardisation: z = (x − μ) ÷ σ",
        },
        {
          heading: "Features, labels and splits",
          body: "Features are input variables used for prediction; labels are target outputs in supervised learning. Splitting data into training, validation and test sets estimates generalisation. The training set fits parameters; validation guides model selection; the test set gives a final unbiased estimate. For time-series data, split chronologically, never randomly across time.",
        },
        {
          heading: "Leakage, bias and honest charts",
          body: "Data leakage occurs when information from the target or test set leaks into training, producing artificially high scores. Sampling bias occurs when the data collected do not represent the population of interest, such as surveying only smartphone users. Graphs can mislead through truncated axes, confusing scales or cherry-picked ranges; good charts start bar axes at zero, label units and show uncertainty where relevant.",
        },
      ],
      vocabulary: [
        { term: "Dataset", meaning: "An organised collection of data, often arranged in rows and columns." },
        { term: "Feature", meaning: "An input variable used by a model to make predictions." },
        { term: "Label", meaning: "The known target value or category for a training example." },
        { term: "Missing value", meaning: "An absent entry in a dataset that must be handled before analysis or modelling." },
        { term: "Data leakage", meaning: "Use of information during training that would not be available at prediction time, or use of test data." },
        { term: "Sampling bias", meaning: "Systematic distortion because the sample is not representative of the population." },
      ],
      workedExamples: [
        {
          title: "Handling missing data",
          problem:
            "A survey of 100 students has 8 missing heights and 1 missing age. Suggest a sensible way to handle each missing value.",
          steps: [
            "With only 1 missing age, removing that single row is unlikely to affect the dataset much.",
            "With 8 missing heights (8%), the missingness might not be random; check whether certain groups skipped the question.",
            "If appropriate, impute heights with the median and record that imputation was used; never invent values silently.",
          ],
          answer:
            "Remove the single incomplete age row if appropriate; investigate and carefully impute or exclude the 8 missing heights, documenting the decision.",
        },
        {
          title: "Spotting leakage",
          problem:
            "A model predicts whether a loan will be repaid and uses 'collection agency contact date' as a feature. Explain the leakage.",
          steps: [
            "The contact date is only recorded after a loan has already defaulted.",
            "At the time of lending, this feature would not be available.",
            "Including it gives near-perfect training accuracy but fails in real use.",
          ],
          answer:
            "The feature is created after the outcome, so it leaks the label; it must be removed.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "A school surveys only students who own smartphones about internet access for homework. Identify the bias and suggest an improvement.",
          hint: "Who is left out of the sample?",
          solution:
            "This is sampling/selection bias: students without smartphones are excluded, likely underestimating the share who lack internet access. Survey all students using paper forms or school records, or sample from the full enrolment list.",
        },
      ],
      quiz: [
        {
          id: "ai-data-1",
          question: "Why keep a separate test dataset?",
          options: [
            "To increase file size",
            "To evaluate performance on unseen data",
            "To remove all labels",
            "To guarantee perfect accuracy",
          ],
          answer: 1,
          explanation:
            "A separate test set, not used during training or model selection, gives an honest estimate of how the model performs on unseen examples.",
        },
        {
          id: "ai-data-2",
          question: "Which is an example of data leakage?",
          options: [
            "Splitting data into training and test sets",
            "Scaling features using training statistics only",
            "Using a feature recorded only after the outcome occurred",
            "Removing duplicate rows",
          ],
          answer: 2,
          explanation:
            "A feature created after the outcome is unavailable at prediction time, so using it in training leaks the answer and inflates performance.",
        },
      ],
    },
    {
      id: "machine-learning",
      title: "Machine Learning: Supervised and Unsupervised",
      level: "Intermediate",
      stage: "S3–S6",
      duration: "40 min",
      simulationId: "ml-playground",
      summary:
        "Compare classification, regression, clustering and dimensionality reduction, and understand how models learn from labelled and unlabelled data.",
      objectives: [
        "Distinguish supervised, unsupervised and reinforcement learning.",
        "Explain classification and regression with suitable examples.",
        "Evaluate models using accuracy, precision, recall and error measures.",
        "Describe underfitting, overfitting and the bias–variance trade-off.",
      ],
      sections: [
        {
          heading: "Learning paradigms",
          body: "Supervised learning uses labelled examples (inputs with known targets) to learn a mapping. Classification predicts discrete categories, such as spam/not spam or crop type. Regression predicts continuous values, such as temperature or house price. Unsupervised learning finds structure in unlabelled data, for example clustering customers into groups. Reinforcement learning trains an agent through rewards and penalties while interacting with an environment.",
          formula: "Linear regression: ŷ = w·x + b; minimize mean squared error",
        },
        {
          heading: "How supervised models learn",
          body: "A model makes predictions from features and a loss function measures error against labels. Training adjusts parameters to reduce the average loss, often using gradient descent: repeatedly moving parameters in the direction that decreases loss. Simple models such as linear regression and decision trees are interpretable; more complex models can capture non-linear patterns but need more data and care.",
        },
        {
          heading: "Evaluating classifiers",
          body: "Accuracy = correct predictions ÷ total predictions. It can be misleading on imbalanced data. Precision = TP ÷ (TP + FP) measures how many positive predictions are truly positive. Recall = TP ÷ (TP + FN) measures how many actual positives were found. F1 score balances precision and recall. A confusion matrix summarises true positives, false positives, false negatives and true negatives, helping choose thresholds for the real-world costs of errors.",
          formula: "Precision = TP/(TP+FP); Recall = TP/(TP+FN); F1 = 2PR/(P+R)",
        },
        {
          heading: "Overfitting and generalisation",
          body: "Underfitting occurs when a model is too simple and misses real patterns (high bias). Overfitting occurs when a model memorises training noise and fails on new data (high variance). Remedies include collecting more representative data, simplifying the model, regularisation, cross-validation and early stopping. Always compare training and validation performance.",
        },
      ],
      vocabulary: [
        { term: "Supervised learning", meaning: "Learning a mapping from inputs to targets using labelled examples." },
        { term: "Unsupervised learning", meaning: "Finding patterns or groups in data without target labels." },
        { term: "Classification", meaning: "Predicting a discrete category or class label." },
        { term: "Regression", meaning: "Predicting a continuous numerical value." },
        { term: "Overfitting", meaning: "When a model learns training noise and performs poorly on unseen data." },
        { term: "Precision", meaning: "Of positive predictions, the fraction that are truly positive." },
        { term: "Recall", meaning: "Of actual positives, the fraction correctly identified." },
      ],
      workedExamples: [
        {
          title: "Classification metrics",
          problem:
            "A disease test on 100 people gives 18 true positives, 2 false positives, 2 false negatives and 78 true negatives. Calculate accuracy, precision and recall.",
          steps: [
            "Accuracy = (18 + 78) ÷ 100 = 96%.",
            "Precision = TP ÷ (TP + FP) = 18 ÷ 20 = 0.90 (90%).",
            "Recall = TP ÷ (TP + FN) = 18 ÷ 20 = 0.90 (90%).",
            "F1 = 2 × 0.9 × 0.9 ÷ (0.9 + 0.9) = 0.90.",
          ],
          answer: "Accuracy 96%, precision 90%, recall 90%, F1 0.90.",
        },
        {
          title: "Choosing a metric",
          problem:
            "A model screens for a rare but treatable disease. Which is more important: high precision or high recall? Explain.",
          steps: [
            "Missing a true case (false negative) delays treatment and can be dangerous.",
            "High recall reduces false negatives.",
            "False positives may cause anxiety and extra tests, but confirmation can follow.",
            "Precision still matters to avoid excessive false alarms, but recall is prioritised for screening.",
          ],
          answer:
            "High recall is usually prioritised in screening so few true cases are missed, while monitoring precision to keep false alarms manageable.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "Predicting tomorrow's rainfall amount in millimetres is which type of task? Predicting whether it will rain at all is which type?",
          hint: "Continuous versus discrete output.",
          solution:
            "Rainfall amount is regression (continuous numerical output). Whether it rains is classification (binary categorical output).",
        },
      ],
      quiz: [
        {
          id: "ai-ml-1",
          question: "Which task normally uses labelled training examples?",
          options: [
            "Supervised learning",
            "Unsupervised clustering",
            "Random shuffling",
            "File compression",
          ],
          answer: 0,
          explanation:
            "Supervised learning trains on input–output pairs where the target labels are known.",
        },
        {
          id: "ai-ml-2",
          question: "A model performs 99% on training data but only 60% on validation data. What is the most likely problem?",
          options: ["Underfitting", "Overfitting", "Data leakage is impossible", "The model is too simple"],
          answer: 1,
          explanation:
            "The large gap between training and validation performance indicates overfitting: the model memorised training-specific patterns and fails to generalise.",
        },
      ],
    },
    {
      id: "neural-networks",
      title: "Neural Networks and Deep Learning",
      level: "Advanced",
      stage: "S4–S6 & introductory university",
      duration: "40 min",
      simulationId: "neuron",
      summary:
        "Build intuition for artificial neurons, activation functions, layers and backpropagation, and understand why deep networks are powerful.",
      objectives: [
        "Describe how an artificial neuron combines weighted inputs, bias and activation.",
        "Explain the role of hidden layers and non-linear activation functions.",
        "Outline how backpropagation and gradient descent train a network.",
        "Recognise overfitting, regularisation and computational cost in deep learning.",
      ],
      sections: [
        {
          heading: "The artificial neuron",
          body: "An artificial neuron computes a weighted sum of inputs plus a bias, then applies an activation function: z = Σwᵢxᵢ + b, a = f(z). Weights determine the importance of each input; bias shifts the threshold. Without a non-linear activation, stacked layers collapse to a single linear transformation, so activations such as sigmoid, tanh, ReLU and softmax are essential.",
          formula: "z = w₁x₁ + w₂x₂ + ... + b; a = f(z)",
        },
        {
          heading: "Layers and architectures",
          body: "A feedforward network has an input layer, one or more hidden layers and an output layer. Each layer transforms the previous layer's outputs. For classification, the output layer often uses softmax to produce probabilities summing to 1. Convolutional neural networks exploit spatial structure for images, while recurrent networks and transformers handle sequences.",
        },
        {
          heading: "Training with backpropagation",
          body: "Training compares predictions with labels using a loss function, such as cross-entropy for classification or mean squared error for regression. Backpropagation applies the chain rule to compute gradients of the loss with respect to every weight. Gradient descent updates weights: w ← w − η ∂L/∂w, where η is the learning rate. Too large a learning rate can overshoot and diverge; too small makes training slow.",
          formula: "w ← w − η ∂L/∂w",
        },
        {
          heading: "Depth, data and regularisation",
          body: "Deep networks can learn hierarchical features, from edges to objects in images. However, they need substantial data and compute, and can overfit or be sensitive to distribution shifts. Regularisation techniques include weight decay, dropout, batch normalisation, data augmentation and early stopping. Model interpretability and energy use are active research areas.",
        },
      ],
      vocabulary: [
        { term: "Neuron", meaning: "A computational unit that forms a weighted sum of inputs and applies an activation function." },
        { term: "Weight", meaning: "A parameter controlling how strongly an input affects a neuron's output." },
        { term: "Bias", meaning: "A parameter added to a neuron's weighted sum before activation, shifting its threshold." },
        { term: "Activation function", meaning: "A non-linear function applied to a neuron's weighted sum to produce its output." },
        { term: "Backpropagation", meaning: "An algorithm using the chain rule to compute gradients of the loss with respect to network weights." },
        { term: "Learning rate", meaning: "The step size used when updating parameters during gradient descent." },
        { term: "Loss function", meaning: "A function measuring how far predictions are from target values." },
      ],
      workedExamples: [
        {
          title: "Computing a neuron output",
          problem:
            "A neuron has inputs x₁ = 2, x₂ = 3, weights w₁ = 0.5, w₂ = −0.2, bias b = 0.4, and ReLU activation. Calculate its output.",
          steps: [
            "Weighted sum z = (0.5 × 2) + (−0.2 × 3) + 0.4.",
            "z = 1.0 − 0.6 + 0.4 = 0.8.",
            "ReLU(0.8) = max(0, 0.8) = 0.8.",
          ],
          answer: "Neuron output = 0.8.",
        },
        {
          title: "Why activation functions matter",
          problem:
            "Explain what happens if a two-layer network uses no activation functions between layers.",
          steps: [
            "First layer: y₁ = W₁x + b₁ (linear).",
            "Second layer: y₂ = W₂y₁ + b₂ = W₂(W₁x + b₁) + b₂ = (W₂W₁)x + (W₂b₁ + b₂).",
            "This is still a linear function of x, equivalent to a single layer.",
          ],
          answer:
            "Without non-linear activations, stacked linear layers collapse into one linear transformation and cannot learn complex non-linear patterns.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "A network gets 98% training accuracy and 62% test accuracy. Suggest two practical changes that might improve generalisation.",
          hint: "Think about overfitting remedies.",
          solution:
            "Collect more varied training data or augment existing data, and apply regularisation such as dropout or weight decay. Also simplify the architecture or stop training earlier based on validation performance, and check for leakage or distribution shift.",
        },
      ],
      quiz: [
        {
          id: "ai-nn-1",
          question: "What is the purpose of a loss function during training?",
          options: [
            "Measure prediction error",
            "Store photographs",
            "Increase screen brightness",
            "Replace training data",
          ],
          answer: 0,
          explanation:
            "A loss function quantifies the difference between predictions and targets; training adjusts parameters to reduce it.",
        },
        {
          id: "ai-nn-2",
          question: "Why are non-linear activation functions needed in neural networks?",
          options: [
            "To make training impossible",
            "So stacked layers can represent non-linear patterns",
            "To remove all weights",
            "To guarantee zero error",
          ],
          answer: 1,
          explanation:
            "Without non-linearity, multiple layers collapse into a single linear transformation; activation functions allow complex non-linear mappings.",
        },
      ],
    },
    {
      id: "nlp",
      title: "Natural Language Processing",
      level: "Advanced",
      stage: "S4–S6 & introductory university",
      duration: "35 min",
      simulationId: "nlp",
      summary:
        "Explore how computers represent and analyse human language, from tokenisation and embeddings to transformers and modern language applications.",
      objectives: [
        "Explain tokenisation, vocabulary and embeddings in language models.",
        "Describe classical NLP tasks such as classification and sentiment analysis.",
        "Explain the attention mechanism and why transformers are powerful.",
        "Discuss limitations including ambiguity, bias and hallucination.",
      ],
      sections: [
        {
          heading: "From text to tokens",
          body: "Computers cannot process raw text directly. Tokenisation splits text into units such as words, subwords or characters. Subword tokenisation (for example byte-pair encoding) handles rare words and multiple languages efficiently. Each token maps to an integer ID; the model learns a vector called an embedding for each token that captures semantic and syntactic similarities.",
          formula: "Text → tokens → token IDs → embeddings",
        },
        {
          heading: "Classical and neural NLP",
          body: "Traditional NLP used rules, bag-of-words features and statistical models for tasks like spam detection, part-of-speech tagging and machine translation. Neural approaches use embeddings and sequence models to capture context. The same token can have different meanings depending on context; contextual embeddings from transformers represent meaning within the surrounding sentence.",
        },
        {
          heading: "Transformers and attention",
          body: "A transformer processes sequences in parallel using self-attention: each token computes query, key and value vectors and attends to other tokens with weights based on query–key similarity. Multi-head attention allows the model to track different relationships at once. Positional encodings preserve word order. Large language models are trained on large text corpora to predict masked or next tokens, acquiring broad linguistic patterns in the process.",
          formula: "Attention(Q, K, V) = softmax(QKᵀ ÷ √dₖ)V",
        },
        {
          heading: "Applications and limitations",
          body: "NLP powers translation, summarisation, chatbots, search and speech assistants. Challenges include ambiguity, sarcasm, low-resource languages such as Kinyarwanda (which need more data and careful community involvement), bias in training text, privacy of user conversations and hallucination—fluent but false content. Reliable systems combine language models with retrieval, verification and human oversight.",
        },
      ],
      vocabulary: [
        { term: "Token", meaning: "A unit of text, such as a word, subword or character, processed by a language model." },
        { term: "Tokenisation", meaning: "The process of splitting text into model-processing units." },
        { term: "Embedding", meaning: "A dense numeric vector representing the meaning or features of a token or text." },
        { term: "Attention", meaning: "A mechanism weighting how much each token in a sequence influences another." },
        { term: "Transformer", meaning: "A neural network architecture based on self-attention, widely used in modern language models." },
        { term: "Hallucination", meaning: "Confident language-model output that is factually incorrect or unsupported." },
      ],
      workedExamples: [
        {
          title: "Tokenisation by hand",
          problem:
            "A simple tokeniser splits on spaces and punctuation. Tokenise the sentence: 'AI is useful, but verify facts.' and count the tokens.",
          steps: [
            "Split on spaces and separate punctuation: AI | is | useful | , | but | verify | facts | .",
            "Count: 8 tokens with punctuation as separate tokens.",
            "A real subword tokeniser may produce a different number, especially for rare words.",
          ],
          answer: "8 tokens in this simple scheme; real tokenisers may split words into subwords.",
        },
        {
          title: "Understanding attention",
          problem:
            "In the sentence 'The bank near the river was steep', why does context matter for the word 'bank'?",
          steps: [
            "The word 'bank' can mean a financial institution or the side of a river.",
            "The surrounding words 'river' and 'steep' provide context clues.",
            "Self-attention allows the representation of 'bank' to incorporate information from 'river' and 'steep'.",
          ],
          answer:
            "Attention combines contextual words ('river', 'steep') so the model interprets 'bank' as a riverbank rather than a financial institution.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "Why might a chatbot confidently state an incorrect historical date, and how can a user reduce this risk?",
          hint: "Think about how language models predict tokens and the role of verification.",
          solution:
            "Language models predict plausible next tokens from patterns in training data; they do not inherently check facts, so they can hallucinate. Users should verify important claims with reliable sources and ask for citations or use retrieval-augmented tools.",
        },
      ],
      quiz: [
        {
          id: "ai-nlp-1",
          question: "What is tokenisation in language processing?",
          options: [
            "Breaking text into model-processing units",
            "Encrypting a hard drive",
            "Cooling a processor",
            "Drawing a graph",
          ],
          answer: 0,
          explanation:
            "Tokenisation divides text into units such as words, subwords or characters that a model can map to numeric IDs.",
        },
        {
          id: "ai-nlp-2",
          question: "What does the attention mechanism in a transformer do?",
          options: [
            "Deletes rare words from text",
            "Weights how much each token influences the representation of another token",
            "Stores images as text",
            "Guarantees factual accuracy",
          ],
          answer: 1,
          explanation:
            "Self-attention computes weighted relationships between tokens, letting each token's representation incorporate context from other tokens in the sequence.",
        },
      ],
    },
    {
      id: "generative-ai",
      title: "Generative AI and Large Models",
      level: "Advanced",
      stage: "S5–S6 & introductory university",
      duration: "35 min",
      simulationId: "nlp",
      summary:
        "Understand how generative models create text, images and code, what prompts and parameters do, and how to use generative tools critically and responsibly.",
      objectives: [
        "Explain how autoregressive language models generate text token by token.",
        "Describe diffusion models for image generation at a high level.",
        "Use prompting strategies such as context, examples and constraints.",
        "Evaluate outputs for accuracy, bias, privacy and copyright risks.",
      ],
      sections: [
        {
          heading: "How text generation works",
          body: "A large language model is trained to predict the next token given previous tokens. During generation, it computes a probability distribution over possible next tokens, samples one according to decoding settings, appends it, and repeats. Temperature controls randomness: low temperature gives focused, repetitive text; higher temperature gives more varied but less predictable text. Top-p/top-k sampling limits choices to likely tokens.",
          formula: "P(next token | previous tokens) from model softmax output",
        },
        {
          heading: "Image and multimodal generation",
          body: "Diffusion models generate images by starting from random noise and iteratively denoising it, guided by a text prompt. During training, noise is added to images and the model learns to reverse the process. Multimodal models connect text, images and audio through shared representations, enabling captioning, image creation and visual question answering. Generated content should be labelled and used transparently.",
        },
        {
          heading: "Prompting effectively",
          body: "Clear prompts provide role/context, the task, relevant input, format and constraints. Giving an example (few-shot prompting) helps when the desired format is specific. For multi-step reasoning, asking for a structured plan or evidence can improve usefulness, but outputs still need checking. Keep sensitive personal data out of prompts, and never share passwords or API keys.",
        },
        {
          heading: "Risks and responsible use",
          body: "Generative outputs can be biased, factually wrong, copyrighted or harmful. Deepfakes and automated misinformation threaten trust; schools and workplaces need clear policies. Responsible use includes verifying facts, disclosing AI assistance where required, respecting privacy and intellectual property, and keeping human accountability for decisions. Generative AI is a tool to assist thinking, not a substitute for understanding.",
        },
      ],
      vocabulary: [
        { term: "Generative AI", meaning: "AI systems that create new content such as text, images, audio or code." },
        { term: "Autoregressive model", meaning: "A model that predicts each next token conditioned on previous tokens." },
        { term: "Temperature", meaning: "A decoding parameter controlling randomness in token selection." },
        { term: "Prompt", meaning: "The input instruction or context given to a generative model." },
        { term: "Diffusion model", meaning: "A generative model that creates data by iteratively removing noise." },
        { term: "Multimodal model", meaning: "A model that processes and relates more than one type of data, such as text and images." },
      ],
      workedExamples: [
        {
          title: "Improving a prompt",
          problem:
            "A student asks: 'Write about cells.' Improve the prompt for a study guide suitable for S2 Biology.",
          steps: [
            "Specify audience and length: S2 student, 200 words.",
            "Specify structure: definition, three key organelles, one example, two quiz questions with answers.",
            "Add constraints: use simple language and accurate scientific terms; include a note to verify with the textbook.",
          ],
          answer:
            "Example: 'Create a 200-word S2 Biology study guide on animal cells for a beginner. Include: a definition, the functions of nucleus, mitochondrion and membrane, one everyday analogy, and two short quiz questions with answers. Use clear headings and accurate scientific terms.'",
        },
        {
          title: "Evaluating factual risk",
          problem:
            "A generative tool gives a detailed answer with historical dates and statistics but no sources. How should you use it?",
          steps: [
            "Treat the specific claims and numbers as unverified.",
            "Check each important fact against reliable textbooks, official data or primary sources.",
            "Ask for sources only as leads, and verify them independently.",
            "Use the structure and explanation as a starting point, not as proof.",
          ],
          answer:
            "Verify every specific claim against trustworthy sources before relying on it; do not cite the AI output as a primary source.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "Explain in one sentence why a language model can sound confident even when it is wrong.",
          hint: "What objective is the model trained on?",
          solution:
            "It is trained to predict likely sequences of tokens from patterns in data, not to verify truth, so fluent, plausible-sounding text can still be factually incorrect.",
        },
      ],
      quiz: [
        {
          id: "ai-gen-1",
          question: "How does an autoregressive language model generate text?",
          options: [
            "It copies whole paragraphs from a database",
            "It predicts and samples tokens one at a time conditioned on previous tokens",
            "It runs a spell checker only",
            "It searches the internet for every word",
          ],
          answer: 1,
          explanation:
            "Autoregressive models generate text sequentially, using the probability distribution over the next token given the prior context.",
        },
        {
          id: "ai-gen-2",
          question: "What does increasing temperature in text generation usually do?",
          options: [
            "Makes output more deterministic and repetitive",
            "Makes token selection more random and varied",
            "Guarantees factual accuracy",
            "Removes the prompt",
          ],
          answer: 1,
          explanation:
            "Higher temperature flattens the probability distribution, increasing randomness and variety at the cost of predictability.",
        },
      ],
    },
    {
      id: "computer-vision",
      title: "Computer Vision and Scientific AI",
      level: "Advanced",
      stage: "S5–S6 & introductory university",
      duration: "35 min",
      simulationId: "vision",
      summary:
        "Discover how computers interpret images through pixels, convolution, classification and segmentation, and how AI supports scientific discovery.",
      objectives: [
        "Explain how images are represented as numeric pixel arrays.",
        "Describe convolution filters, feature maps and pooling in CNNs.",
        "Distinguish image classification, detection and segmentation.",
        "Evaluate applications of scientific AI and their limitations.",
      ],
      sections: [
        {
          heading: "Images as data",
          body: "A digital image is a grid of pixels, each storing intensity or colour values. A grayscale image is a 2D array of numbers (often 0–255); a colour image has three channels (red, green, blue). Computer vision models process these arrays to find patterns. Pixel values alone are not objects; models learn features such as edges, textures and shapes across layers.",
          formula: "Image shape: height × width × channels (e.g., 224 × 224 × 3)",
        },
        {
          heading: "Convolution and CNNs",
          body: "A convolution applies a small filter (kernel) across an image, computing weighted sums at each position. Different filters detect edges, blurs or sharpening. Stacked convolutional layers learn increasingly complex features; pooling reduces spatial resolution and computation. A convolutional neural network (CNN) combines convolution, activation and pooling layers with dense layers for classification.",
          formula: "G[i, j] = Σ Σ I[i+m, j+n] · K[m, n]",
        },
        {
          heading: "Vision tasks",
          body: "Image classification assigns a label to the whole image, such as 'healthy leaf' or 'diseased leaf'. Object detection locates multiple objects with bounding boxes and labels. Semantic segmentation labels every pixel with a class; instance segmentation distinguishes individual objects. Vision models are used in medical imaging, agriculture, quality control, wildlife monitoring and robotics.",
        },
        {
          heading: "Scientific AI and evaluation",
          body: "Scientific AI supports protein structure prediction, drug discovery, climate modelling and materials design. These systems are decision-support tools, not replacements for domain scientists. Evaluation must use representative data, external validation and uncertainty estimates; performance can drop when deployed in new hospitals, farms or regions. Interpretability and human oversight are essential where decisions affect lives.",
        },
      ],
      vocabulary: [
        { term: "Pixel", meaning: "The smallest element of a digital image, storing colour or intensity values." },
        { term: "Convolution", meaning: "Applying a filter across an image to produce a feature map by weighted sums." },
        { term: "Feature map", meaning: "The output of applying a filter to an input image or feature map." },
        { term: "Pooling", meaning: "Down-sampling a feature map to reduce size and computation." },
        { term: "Segmentation", meaning: "Labeling regions or pixels of an image to identify objects or boundaries." },
        { term: "Detection", meaning: "Locating and classifying objects in an image, often with bounding boxes." },
      ],
      workedExamples: [
        {
          title: "Computing a simple convolution",
          problem:
            "A 3 × 3 patch has all values 10. A 2 × 2 edge filter [[−1, −1], [1, 1]] slides over the top-left 2 × 2 block. Compute the output at that position.",
          steps: [
            "Top-left 2 × 2 block is [[10, 10], [10, 10]].",
            "Multiply element-wise: (−1×10) + (−1×10) + (1×10) + (1×10).",
            "= −10 − 10 + 10 + 10 = 0.",
            "A uniform region gives zero response to this horizontal edge filter.",
          ],
          answer: "Output = 0, meaning no horizontal edge is detected in that block.",
        },
        {
          title: "Choosing a vision task",
          problem:
            "A clinic scans chest X-rays and wants to highlight the exact region of a possible infection. Should it use classification, detection or segmentation?",
          steps: [
            "Classification gives only an image-level label, not location.",
            "Detection gives bounding boxes that may be coarse.",
            "Segmentation labels pixels, outlining the region of interest precisely.",
          ],
          answer:
            "Segmentation best highlights the exact region; detection could be a quicker alternative if coarse boxes are enough.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "Explain why a model trained on images from one hospital may perform worse at another hospital.",
          hint: "Think about differences in equipment, patient groups and image processing.",
          solution:
            "Different hospitals may use different scanners, settings and patient populations, so the test images differ from the training distribution (domain shift). The model may rely on hospital-specific artefacts instead of true disease features, reducing accuracy elsewhere.",
        },
      ],
      quiz: [
        {
          id: "ai-vision-1",
          question: "What does image segmentation produce?",
          options: [
            "A label for every image region or pixel",
            "Only a filename",
            "A sound recording",
            "A spreadsheet formula",
          ],
          answer: 0,
          explanation:
            "Segmentation assigns a class label to each pixel or region, outlining boundaries of objects or areas of interest.",
        },
        {
          id: "ai-vision-2",
          question: "What is the role of pooling in a CNN?",
          options: [
            "Increase the number of pixels",
            "Reduce spatial size of feature maps and computation",
            "Encrypt images",
            "Replace labels with random values",
          ],
          answer: 1,
          explanation:
            "Pooling down-samples feature maps, reducing spatial dimensions and computation while retaining important information.",
        },
      ],
    },
    {
      id: "responsible-ai",
      title: "Responsible AI, Evaluation and Research",
      level: "Advanced",
      stage: "S5–S6 & introductory university",
      duration: "40 min",
      simulationId: "experiments",
      summary:
        "Evaluate AI systems beyond a single accuracy score, examine fairness and privacy, and design responsible research and human oversight.",
      objectives: [
        "Evaluate models with accuracy, precision, recall, F1 and confusion matrices.",
        "Explain fairness concerns including group performance gaps and bias.",
        "Describe privacy, transparency, accountability and robustness requirements.",
        "Design simple evaluations and communicate model limitations honestly.",
      ],
      sections: [
        {
          heading: "Understanding performance",
          body: "A confusion matrix counts true positives, false positives, false negatives and true negatives. Accuracy alone can hide poor performance on minority classes or important groups. Precision, recall, F1 and calibration provide a fuller picture; the choice of metric should reflect the real costs of different errors. Evaluate on a held-out test set and report uncertainty.",
          formula: "Accuracy = (TP + TN) ÷ (TP + TN + FP + FN)",
        },
        {
          heading: "Fairness and bias",
          body: "Bias can enter data (historical inequalities, unrepresentative samples), labels (subjective annotations) and model design. Group-level evaluation can reveal gaps: a model may be 92% accurate overall but only 70% for one group. Demographic parity, equalised odds and calibration are different fairness criteria that may conflict; the appropriate choice depends on context and stakeholders. Fairness is not a one-time check but ongoing monitoring.",
          formula: "Demographic parity gap = |P(ŷ=1|group A) − P(ŷ=1|group B)|",
        },
        {
          heading: "Privacy, transparency and accountability",
          body: "AI systems process personal data, so minimisation, consent, secure storage and anonymisation matter. Transparency means people can understand when AI is used, what it does and its limitations. Explainability techniques (such as feature importance or saliency maps) help, though they are not perfect. Accountability requires clear human responsibility, appeals processes and remedies for harm; high-stakes decisions should keep a human in the loop.",
        },
        {
          heading: "Robustness and responsible research",
          body: "Models can fail under distribution shift, adversarial inputs or rare edge cases. Stress-testing, red-teaming and monitoring in deployment help detect failures. Responsible research follows ethical review, documents data sources and limitations, reports negative results honestly, considers environmental and compute costs, and engages affected communities—especially important for under-represented languages and contexts such as Rwanda.",
        },
      ],
      vocabulary: [
        { term: "Bias", meaning: "Systematic unfairness or error that disadvantages particular groups or contexts." },
        { term: "Privacy", meaning: "Protecting personal data and respecting individuals' rights over information about them." },
        { term: "Robustness", meaning: "The ability of a system to perform reliably under varied or unexpected conditions." },
        { term: "Transparency", meaning: "Openness about how a system works, what data it uses and its limitations." },
        { term: "Accountability", meaning: "Clear responsibility for the behaviour and impacts of an AI system." },
        { term: "Calibration", meaning: "How well predicted probabilities match observed frequencies." },
        { term: "Human in the loop", meaning: "A design where a person reviews or can override AI decisions." },
      ],
      workedExamples: [
        {
          title: "Group evaluation reveals a gap",
          problem:
            "A screening model has 90% accuracy overall. For Group A (800 people) it catches 92% of cases; for Group B (200 people) it catches 65% of cases. Explain why the overall score is misleading.",
          steps: [
            "Group A makes up 80% of the data, so its high performance dominates the overall metric.",
            "Group B recall is much lower, meaning true cases are missed more often in that group.",
            "A single overall accuracy hides this inequity.",
          ],
          answer:
            "Overall accuracy masks a large recall gap for Group B; group-level metrics are needed to detect and address the disparity.",
        },
        {
          title: "Precision–recall trade-off",
          problem:
            "A moderation model flags 100 posts: 60 are actually harmful and 40 are not. There are 80 harmful posts in total. Find precision and recall.",
          steps: [
            "TP = 60, FP = 40, FN = 80 − 60 = 20.",
            "Precision = 60 ÷ 100 = 0.60.",
            "Recall = 60 ÷ 80 = 0.75.",
            "F1 = 2 × 0.60 × 0.75 ÷ (0.60 + 0.75) = 0.90 ÷ 1.35 ≈ 0.667.",
          ],
          answer: "Precision 0.60, recall 0.75, F1 ≈ 0.67.",
        },
      ],
      guidedPractice: [
        {
          prompt:
            "A school plans to use an AI system to predict exam performance and identify students for extra support. List three safeguards you would recommend.",
          hint: "Think about data, fairness, transparency and human oversight.",
          solution:
            "Use representative and accurate data with privacy protection; evaluate fairness across student groups and check for bias; keep teachers in the loop so predictions guide rather than determine support, with transparency and an appeals route for students and parents.",
        },
      ],
      quiz: [
        {
          id: "ai-resp-1",
          question: "Why should AI systems be evaluated across different groups?",
          options: [
            "To identify unequal performance and potential bias",
            "To make every output identical",
            "To avoid testing",
            "To remove human oversight",
          ],
          answer: 0,
          explanation:
            "Group-level evaluation can reveal performance gaps hidden by an overall accuracy score, allowing bias to be identified and addressed.",
        },
        {
          id: "ai-resp-2",
          question: "What does 'human in the loop' mean in AI design?",
          options: [
            "No humans are involved in the system",
            "A person reviews or can override AI decisions",
            "Only humans label training data",
            "The model runs faster with humans",
          ],
          answer: 1,
          explanation:
            "Human-in-the-loop design keeps meaningful human oversight and the ability to review or override consequential AI decisions.",
        },
      ],
    },
  ]),
};
