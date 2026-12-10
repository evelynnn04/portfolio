export interface ProjectLink {
  title: string;
  url: string;
}

export type ProjectCategory = "AI and Data" | "Software Engineering";

export interface Project {
  id: string;
  name: string;
  category: ProjectCategory;
  /** Transparent logo; when set, cards show it instead of the first photo. */
  logo?: string;
  photos?: string[];
  description: string;
  coreFeatures?: string[];
  /** What I personally built or did on the project. */
  contributions?: string[];
  techStack: string[];
  duration: string;
  links?: ProjectLink[];
}

export const projects: Project[] = [
  {
    id: "bara-wildfire-dashboard",
    logo: "/projects/bara/logo.webp",
    name: "Bara",
    photos: [
      "/projects/bara/bara_1.webp",
      "/projects/bara/bara_2.webp"
    ],
    category: "AI and Data",
    description: "Bara is a wildfire monitoring dashboard for Indonesia, built by a team for the NASA Space Apps Challenge 2026. It serves NASA FIRMS active fire data, harmonized across the MODIS and VIIRS satellite sensors, through a FastAPI and DuckDB backend, and presents it on an interactive map with historical analytics, a burning activity calendar, anomaly detection, likely fire causes and a fire outlook for every map cell.",
    coreFeatures: [
      "NASA FIRMS fire record for Indonesia, harmonized across the MODIS and VIIRS sensors",
      "Interactive map with area and polygon selection and a timeline to step through and animate fire activity",
      "Historical analytics, a burning activity calendar and detection of unusual months",
      "Largest fire events with their likely cause from environmental context",
      "Fire outlook per map cell for the coming days, months and years",
      "Email alerts on anomalies and hourly data updates as a Cloud Run job"
    ],
    contributions: [
      "Built the dashboard, interactive fire map and timeline animation",
      "Added CSV export and the landing page",
      "Deployed the app on Google Cloud Run"
    ],
    techStack: ["TypeScript", "MapLibre GL JS", "Three.js", "Python", "FastAPI", "DuckDB", "Docker", "Google Cloud"],
    duration: "November 2026",
    links: [
      { title: "GitHub", url: "https://github.com/evelynnn04/bara-nasa-spaceapps" }
    ]
  },
  {
    id: "phonix",
    logo: "/projects/phonix/logo.webp",
    name: "PHONIX",
    photos: [
      "/projects/phonix/phonix_1.webp",
      "/projects/phonix/phonix_2.webp",
      "/projects/phonix/phonix_3.webp",
      "/projects/phonix/phonix_4.webp",
      "/projects/phonix/phonix_5.webp",
      "/projects/phonix/phonix_6.webp"
    ],
    category: "AI and Data",
    description: "PHONIX is an AI-powered solution designed to address slow government response times by proactively extracting unstructured citizen complaints from social media platforms like X. Built for BRIN AIDeaNation 2026, it uses an integrated AI pipeline to automatically convert informal, emotional narratives and slang into structured, actionable reporting tickets. This project is a Retrieval-Augmented Generation (RAG) system that scrapes data, stores it in a vector database (ChromaDB), and provides an API and CLI for querying the information using an LLM via the Groq API.",
    coreFeatures: [
      "Retrieval-Augmented Generation (RAG) architecture for intelligent querying",
      "Automated web scraping and data ingestion pipeline",
      "Advanced NLP intent parsing and query sanitization",
      "Real-time user chat interface and administrative dashboard with WebSocket-based communication",
      "Microservices backend on Kubernetes (K3s): a Node.js service for dashboard operations and FastAPI services powering the core AI pipeline"
    ],
    contributions: [
      "Built the React chat and admin dashboard with WebSockets",
      "Built microservices on Kubernetes (K3s) with Node.js and FastAPI",
      "Built the LLM intent parser"
    ],
    techStack: ["React", "TypeScript", "Node.js", "Express", "SQLite", "Python", "FastAPI", "ChromaDB", "Groq", "WebSocket", "K3s"],
    duration: "August 2026",
    links: [
      { title: "GitHub", url: "https://github.com/evelynnn04/PHONIX-BRIN-AIDeaNation" }
    ]
  },
  {
    id: "sippolusi",
    logo: "/projects/sippolusi/logo.webp",
    name: "SIPPolusi",
    photos: [
      "/projects/sippolusi/sippolusi_1.webp",
      "/projects/sippolusi/sippolusi_2.webp",
      "/projects/sippolusi/sippolusi_3.webp"
    ],
    category: "AI and Data",
    description: "SIPPolusi (Sistem Informasi Pemandu Perjalanan dalam Polusi) is an end-to-end, pollution-exposure-aware routing system for people walking and cycling in Jakarta, built by a team of five for the IF5200 Applied Research Project in ITB's Master of Informatics program. It estimates PM2.5 and NO₂ for every road segment with spatial downscaling models, then suggests routes that balance travel time against pollution exposure in a web map app with turn-by-turn navigation.",
    coreFeatures: [
      "Spatial downscaling of air pollution per road segment: IDW with an ST-GNN correction for PM2.5 and XGBoost with an IDW correction for NO₂",
      "Exposure-aware routing with fastest, balanced and cleanest options, using scalarized A* by default and a multi-objective reinforcement learning (MORL) route model as an alternative",
      "Web map with a pollution heatmap, turn-by-turn navigation, a bilingual interface and a mobile layout",
      "Microservices: FastAPI Cache API, NGINX API gateway with rate limiting, data worker, MLflow model registry and PostgreSQL/PostGIS",
      "CI/CD, monitoring with Prometheus and Grafana, and deployment on Railway and Google Cloud"
    ],
    contributions: [
      "Built the map frontend with MapLibre GL JS",
      "Trained the multi-objective RL route model",
      "Set up the API gateway, CI/CD, MLflow and monitoring"
    ],
    techStack: ["TypeScript", "MapLibre GL JS", "Python", "FastAPI", "PostgreSQL", "PostGIS", "PyTorch", "XGBoost", "MLflow", "NGINX", "Docker", "GitHub Actions", "Prometheus", "Grafana", "Google Cloud", "Railway"],
    duration: "September 2026 - December 2026",
    links: [
      { title: "GitHub", url: "https://github.com/ppthimmel/SIPPolusi" }
    ]
  },
  {
    id: "glancely",
    logo: "/projects/glancely/logo.webp",
    name: "Glancely",
    photos: [
      "/projects/glancely/glancely_1.webp",
      "/projects/glancely/glancely_2.webp",
      "/projects/glancely/glancely_3.webp",
      "/projects/glancely/glancely_4.webp"
    ],
    category: "Software Engineering",
    description: "Glancely is a Chrome extension that translates any word you rest the mouse on. Switch it on, point at a word, and a small tooltip shows its translation, plus part of speech and meanings for English words. It translates with Chrome's built-in, on-device translator by default, so it is free and works offline, or optionally with Claude using your own API key, which reads the word in its sentence to pick the right meaning.",
    coreFeatures: [
      "Hover a word to see its translation in a tooltip, with the word highlighted",
      "On-device translation and language detection with Chrome's built-in AI, free and offline once a language is downloaded",
      "Optional Claude engine that translates the word in the context of its sentence",
      "English meanings and part of speech from Wiktionary through the Free Dictionary API",
      "Popup switch and keyboard shortcut, settings page, per-site skipping and a hold-key mode"
    ],
    contributions: [
      "Built the whole extension solo",
      "Added on-device and Claude translation, plus word meanings",
      "Wrote tests and prepared the Chrome Web Store release"
    ],
    techStack: ["TypeScript", "HTML", "CSS", "Chrome Extensions", "Claude API"],
    duration: "December 2026",
    links: [
      { title: "GitHub", url: "https://github.com/evelynnn04/glancely" }
    ]
  },
  {
    id: "synthetio",
    logo: "/projects/synthetio/logo.webp",
    name: "Synthetio",
    photos: [],
    category: "AI and Data",
    description: "Synthetio is a biomedical question-answering chat app built on the Hetionet knowledge graph, for people who want simple, factual explanations of how symptoms, diseases, compounds and side effects connect. Users ask questions in English or Indonesian; the app recognizes the intent and the medical entities in the question, turns them into a Neo4j graph query and answers in plain language. Built by a team of three.",
    coreFeatures: [
      "Chat interface for asking questions in natural language, in English or Indonesian",
      "More than 10 question types: diseases from symptoms, symptoms of a disease, side effects of a compound, compounds that treat a disease, gene targets, anatomy and pharmacologic classes",
      "Intent recognition and entity matching with sentence transformers and fuzzy matching",
      "Answers from the Hetionet biomedical knowledge graph, queried in Neo4j"
    ],
    contributions: [
      "Built the chat interface in Flet",
      "Extended the knowledge graph query router and entity dictionary"
    ],
    techStack: ["Python", "Flet", "Neo4j", "Sentence Transformers", "RapidFuzz", "Docker"],
    duration: "November 2025 - December 2025",
    links: [
      { title: "GitHub", url: "https://github.com/RunningPie/synthetio" }
    ]
  },
  {
    id: "claris",
    logo: "/projects/claris/logo.webp",
    name: "CLARIS",
    photos: [
      "/projects/claris/claris_main.webp",
      "/projects/claris/claris_camera.webp",
      "/projects/claris/claris_sending.webp",
      "/projects/claris/claris_sent.webp"
    ],
    category: "AI and Data",
    description: "CLARIS (Clear and Live Automated Response for Inclusive Safety) is a Flutter mobile app that makes emergency services accessible to the deaf and hard-of-hearing community. Users pick the type of emergency and record their message in sign language; a sign language recognition model turns it into text, and the app sends it with their location to emergency services (112) as a text-to-speech message. Built by Team MED, a team of three, for Datathon 2025 by RISTEK UI.",
    coreFeatures: [
      "Emergency type selection (medical, fire, intruder) from an icon-based grid",
      "Sign language video recording with the front camera, starting automatically",
      "Sign language recognition from hand landmarks, exported as a TensorFlow Lite model for the phone",
      "Automatic alert to emergency services (112) with the user's location and a text-to-speech message",
      "Animated connecting, sending and sent screens to reassure the user, plus a profile and FAQ"
    ],
    contributions: [
      "Built the app screens and sign language camera in Flutter",
      "Styled the app and produced the Android build"
    ],
    techStack: ["Flutter", "Dart", "Python", "TensorFlow", "MediaPipe"],
    duration: "July 2025",
    links: [
      { title: "GitHub", url: "https://github.com/RunningPie/DATATHON-CLARIS" }
    ]
  },
  {
    id: "glancely-pdf",
    logo: "/projects/glancely-pdf/logo.webp",
    name: "Glancely PDF",
    photos: [
      "/projects/glancely-pdf/glancely-pdf_1.webp",
      "/projects/glancely-pdf/glancely-pdf_2.webp",
      "/projects/glancely-pdf/glancely-pdf_3.webp"
    ],
    category: "Software Engineering",
    description: "Glancely PDF is a Chrome extension for reading PDFs in another language: rest the mouse on any word and a small tooltip shows its translation, plus its meaning for English words. It is the PDF sibling of Glancely, which can't reach into Chrome's own PDF viewer, so it lays its own pdf.js reader over that viewer in the same tab. It translates with Chrome's built-in, on-device translator by default, or optionally with Claude, which reads the word in its sentence to pick the right meaning.",
    coreFeatures: [
      "Reader laid over any PDF opened in Chrome, keeping the tab and its address",
      "Hover a word to see its translation and, for English words, its meanings",
      "Chrome's on-device translator by default, or Claude with your own API key",
      "Sentences read across PDF line breaks, so Claude gets the right context",
      "Zoom, find, table of contents, rotation, saving a copy and reopening at the last page"
    ],
    contributions: [
      "Built the whole extension solo",
      "Laid a pdf.js reader over Chrome's PDF viewer",
      "Wrote unit and end-to-end tests"
    ],
    techStack: ["TypeScript", "HTML", "CSS", "Chrome Extensions", "pdf.js", "Claude API", "Playwright"],
    duration: "December 2026",
    links: [
      { title: "GitHub", url: "https://github.com/evelynnn04/glancelyPDF" }
    ]
  },
  {
    id: "flip-fluid-simulation",
    name: "FLIP Fluid Simulation on GPU",
    photos: [
      "/projects/flip-fluid-simulation/flip_1.webp",
      "/projects/flip-fluid-simulation/flip_2.webp",
      "/projects/flip-fluid-simulation/flip_3.webp"
    ],
    category: "Software Engineering",
    description: "A two-dimensional FLIP (Fluid-Implicit Particle) fluid simulation with an interactive OpenGL interface, built for a GPU programming course by a team of two. It ships a CPU version and a CUDA version that updates the rendered particles directly on the GPU through CUDA–OpenGL interop, with a validator that checks the GPU results against the CPU and a benchmark mode across grid resolutions.",
    coreFeatures: [
      "FLIP fluid simulation with adjustable particles, gravity, PIC/FLIP blend and grid resolution",
      "CPU implementation and a CUDA implementation with CUDA–OpenGL interop",
      "Interactive OpenGL interface: drag an obstacle, pause, reset and toggle the grid",
      "Headless validator that compares GPU and CPU results numerically",
      "Benchmark mode that averages steady-state frames at several resolutions"
    ],
    contributions: [
      "Wrote the CPU simulation and OpenGL interface",
      "Built and optimized the CUDA version",
      "Added GPU-vs-CPU validation and benchmarks"
    ],
    techStack: ["C++", "CUDA", "OpenGL"],
    duration: "May 2026 - June 2026",
    links: [
      { title: "GitHub", url: "https://github.com/evelynnn04/TugasBesarGPUProgramming" }
    ]
  },
  {
    id: "mlops-demand-forecasting",
    name: "E-Commerce Demand Forecasting MLOps",
    photos: [
      "/projects/mlops-demand-forecasting/mlops-demand-forecasting_1.webp"
    ],
    category: "AI and Data",
    description: "An end-to-end Machine Learning Operations (MLOps) pipeline for forecasting store-level demand using the Rossmann Store Sales dataset. This project transitions a machine learning model from a local training script into a production-ready, containerized microservice running on Kubernetes with feature stores, model registries, and monitoring.",
    coreFeatures: [
      "End-to-end MLOps pipeline running entirely on Kubernetes (K3s)",
      "Feature store integration using Feast and PostgreSQL",
      "Continuous model training and registry management with MLflow",
      "Zero-downtime blue-green model serving via FastAPI",
      "Comprehensive drift monitoring and data validation (Great Expectations, Evidently AI)"
    ],
    contributions: [
      "Built data validation with Great Expectations",
      "Set up CI/CD and continuous training",
      "Added Kafka batch processing, drift monitoring and robustness tests"
    ],
    techStack: ["XGBoost", "Feast", "MLflow", "Python", "FastAPI", "Apache Kafka", "React", "Docker", "K3s", "GitHub Actions", "Great Expectations", "Evidently AI", "Grafana", "Prometheus"],
    duration: "April 2026 - May 2026",
    links: [
      { title: "GitHub", url: "https://github.com/AureliusJustin/AI-in-Production---Group-7" }
    ]
  },
  {
    id: "javanese-asr",
    name: "Javanese Speech Recognition",
    photos: [
      "/projects/javanese-asr/asr_1.webp",
      "/projects/javanese-asr/asr_2.webp",
      "/projects/javanese-asr/asr_3.webp"
    ],
    category: "AI and Data",
    description: "Fine-tunes pretrained speech models (Whisper and Meta's MMS) for automatic speech recognition in Javanese, built by a team for a speech processing course. It covers loading a recorded Javanese speech dataset, training with mixed precision and gradient accumulation, measuring word error rate, and transcribing new audio.",
    coreFeatures: [
      "Dataset loading that reads speaker, gender and native-speaker information from file names",
      "Filtering by gender, native status and speaker",
      "Fine-tuning pipeline with mixed precision and gradient accumulation",
      "Evaluation with word error rate (WER) and transcription of new audio"
    ],
    contributions: [
      "Built the dataset loader with speaker metadata"
    ],
    techStack: ["Python", "PyTorch", "Hugging Face Transformers", "Librosa"],
    duration: "November 2025 - December 2025",
    links: [
      { title: "GitHub", url: "https://github.com/evelynnn04/IF4071-tubes2-ASR" }
    ]
  },
  {
    id: "tourist-review-nlp",
    name: "Tourist Review NLP Pipeline",
    photos: [
      "/projects/tourist-review-nlp/nlp_1.webp",
      "/projects/tourist-review-nlp/nlp_2.webp",
      "/projects/tourist-review-nlp/nlp_3.webp"
    ],
    category: "AI and Data",
    description: "An NLP pipeline for Indonesian tourist attraction reviews, built by a team for a natural language processing course. It translates reviews into English, runs aspect-based sentiment analysis (ABSA) to find what visitors talk about and how they feel about it, and summarizes them, all from one interactive command-line app that lets users compare several models for each step.",
    coreFeatures: [
      "Translation of Indonesian reviews into English, comparing Helsinki-NLP, NLLB, mBART and an LSTM model",
      "Aspect-based sentiment analysis in three steps: aspect extraction, aspect classification and sentiment per aspect",
      "ABSA models compared: fine-tuned BERT, DeBERTa-v3 and ELECTRA against a TF-IDF and logistic regression baseline",
      "Summarization with TextRank and fine-tuned BART",
      "Interactive command-line app with animations that runs reviews through each step"
    ],
    contributions: [
      "Built and evaluated the aspect-based sentiment analysis models",
      "Built the command-line app connecting the pipeline"
    ],
    techStack: ["Python", "PyTorch", "Hugging Face Transformers", "Scikit-learn", "Pandas", "Gemini"],
    duration: "November 2025",
    links: [
      { title: "GitHub", url: "https://github.com/AureliusJustin/Tugas-Besar-NLP" }
    ]
  },
  {
    id: "dtw-speech-recognition",
    name: "DTW Speech Recognition",
    photos: [
      "/projects/dtw-speech-recognition/dtw_alignment_example.webp",
      "/projects/dtw-speech-recognition/mahalanobis_threshold_analysis.webp",
      "/projects/dtw-speech-recognition/euclidean_confusion_matrix_closed.webp",
      "/projects/dtw-speech-recognition/euclidean_accuracy_comparison.webp"
    ],
    category: "AI and Data",
    description: "A simple speech recognition system that recognizes the Indonesian vowels a, i, u, e and o using Dynamic Time Warping (DTW). It extracts 39-dimensional MFCC features from audio and builds generalized segmented templates by aligning training samples, then classifies new recordings by comparing them against those templates. Built by a team.",
    coreFeatures: [
      "39-dimensional MFCC features: 13 coefficients plus their first and second derivatives",
      "Generalized segmented templates built by aligning training samples into k segments",
      "Three ways to score a match: Euclidean DTW distance, Mahalanobis distance and Gaussian likelihood",
      "Closed-set recognition and open-set recognition that rejects unknown sounds with a threshold",
      "Visualizations: confusion matrices, DTW alignment paths, MFCC spectrograms, distance distributions and threshold analysis"
    ],
    contributions: [
      "Added Mahalanobis distance scoring",
      "Built the evaluation and visualizations"
    ],
    techStack: ["Python", "NumPy", "SciPy", "Librosa", "Scikit-learn", "Matplotlib", "Seaborn"],
    duration: "October 2025",
    links: [
      { title: "GitHub", url: "https://github.com/Yusufarsan/dtw-speech-recognition" }
    ]
  },
  {
    id: "connect4-ai-bots",
    name: "Connect 4 AI Bots",
    photos: [
      "/projects/connect4-ai-bots/connect4_1.webp",
      "/projects/connect4-ai-bots/connect4_2.webp",
      "/projects/connect4-ai-bots/connect4_3.webp"
    ],
    category: "AI and Data",
    description: "Implements and compares AI bots that play Connect 4, for the IF5150 Advanced Artificial Intelligence course. Alongside optimized Minimax and Expectimax bots, it adds a simulated annealing bot and a genetic algorithm bot, and runs a round-robin tournament to compare their win rates and speed.",
    coreFeatures: [
      "Optimized Minimax and Expectimax bots",
      "Local search bot with simulated annealing and an evolutionary bot with a genetic algorithm",
      "Additional evaluation function to strengthen the bots",
      "Round-robin tournament with multiprocessing and charts of win rates and speed"
    ],
    contributions: [
      "Built the genetic algorithm bot"
    ],
    techStack: ["Python", "NumPy", "Pandas", "Matplotlib", "Seaborn"],
    duration: "September 2025 - October 2025",
    links: [
      { title: "GitHub", url: "https://github.com/evelynnn04/tubes1_aiLanjut" }
    ]
  },
  {
    id: "cliva",
    name: "CLIVA",
    photos: [
      "/projects/cliva/cliva_1.webp",
      "/projects/cliva/cliva_2.webp",
      "/projects/cliva/cliva_3.webp",
      "/projects/cliva/cliva_4.webp",
      "/projects/cliva/cliva_5.webp",
      "/projects/cliva/cliva_6.webp"
    ],
    category: "Software Engineering",
    description: "CLIVA (Community-based Local Infrastructure Visualization and Analysis) is a GIS-based health planning web platform that helps regional health planners close gaps in access to healthcare in Indonesia. It maps areas with limited access, ranks districts by priority for new community health centers (Puskesmas), simulates the effect of building new ones, and includes an AI assistant for planning questions.",
    coreFeatures: [
      "Heatmap of areas with limited access to healthcare",
      "District priority scoring for new community health centers",
      "What-if simulator for the impact of a new health center",
      "Data management for health centers and population",
      "AI chatbot for health planning, using Llama 3.1 through Groq"
    ],
    contributions: [
      "Built the landing, about, sign-in and sign-up pages",
      "Built the error pages"
    ],
    techStack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "FastAPI", "PostgreSQL", "PostGIS", "Docker", "Groq"],
    duration: "July 2025 - August 2025",
    links: [
      { title: "Frontend", url: "https://github.com/CLIVA-WebApp/Frontend" },
      { title: "Backend", url: "https://github.com/CLIVA-WebApp/Backend" }
    ]
  },
  {
    id: "raft-kv-store",
    name: "Rafted: Raft Consensus Key-Value Store",
    photos: [
      "/projects/raft-kv-store/raft_1.webp",
      "/projects/raft-kv-store/raft_2.webp"
    ],
    category: "Software Engineering",
    description: "A fault-tolerant distributed key-value store built on the Raft consensus protocol, for the IF3130 Parallel and Distributed Systems course by a team of three. A cluster of nodes elects a leader, replicates every command to a majority before committing it, and keeps serving when nodes fail, with nodes that can join or leave while the cluster runs.",
    coreFeatures: [
      "Leader election with randomized timeouts and heartbeats",
      "Log replication: a command is committed once a majority of nodes has it",
      "Membership changes: add and remove nodes while the cluster runs",
      "In-memory key-value store with set, get, delete, append and string length commands",
      "Client redirection to the current leader, with every node running in Docker"
    ],
    contributions: [
      "Wrote the core Raft node, log and server",
      "Added membership changes and the client terminal",
      "Set up Docker for the cluster"
    ],
    techStack: ["TypeScript", "Node.js", "Express", "Docker"],
    duration: "May 2025 - June 2025",
    links: [
      { title: "GitHub", url: "https://github.com/labsister21/tugas-besar-sister-sisterzz" }
    ]
  },
  {
    id: "if-itb-quality-management-system",
    name: "IF ITB Quality Management System",
    category: "Software Engineering",
    description: "A quality management system for the Informatics Engineering study program at ITB, built for the Software Project course. Lecturers and QA teams use role-based dashboards to manage curriculum and course evaluations, backed by a Golang REST API.",
    coreFeatures: [
      "ERD and relational database schema for academic assessment metrics",
      "Role-based dashboards for lecturers and QA teams to manage curriculum and course evaluations, built with React and TypeScript",
      "Golang backend with REST APIs to process curriculum and course evaluation data",
      "CSV export for data analysis"
    ],
    contributions: [
      "Designed the database schema",
      "Built role-based dashboards in React",
      "Built the Go REST API with CSV export"
    ],
    techStack: ["React", "TypeScript", "Go", "REST API"],
    duration: "March 2025 - June 2025",
    links: [
      { title: "GitLab", url: "https://gitlab.informatika.org/manajemen_mutu_if/be-capaian-kinerja-mutu-prodi-if/-/releases/v0.4.1" }
    ]
  },
  {
    id: "ml-algorithms-from-scratch",
    name: "KNN, Naive Bayes & ID3 From Scratch",
    photos: [
      "/projects/ml-algorithms-from-scratch/ml-algorithms-from-scratch_1.webp",
      "/projects/ml-algorithms-from-scratch/ml-algorithms-from-scratch_2.webp",
      "/projects/ml-algorithms-from-scratch/ml-algorithms-from-scratch_3.webp"
    ],
    category: "AI and Data",
    description: "Machine learning algorithms written from scratch for IF3170 Artificial Intelligence at ITB: K-Nearest Neighbors, Naive Bayes and the ID3 decision tree, run and compared through Jupyter notebooks.",
    coreFeatures: [
      "K-Nearest Neighbors classifier",
      "Naive Bayes classifier",
      "ID3 decision tree learning"
    ],
    contributions: [
      "Did the data analysis and preprocessing",
      "Implemented KNN, Naive Bayes and ID3"
    ],
    techStack: ["Python", "Jupyter"],
    duration: "November 2024 - June 2025",
    links: [
      { title: "GitHub", url: "https://github.com/evelynnn04/Tubes2_AI" }
    ]
  },
  {
    id: "tubes2-ml-cnn-rnn-lstm",
    name: "CNN, RNN & LSTM From Scratch",
    photos: [
      "/projects/tubes2-ml-cnn-rnn-lstm/tubes2-ml-cnn-rnn-lstm_1.webp",
      "/projects/tubes2-ml-cnn-rnn-lstm/tubes2-ml-cnn-rnn-lstm_2.webp",
      "/projects/tubes2-ml-cnn-rnn-lstm/tubes2-ml-cnn-rnn-lstm_3.webp",
      "/projects/tubes2-ml-cnn-rnn-lstm/tubes2-ml-cnn-rnn-lstm_4.webp"
    ],
    category: "AI and Data",
    description: "A from-scratch implementation of Convolutional, Recurrent and Long Short-Term Memory neural networks for IF3270 Machine Learning at ITB, built by a team of three. Models are trained in Keras, then their weights are loaded into the hand-written forward-propagation implementation so predictions and F1 scores can be compared directly against Keras.",
    coreFeatures: [
      "CNN for image classification and RNN/LSTM for text classification",
      "Forward and backward propagation implemented without a deep learning framework",
      "Comparison of different numbers of layers, neurons and directions",
      "Weight extraction from Keras models to verify the from-scratch results"
    ],
    contributions: [
      "Implemented LSTM forward propagation from scratch",
      "Trained and compared LSTM variants"
    ],
    techStack: ["Python", "TensorFlow", "NumPy", "Scikit-learn", "Pandas", "Matplotlib", "Jupyter"],
    duration: "May 2025",
    links: [
      { title: "GitHub", url: "https://github.com/evelynnn04/tubes2-ml" }
    ]
  },
  {
    id: "cnn-image-classification",
    name: "CNN Image Classification",
    photos: [],
    category: "AI and Data",
    description: "An image classification practicum for the IF3270 Machine Learning course, done with a partner. It walks through exploratory data analysis, splitting, preprocessing in a pipeline, and modeling with convolutional neural networks: an AlexNet built from scratch compared with a fine-tuned pretrained model.",
    coreFeatures: [
      "Exploratory data analysis of the image dataset",
      "Training and validation split and a preprocessing pipeline",
      "AlexNet architecture built from scratch",
      "Fine-tuned pretrained model for comparison, evaluated with confusion matrices"
    ],
    contributions: [
      "Did the analysis, preprocessing and model training with my partner"
    ],
    techStack: ["Python", "TensorFlow", "Scikit-learn", "Pandas", "Matplotlib", "Seaborn"],
    duration: "April 2025",
    links: [
      { title: "GitHub", url: "https://github.com/evelynnn04/Praktikum_2_ML" }
    ]
  },
  {
    id: "ffnn-from-scratch",
    name: "Feedforward Neural Network From Scratch",
    photos: [
      "/projects/ffnn-from-scratch/ffnn-from-scratch_1.webp",
      "/projects/ffnn-from-scratch/ffnn-from-scratch_2.webp",
      "/projects/ffnn-from-scratch/ffnn-from-scratch_3.webp"
    ],
    category: "AI and Data",
    description: "A flexible Feedforward Neural Network (FFNN) implemented from scratch for IF3270 Machine Learning. It supports multiple activation functions, loss functions and weight initialization methods, includes an autodiff-based variant alongside the basic one, and ships with notebooks for training, visualization and analysis.",
    coreFeatures: [
      "Activations: Linear, ReLU, Sigmoid, tanh and Softmax",
      "Losses: MSE, Binary Cross-Entropy and Categorical Cross-Entropy",
      "Zero, uniform and normal weight initialization",
      "Gradient-descent training with an automatic differentiation implementation",
      "Model visualization and analysis tooling"
    ],
    contributions: [
      "Built the core neural network",
      "Added activations, normalization and regularization",
      "Ran experiments on depth, width and learning rate"
    ],
    techStack: ["Python", "NumPy", "Scikit-learn", "Matplotlib", "Jupyter"],
    duration: "March 2025 - April 2025",
    links: [
      { title: "GitHub", url: "https://github.com/evelynnn04/ML-Tubes1-K33" }
    ]
  },
  {
    id: "parallel-pathfinder-network",
    name: "Parallel Pathfinder Network",
    photos: [
      "/projects/parallel-pathfinder-network/pp_1.webp",
      "/projects/parallel-pathfinder-network/pp_2.webp",
      "/projects/parallel-pathfinder-network/pp_3.webp"
    ],
    category: "Software Engineering",
    description: "Builds a Pathfinder Network from a text and speeds it up with four kinds of parallel computing, for the IF3130 Parallel and Distributed Systems course by a team. The program extracts unique words, builds a co-occurrence graph from word distances, turns cosine similarity into a distance matrix, and runs Pathfinder Network Scaling, comparing serial and parallel run times.",
    coreFeatures: [
      "Text preprocessing and unique word extraction",
      "Co-occurrence graph and cosine-similarity distance matrix",
      "Pathfinder Network Scaling (PNS) on the distance matrix",
      "Parallel versions with OpenMP, Open MPI, AVX2 SIMD and CUDA, each compared with the serial version"
    ],
    contributions: [
      "Built the AVX2 and CUDA versions",
      "Fixed the MPI version and measured speedups"
    ],
    techStack: ["C++", "CUDA", "OpenMP", "MPI"],
    duration: "March 2025 - April 2025",
    links: [
      { title: "GitHub", url: "https://github.com/labsister21/tugas-kecil-sister-sisterzz" }
    ]
  },
  {
    id: "postgreysiasql",
    name: "PostgreysiaSQL Mini DBMS",
    photos: [
      "/projects/postgreysiasql/postgreysiasql_1.webp",
      "/projects/postgreysiasql/postgreysiasql_2.webp"
    ],
    category: "Software Engineering",
    description: "A mini database management system built for the IF3140 Database Systems major project. It can read and update existing tables, and implements the main DBMS components: a query optimizer, storage manager, failure recovery, concurrency control and query processor. A server and one or more clients can run side by side to execute multiple transactions simultaneously.",
    coreFeatures: [
      "Query optimizer for improving query execution",
      "Storage manager for reading and modifying tables",
      "Concurrency control for simultaneous transactions",
      "Failure recovery mechanism",
      "Client-server architecture with multiple clients"
    ],
    contributions: [
      "Built failure recovery with logging and checkpoints"
    ],
    techStack: ["Python"],
    duration: "November 2024 - December 2024",
    links: [
      { title: "GitHub", url: "https://github.com/evelynnn04/postgreysiaSQL" }
    ]
  },
  {
    id: "diagonal-magic-cube",
    name: "Diagonal Magic Cube Local Search",
    photos: [
      "/projects/diagonal-magic-cube/gui.webp"
    ],
    category: "AI and Data",
    description: "Solves the 5x5x5 diagonal magic cube with local search algorithms for the IF3170 Artificial Intelligence course at ITB, by a team of five. The objective counts how many rows, columns and diagonals miss the magic number, and each step swaps two cells. A desktop app replays every run step by step like a video, so the algorithms can be compared visually.",
    coreFeatures: [
      "Steepest-ascent hill climbing, hill climbing with sideways moves, random restart and stochastic hill climbing",
      "Simulated annealing and a genetic algorithm",
      "Objective function plots for every run",
      "Video-player-style app to replay the cube's state at each step"
    ],
    contributions: [
      "Implemented three hill climbing variants",
      "Built the replay app in Flet"
    ],
    techStack: ["Python", "Flet", "NumPy", "Matplotlib", "Seaborn"],
    duration: "October 2024 - November 2024",
    links: [
      { title: "GitHub", url: "https://github.com/Zechtro/DiagonalMagicCube_with_LocalSearch" }
    ]
  },
  {
    id: "linkinpurry",
    name: "LinkInPurry",
    photos: [
      "/projects/linkinpurry/lp_1.webp",
      "/projects/linkinpurry/lp_2.webp",
      "/projects/linkinpurry/lp_3.webp",
      "/projects/linkinpurry/lp_4.webp"
    ],
    category: "Software Engineering",
    description: "A web-based job search application built for the Web Development course. It covers job vacancy management and personalized job recommendations, with a PHP backend handling vacancies, recommendations and file attachments for job listings.",
    coreFeatures: [
      "Web interfaces in JavaScript, HTML and CSS for job vacancy management",
      "Personalized job recommendations",
      "PHP backend for job vacancies, recommendations and file attachments"
    ],
    contributions: [
      "Built the company pages for job vacancies and applicants",
      "Built the PHP vacancy backend with validation",
      "Wrote the job recommendation queries"
    ],
    techStack: ["JavaScript", "HTML", "CSS", "PHP"],
    duration: "October 2024",
    links: [
      { title: "GitHub", url: "https://github.com/evelynnn04/if3110-tubes-2024-k02-18" }
    ]
  },
  {
    id: "fingerprint-identification",
    name: "Fingerprint Identification System",
    photos: [
      "/projects/fingerprint-identification/fingerprint_1.webp"
    ],
    category: "Software Engineering",
    description: "A desktop app that identifies a person from a fingerprint image using pattern matching, for the IF2211 Algorithm Strategies course by a team of three. It turns fingerprint images into patterns, searches them with the Knuth-Morris-Pratt and Boyer-Moore algorithms, and links the match to the person's identity in a database.",
    coreFeatures: [
      "Fingerprint matching with Knuth-Morris-Pratt (KMP) and Boyer-Moore (BM)",
      "Identity lookup from a SQLite database",
      "Encrypted personal data in the database",
      "Shows the matched fingerprint, the match percentage and the search time"
    ],
    contributions: [
      "Built fingerprint image processing",
      "Built the SQLite database layer with RSA encryption"
    ],
    techStack: ["C#", ".NET", "SQLite"],
    duration: "May 2024 - June 2024",
    links: [
      { title: "GitHub", url: "https://github.com/Julian-Caleb/Tubes3_Oh_hmm" }
    ]
  },
  {
    id: "word-ladder-solver",
    name: "Word Ladder Solver",
    photos: [
      "/projects/word-ladder-solver/word-ladder-solver_1.webp"
    ],
    category: "Software Engineering",
    description: "A solver with a Java Swing GUI for the word ladder game, where a start word is transformed into an end word one letter at a time. Built for the IF2211 Algorithm Strategies course, it compares three search algorithms on the same puzzle.",
    coreFeatures: [
      "Uniform Cost Search (UCS)",
      "Greedy Best First Search",
      "A* search",
      "Desktop GUI built with Java Swing"
    ],
    contributions: [
      "Built the whole project solo: UCS, Greedy Best First Search and A*, with a GUI"
    ],
    techStack: ["Java"],
    duration: "May 2024",
    links: [
      { title: "GitHub", url: "https://github.com/evelynnn04/Tucil3_13522083" }
    ]
  },
  {
    id: "farming-card-game",
    name: "Farming Card Game",
    photos: [
      "/projects/farming-card-game/farm_1.webp",
      "/projects/farming-card-game/farm_2.webp",
      "/projects/farming-card-game/farm_3.webp"
    ],
    category: "Software Engineering",
    description: "A desktop farming card game in Java for the IF2210 Object-Oriented Programming course, by a team of five. Players manage a field of plants and animals with cards, trade in a shop, and can save and load games, with support for loading new save formats as plugins.",
    coreFeatures: [
      "Field (ladang) of plant and animal cards with a hand of cards",
      "Shop for buying and selling",
      "Save and load games, with plugins for other file formats",
      "Background music with volume control"
    ],
    contributions: [
      "Built the Swing interface, cards and shop",
      "Built the save, load and plugin pages"
    ],
    techStack: ["Java", "Swing", "Gradle"],
    duration: "May 2024",
    links: [
      { title: "GitHub", url: "https://github.com/WazeAzure/Tubes2_OOP_BZG" }
    ]
  },
  {
    id: "wikirace-solver",
    name: "WikiRace Solver",
    photos: [
      "/projects/wikirace-solver/wikirace-solver_1.webp",
      "/projects/wikirace-solver/wikirace-solver_2.webp"
    ],
    category: "Software Engineering",
    description: "A web app that solves the WikiRace game by finding a path of links between two Wikipedia articles. The search backend is written in Go and exposed to a web frontend. Built by a team of three for the IF2211 Algorithm Strategies course.",
    coreFeatures: [
      "Breadth-First Search (BFS) solver",
      "Iterative Deepening Search (IDS) solver",
      "Go backend with a web frontend"
    ],
    contributions: [
      "Built the web frontend with the result graph",
      "Connected it to the Go backend"
    ],
    techStack: ["Go", "JavaScript", "Node.js"],
    duration: "April 2024",
    links: [
      { title: "GitHub", url: "https://github.com/evelynnn04/Tubes2_Golang-Golang-Kepala" }
    ]
  },
  {
    id: "kelola-kerajaan",
    name: "Kelola Kerajaan",
    photos: [
      "/projects/kelola-kerajaan/kerajaan_1.webp",
      "/projects/kelola-kerajaan/kerajaan_2.webp",
      "/projects/kelola-kerajaan/kerajaan_3.webp"
    ],
    category: "Software Engineering",
    description: "A command-line kingdom management game in C++ for the IF2210 Object-Oriented Programming course, by a team of five. Players take the roles of mayor, farmer and rancher: they plant, raise animals, harvest, build, trade in a shop and pay taxes, using inheritance, polymorphism, generics, exceptions and the STL.",
    coreFeatures: [
      "Three player roles: mayor, farmer and rancher",
      "Planting, raising and feeding animals, and harvesting",
      "Buildings from recipes, tax collection and a shop for buying and selling",
      "Saving and loading the game state"
    ],
    contributions: [
      "Built the mayor role and the shop"
    ],
    techStack: ["C++"],
    duration: "March 2024 - April 2024",
    links: [
      { title: "GitHub", url: "https://github.com/TazakiN/AyamBakarKQ5" }
    ]
  },
  {
    id: "bezier-curve-generator",
    name: "Bezier Curve Generator",
    photos: [
      "/projects/bezier-curve-generator/bezier-curve-generator_1.webp",
      "/projects/bezier-curve-generator/bezier-curve-generator_2.webp"
    ],
    category: "Software Engineering",
    description: "A Bezier curve generator that draws smooth curves from control points using two algorithms, so their results and running time can be compared: brute force using the general Bezier formula, and divide and conquer using repeated midpoint subdivision of control points. Built with a partner for the IF2211 Algorithm Strategies course.",
    coreFeatures: [
      "Brute force algorithm using the general Bezier formula",
      "Divide and conquer algorithm using midpoint subdivision",
      "Comparison between the two approaches"
    ],
    contributions: [
      "Implemented the brute force algorithm",
      "Built the GUI"
    ],
    techStack: ["Python"],
    duration: "March 2024",
    links: [
      { title: "GitHub", url: "https://github.com/evelynnn04/Tucil2_13522054_13522083" }
    ]
  },
  {
    id: "diamonds-greedy-bot",
    name: "Diamonds Game Bot",
    photos: [
      "/projects/diamonds-greedy-bot/diamonds_1.webp",
      "/projects/diamonds-greedy-bot/diamonds_2.webp"
    ],
    category: "Software Engineering",
    description: "A greedy-algorithm bot for the Diamonds game, where the objective is to collect as many diamonds as possible within a time limit. Built by a team of three for the IF2211 Algorithm Strategies course, running against the course game engine in Docker.",
    coreFeatures: [
      "Bot strategy based on a greedy algorithm",
      "Runs on the provided Node.js game engine with a Dockerized database"
    ],
    contributions: [
      "Cleaned up the bot code and wrote the report"
    ],
    techStack: ["Python", "Docker", "Node.js"],
    duration: "February 2024 - March 2024",
    links: [
      { title: "GitHub", url: "https://github.com/evelynnn04/Tubes1_FirstToTheKeyFirstToTheEgg" }
    ]
  },
  {
    id: "breach-protocol-solver",
    name: "Cyberpunk 2077 Breach Protocol Solver",
    photos: [
      "/projects/breach-protocol-solver/breach-protocol-solver_1.webp"
    ],
    category: "Software Engineering",
    description: "A brute force solver for the Breach Protocol hacking minigame from Cyberpunk 2077. It finds the buffer with the largest total reward by moving alternately horizontally and vertically through the code matrix, starting from the top row. Input can come from a text file, the command line or manual entry in the GUI.",
    coreFeatures: [
      "Brute force search for the highest-weight buffer",
      "Input from a text file, the command line or GUI fields",
      "Desktop GUI built with Flet"
    ],
    contributions: [
      "Built the whole project solo: the brute force solver and the Flet GUI"
    ],
    techStack: ["Python"],
    duration: "February 2024",
    links: [
      { title: "GitHub", url: "https://github.com/evelynnn04/tucil1stima" }
    ]
  },
  {
    id: "global-conquest-prolog",
    name: "Global Conquest: Battle of Supremacy",
    photos: [
      "/projects/global-conquest-prolog/conquest_1.webp",
      "/projects/global-conquest-prolog/conquest_2.webp",
      "/projects/global-conquest-prolog/conquest_3.webp"
    ],
    category: "Software Engineering",
    description: "A turn-based territory conquest game written in Prolog for the IF2121 Computational Logic course, by a team of four. Players draft troops, move them between territories and attack neighbors until one player controls the map.",
    coreFeatures: [
      "World map of territories and players",
      "Drafting, moving and attacking with troops",
      "Reinforcements at the end of each turn and random risk cards",
      "Player and territory details, plus cheat commands"
    ],
    contributions: [
      "Wrote the game rules and facts",
      "Built drafting, moving and reinforcements"
    ],
    techStack: ["Prolog"],
    duration: "November 2023",
    links: [
      { title: "GitHub", url: "https://github.com/GAIB21/tugas-besar-if2121-logika-komputasional-2023-chapter-prolog" }
    ]
  },
  {
    id: "html-checker-pda",
    name: "HTML Checker with Pushdown Automata",
    photos: [
      "/projects/html-checker-pda/html-checker_1.webp"
    ],
    category: "Software Engineering",
    description: "Checks whether an HTML file is valid using a pushdown automaton, for the IF2124 Formal Language and Automata Theory course by a team of three. The HTML is broken into tags, attributes and values, which the automaton reads to decide whether the structure is valid.",
    coreFeatures: [
      "Pushdown automaton defined in a text file",
      "HTML parsing into tags, attributes and values",
      "Validity check of the whole HTML structure"
    ],
    contributions: [
      "Built the HTML parser for the automaton"
    ],
    techStack: ["Python"],
    duration: "November 2023",
    links: [
      { title: "GitHub", url: "https://github.com/FedrianzD/Tugas-Besar-TBFO" }
    ]
  },
  {
    id: "burbir",
    name: "BurBir",
    photos: [
      "/projects/burbir/burbir_1.webp",
      "/projects/burbir/burbir_2.webp",
      "/projects/burbir/burbir_3.webp"
    ],
    category: "Software Engineering",
    description: "BurBir (Burung Biru) is a command-line social media app in C, like a small Twitter, built for the IF2110 Algorithms and Data Structures course by a team of five. Users post, reply in threads, add friends, save drafts and browse hashtags, all on data structures the team wrote themselves.",
    coreFeatures: [
      "Users, posts, threads and replies",
      "Friends and friend requests",
      "Drafts, hashtags and a recommended feed",
      "Saving and loading data, built on hand-written lists, trees, graphs and priority queues"
    ],
    contributions: [
      "Wrote the project report"
    ],
    techStack: ["C"],
    duration: "October 2023 - November 2023",
    links: [
      { title: "GitHub", url: "https://github.com/ninoaddict/Tubes01-IF2110" }
    ]
  },
  {
    id: "reverse-image-search",
    name: "Reverse Image Search",
    photos: [
      "/projects/reverse-image-search/cbir_1.webp",
      "/projects/reverse-image-search/cbir_2.webp",
      "/projects/reverse-image-search/cbir_3.webp"
    ],
    category: "Software Engineering",
    description: "A reverse image search website built on vector algebra, for the IF2123 Linear Algebra and Geometry course by a team of three. Content-based image retrieval (CBIR) compares a query image with a dataset by color or by texture and ranks the most similar images, which can be exported to PDF.",
    coreFeatures: [
      "Content-based image retrieval by color",
      "Content-based image retrieval by texture",
      "Upload a query image and a dataset, with paginated results",
      "Export results to PDF"
    ],
    contributions: [
      "Built the website, uploads and paginated results",
      "Built the PDF export"
    ],
    techStack: ["Python", "Flask", "OpenCV", "NumPy", "HTML", "CSS", "JavaScript"],
    duration: "October 2023 - November 2023",
    links: [
      { title: "GitHub", url: "https://github.com/riyorax/Algeo02-22061" }
    ]
  },
  {
    id: "matrix-calculator",
    name: "Linear Algebra Calculator",
    photos: [
      "/projects/matrix-calculator/matrix_1.webp",
      "/projects/matrix-calculator/matrix_2.webp",
      "/projects/matrix-calculator/matrix_3.webp"
    ],
    category: "Software Engineering",
    description: "A Java command-line calculator for linear algebra, for the IF2123 Linear Algebra and Geometry course by a team of three. It solves systems of linear equations, computes determinants and inverses, and estimates values with polynomial interpolation, bicubic spline interpolation and multiple linear regression.",
    coreFeatures: [
      "Systems of linear equations by Gauss, Gauss-Jordan, inverse matrix and Cramer's rule",
      "Determinants by cofactor expansion and row reduction",
      "Matrix inverse",
      "Polynomial and bicubic spline interpolation, and multiple linear regression"
    ],
    contributions: [
      "Implemented Cramer's rule, determinants and regression",
      "Built the menu"
    ],
    techStack: ["Java"],
    duration: "September 2023 - October 2023",
    links: [
      { title: "GitHub", url: "https://github.com/AureliusJustin/Algeo01-22020" }
    ]
  }
];
