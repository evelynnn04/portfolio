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
    logo: "/projects/bara/logo.png",
    name: "Bara",
    photos: [
      "/projects/bara/bara_1.jpg",
      "/projects/bara/bara_2.png"
    ],
    category: "AI and Data",
    description: "Bara is a wildfire monitoring dashboard for Indonesia, built by a team for the NASA Space Apps Challenge 2026. It serves NASA FIRMS active fire data, harmonised across the MODIS and VIIRS satellite sensors, through a FastAPI and DuckDB backend, and presents it on an interactive map with historical analytics, a burning activity calendar, anomaly detection, likely fire causes and a fire outlook for every map cell.",
    coreFeatures: [
      "NASA FIRMS fire record for Indonesia, harmonised across the MODIS and VIIRS sensors",
      "Interactive map with area and polygon selection and a timeline to step through and animate fire activity",
      "Historical analytics, a burning activity calendar and detection of unusual months",
      "Largest fire events with their likely cause from environmental context",
      "Fire outlook per map cell for the coming days, months and years",
      "Email alerts on anomalies and hourly data updates as a Cloud Run job"
    ],
    contributions: [
      "Built the first version of the dashboard, then the map: fire cells drawn as squares clipped to the coastline, place names and the area outline",
      "Added the timeline bar that steps through and animates the map over time, and breadcrumb and month navigation in the calendar",
      "Built the raw detections CSV download, streaming periods longer than a year in bounded memory",
      "Added the landing page and moved the dashboard to its own route",
      "Containerised the API and dashboard and served them from one Google Cloud Run service"
    ],
    techStack: ["TypeScript", "MapLibre GL JS", "Three.js", "Python", "FastAPI", "DuckDB", "Docker", "Google Cloud"],
    duration: "November 2026",
    links: [
      { title: "GitHub", url: "https://github.com/evelynnn04/bara-nasa-spaceapps" }
    ]
  },
  {
    id: "phonix",
    logo: "/projects/phonix/logo.png",
    name: "PHONIX",
    photos: [
      "/projects/phonix/phonix_1.png",
      "/projects/phonix/phonix_2.png",
      "/projects/phonix/phonix_3.png",
      "/projects/phonix/phonix_4.png",
      "/projects/phonix/phonix_5.png",
      "/projects/phonix/phonix_6.png"
    ],
    category: "AI and Data",
    description: "PHONIX is an AI-powered solution designed to address slow government response times by proactively extracting unstructured citizen complaints from social media platforms like X. Built for BRIN AiDeaNation 2026, it uses an integrated AI pipeline to automatically convert informal, emotional narratives and slang into structured, actionable reporting tickets. This project is a Retrieval-Augmented Generation (RAG) system that scrapes data, stores it in a vector database (ChromaDB), and provides an API and CLI for querying the information using an LLM via the Groq API.",
    coreFeatures: [
      "Retrieval-Augmented Generation (RAG) architecture for intelligent querying",
      "Automated web scraping and data ingestion pipeline",
      "Advanced NLP intent parsing and query sanitization",
      "Real-time user chat interface and administrative dashboard with WebSocket-based communication",
      "Microservices backend on Kubernetes (K3s): a Node.js service for dashboard operations and FastAPI services powering the core AI pipeline"
    ],
    contributions: [
      "Developed a responsive frontend using React and TypeScript, featuring a real-time user chat interface and administrative dashboard with WebSocket-based communication",
      "Developed a microservices-based backend deployed on Kubernetes (K3s), integrating a Node.js service for dashboard operations with FastAPI services powering the core AI pipeline",
      "Built the AI pipeline's intent parser and LLM integration, starting with Qwen 2.5 on Ollama and later moving to OpenRouter"
    ],
    techStack: ["React", "TypeScript", "Node.js", "Express", "SQLite", "Python", "FastAPI", "ChromaDB", "Groq", "WebSocket", "K3s"],
    duration: "August 2026",
    links: [
      { title: "GitHub", url: "https://github.com/evelynnn04/PHONIX-BRIN-AIDeaNation" }
    ]
  },
  {
    id: "sippolusi",
    logo: "/projects/sippolusi/logo.png",
    name: "SIPPolusi",
    photos: [
      "/projects/sippolusi/sippolusi_1.jpg",
      "/projects/sippolusi/sippolusi_2.jpg",
      "/projects/sippolusi/sippolusi_3.jpg"
    ],
    category: "AI and Data",
    description: "SIPPolusi (Sistem Informasi Pemandu Perjalanan dalam Polusi) is an end-to-end, pollution-exposure-aware routing system for people walking and cycling in Jakarta, built by a team of five for the IF5200 Applied Research Project in the Master of Informatics at ITB. It estimates PM2.5 and NO₂ for every road segment with spatial downscaling models, then suggests routes that balance travel time against pollution exposure in a web map app with turn-by-turn navigation.",
    coreFeatures: [
      "Spatial downscaling of air pollution per road segment: IDW with an ST-GNN correction for PM2.5 and XGBoost with an IDW correction for NO₂",
      "Exposure-aware routing with fastest, balanced and cleanest options, using scalarized A* by default and a multi-objective reinforcement learning (MORL) route model as an alternative",
      "Web map with a pollution heatmap, turn-by-turn navigation, a bilingual interface and mobile layout",
      "Microservices: FastAPI Cache API, NGINX API gateway with rate limiting, data worker, MLflow model registry and PostgreSQL/PostGIS",
      "CI/CD, monitoring with Prometheus and Grafana, and deployment on Railway and Google Cloud"
    ],
    contributions: [
      "Built the web frontend in TypeScript and MapLibre GL JS: bilingual interface, three route options, pollution legend and heatmap, map-app-style navigation and the Jakarta boundary mask",
      "Developed the MORL training environment and trained the scalarized MORL route model",
      "Set up the NGINX API gateway with rate limiting, private networking between services, and the build and runtime configuration for the backend, data worker and gateway",
      "Built the CI/CD pipeline (build, test, regression and deploy gate), automatic deployment to Google Cloud, and monitoring with Prometheus, Alertmanager and Grafana",
      "Added model registry jobs that register models through MLflow, plus structured logging, correlation IDs and health checks",
      "Revised the research paper and built its slide deck"
    ],
    techStack: ["TypeScript", "MapLibre GL JS", "Python", "FastAPI", "PostgreSQL", "PostGIS", "PyTorch", "XGBoost", "MLflow", "NGINX", "Docker", "GitHub Actions", "Prometheus", "Grafana", "Google Cloud", "Railway"],
    duration: "September 2026 - December 2026",
    links: [
      { title: "GitHub", url: "https://github.com/ppthimmel/SIPPolusi" }
    ]
  },
  {
    id: "glancely",
    logo: "/projects/glancely/logo.png",
    name: "Glancely",
    photos: [
      "/projects/glancely/glancely_1.png",
      "/projects/glancely/glancely_2.png",
      "/projects/glancely/glancely_3.png",
      "/projects/glancely/glancely_4.png"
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
      "Built the extension solo, from hover detection and highlighting to the tooltip",
      "Integrated Chrome's on-device Translator and Language Detector, plus an optional Claude engine that translates words in their sentence",
      "Added English meanings, a settings page, site skipping and a hold-key mode",
      "Hardened hovering for iframes, dialogs, dark pages, scrolling and tabs left open across updates",
      "Wrote end-to-end tests and prepared the Chrome Web Store release material and design"
    ],
    techStack: ["TypeScript", "HTML", "CSS", "Chrome Extensions", "Claude API"],
    duration: "December 2026",
    links: [
      { title: "GitHub", url: "https://github.com/evelynnn04/glancely" }
    ]
  },
  {
    id: "synthetio",
    logo: "/projects/synthetio/logo.png",
    name: "Synthetio",
    photos: [],
    category: "AI and Data",
    description: "Synthetio is a biomedical question-answering chat app built on the Hetionet knowledge graph, for people who want simple, factual explanations of how symptoms, diseases, compounds and side effects connect. Users ask questions in English or Indonesian; the app recognises the intent and the medical entities in the question, turns them into a Neo4j graph query and answers in plain language. Built by a team of three.",
    coreFeatures: [
      "Chat interface for asking questions in natural language, in English or Indonesian",
      "More than 10 question types: diseases from symptoms, symptoms of a disease, side effects of a compound, compounds that treat a disease, gene targets, anatomy and pharmacologic classes",
      "Intent recognition and entity matching with sentence transformers and fuzzy matching",
      "Answers from the Hetionet biomedical knowledge graph, queried in Neo4j"
    ],
    contributions: [
      "Built the chat interface in Flet, including the app logo and theming",
      "Extended the query logic router that maps questions to knowledge graph queries",
      "Wrote the script that generates the entity dictionary used to match diseases, compounds, symptoms and genes",
      "Wrote the README with setup and database instructions"
    ],
    techStack: ["Python", "Flet", "Neo4j", "Sentence Transformers", "RapidFuzz", "Docker"],
    duration: "November 2025 - December 2025",
    links: [
      { title: "GitHub", url: "https://github.com/RunningPie/synthetio" }
    ]
  },
  {
    id: "claris",
    logo: "/projects/claris/logo.png",
    name: "CLARIS",
    photos: [
      "/projects/claris/claris_main.jpg",
      "/projects/claris/claris_camera.jpg",
      "/projects/claris/claris_sending.jpg",
      "/projects/claris/claris_sent.jpg"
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
      "Built the app screens in Flutter: emergency selection, emergency sent, profile, FAQ and the navigation bar",
      "Built the camera recording screen that records the sign language video",
      "Styled the app, produced the final Android build and wrote the README"
    ],
    techStack: ["Flutter", "Dart", "Python", "TensorFlow", "MediaPipe"],
    duration: "July 2025",
    links: [
      { title: "GitHub", url: "https://github.com/RunningPie/DATATHON-CLARIS" }
    ]
  },
  {
    id: "flip-fluid-simulation",
    name: "FLIP Fluid Simulation on GPU",
    photos: [
      "/projects/flip-fluid-simulation/flip_1.jpg",
      "/projects/flip-fluid-simulation/flip_2.jpg",
      "/projects/flip-fluid-simulation/flip_3.jpg"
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
      "Wrote the initial CPU FLIP simulation and its OpenGL interface",
      "Built the CUDA version of the simulation with CUDA–OpenGL interop",
      "Added the GPU-versus-CPU numerical validator and shared simulation configuration",
      "Optimised the CUDA kernels and recorded benchmark results"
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
      "/projects/mlops-demand-forecasting/mlops-demand-forecasting_1.png"
    ],
    category: "AI and Data",
    description: "An end-to-end Machine Learning Operations (MLOps) pipeline for forecasting store-level demand using the Rossmann Store Sales dataset. This project transitions a machine learning model from a local training script into a production-ready, containerized microservice running on Kubernetes with feature stores, model registries, and monitoring.",
    coreFeatures: [
      "End-to-End MLOps pipeline running entirely on Kubernetes (K3s)",
      "Feature store integration using Feast and PostgreSQL",
      "Continuous model training and registry management with MLflow",
      "Zero-downtime blue-green model serving via FastAPI",
      "Comprehensive drift monitoring and data validation (Great Expectations, Evidently AI)"
    ],
    contributions: [
      "Built data validation with Great Expectations: production and training-data suites integrated into model training and serving",
      "Set up the CI/CD pipeline, continuous testing and the continuous training cronjob",
      "Added load testing, noise sensitivity and adversarial attack tests for the demand API",
      "Implemented Kafka batch processing and drift monitoring with Evidently AI",
      "Added explainability, security and responsible AI features, plus scripts for fresh start, rollout and data reset"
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
      "/projects/javanese-asr/asr_1.png",
      "/projects/javanese-asr/asr_2.png",
      "/projects/javanese-asr/asr_3.png"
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
      "Built the dataset manager that loads the audio, parses speaker metadata from file names and supports filtering",
      "Wrote the README and the project requirements"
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
      "/projects/tourist-review-nlp/nlp_1.png",
      "/projects/tourist-review-nlp/nlp_2.png",
      "/projects/tourist-review-nlp/nlp_3.png"
    ],
    category: "AI and Data",
    description: "An NLP pipeline for Indonesian tourist attraction reviews, built by a team for a natural language processing course. It translates reviews into English, runs aspect-based sentiment analysis (ABSA) to find what visitors talk about and how they feel about it, and summarises them, all from one interactive command-line app that lets users compare several models for each step.",
    coreFeatures: [
      "Translation of Indonesian reviews into English, comparing Helsinki-NLP, NLLB, mBART and an LSTM model",
      "Aspect-based sentiment analysis in three steps: aspect extraction, aspect classification and sentiment per aspect",
      "ABSA models compared: fine-tuned BERT, DeBERTa-v3 and ELECTRA against a TF-IDF and logistic regression baseline",
      "Summarisation with TextRank and fine-tuned BART",
      "Interactive command-line app with animations that runs reviews through each step"
    ],
    contributions: [
      "Built the ABSA module: labelled aspects and categories with Gemini, prepared the dataset, and trained and evaluated the BERT, DeBERTa, ELECTRA and TF-IDF models",
      "Built the interactive command-line app that connects translation, ABSA and summarisation, with animations and an ABSA integration test",
      "Updated the notebook that generates reference translations"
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
      "/projects/dtw-speech-recognition/dtw_alignment_example.jpg",
      "/projects/dtw-speech-recognition/mahalanobis_threshold_analysis.jpg",
      "/projects/dtw-speech-recognition/euclidean_confusion_matrix_closed.jpg",
      "/projects/dtw-speech-recognition/euclidean_accuracy_comparison.jpg"
    ],
    category: "AI and Data",
    description: "A simple speech recognition system that recognises the Indonesian vowels a, i, u, e and o using Dynamic Time Warping (DTW). It extracts 39-dimensional MFCC features from audio and builds generalised segmented templates by aligning training samples, then classifies new recordings by comparing them against those templates. Built by a team.",
    coreFeatures: [
      "39-dimensional MFCC features: 13 coefficients plus their first and second derivatives",
      "Generalised segmented templates built by aligning training samples into k segments",
      "Three ways to score a match: Euclidean DTW distance, Mahalanobis distance and Gaussian likelihood",
      "Closed-set recognition and open-set recognition that rejects unknown sounds with a threshold",
      "Visualisations: confusion matrices, DTW alignment paths, MFCC spectrograms, distance distributions and threshold analysis"
    ],
    contributions: [
      "Added Mahalanobis distance scoring to the recogniser",
      "Built the visualisation suite and the main program that runs the evaluation and saves the charts",
      "Documented the visualisations in the README"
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
      "/projects/connect4-ai-bots/connect4_1.png",
      "/projects/connect4-ai-bots/connect4_2.png",
      "/projects/connect4-ai-bots/connect4_3.png"
    ],
    category: "AI and Data",
    description: "Implements and compares AI bots that play Connect 4, for the IF5150 Advanced Artificial Intelligence course. Alongside optimised Minimax and Expectimax bots, it adds a simulated annealing bot and a genetic algorithm bot, and runs a round-robin tournament to compare their win rates and speed.",
    coreFeatures: [
      "Optimised Minimax and Expectimax bots",
      "Local search bot with simulated annealing and an evolutionary bot with a genetic algorithm",
      "Additional evaluation function to strengthen the bots",
      "Round-robin tournament with multiprocessing and charts of win rates and speed"
    ],
    contributions: [
      "Built the genetic algorithm bot and connected it to the game"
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
      "/projects/cliva/cliva_1.png",
      "/projects/cliva/cliva_2.png",
      "/projects/cliva/cliva_3.png",
      "/projects/cliva/cliva_4.png",
      "/projects/cliva/cliva_5.png",
      "/projects/cliva/cliva_6.png"
    ],
    category: "Software Engineering",
    description: "CLIVA (Community-based Local Infrastructure Visualization and Analysis) is a GIS-based health planning web platform that helps regional health planners close gaps in access to healthcare in Indonesia. It maps areas with limited access, ranks districts by priority for new community health centres (Puskesmas), simulates the effect of building new ones, and includes an AI assistant for planning questions.",
    coreFeatures: [
      "Heatmap of areas with limited access to healthcare",
      "District priority scoring for new community health centres",
      "What-if simulator for the impact of a new health centre",
      "Data management for health centres and population",
      "AI chatbot for health planning, using Llama 3.1 through Groq"
    ],
    contributions: [
      "Built the frontend landing page and about page",
      "Built sign-in and sign-up, and the 401, 403, 404 and 500 error pages"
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
      "/projects/raft-kv-store/raft_1.png",
      "/projects/raft-kv-store/raft_2.png"
    ],
    category: "Software Engineering",
    description: "A fault-tolerant distributed key-value store built on the Raft consensus protocol, for the IF3130 Parallel and Distributed Systems course by a team of three. A cluster of nodes elects a leader, replicates every command to a majority before committing it, and keeps serving when nodes fail, with nodes that can join or leave while the cluster runs.",
    coreFeatures: [
      "Leader election with randomised timeouts and heartbeats",
      "Log replication: a command is committed once a majority of nodes has it",
      "Membership changes: add and remove nodes while the cluster runs",
      "In-memory key-value store with set, get, delete, append and string length commands",
      "Client redirection to the current leader, with every node running in Docker"
    ],
    contributions: [
      "Set up Docker and Docker Compose for the cluster and the client",
      "Wrote the core node, log, server and shared types",
      "Added membership changes (adding and deleting nodes) and returning the leader's address",
      "Built the interactive client terminal and its connection command, plus error handling",
      "Wrote the README"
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
      "Designed an ERD and relational database schema to manage academic assessment metrics",
      "Developed role-based dashboards for lecturers and QA teams to manage curriculum and course evaluations using React and TypeScript",
      "Developed a Golang backend with REST APIs to process curriculum and course evaluation data and support CSV export for data analysis"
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
      "/projects/ml-algorithms-from-scratch/ml-algorithms-from-scratch_1.png",
      "/projects/ml-algorithms-from-scratch/ml-algorithms-from-scratch_2.png",
      "/projects/ml-algorithms-from-scratch/ml-algorithms-from-scratch_3.png"
    ],
    category: "AI and Data",
    description: "Machine learning algorithms written from scratch for IF3170 Artificial Intelligence at ITB: K-Nearest Neighbours, Naive Bayes and the ID3 decision tree, run and compared through Jupyter notebooks.",
    coreFeatures: [
      "K-Nearest Neighbours classifier",
      "Naive Bayes classifier",
      "ID3 decision tree learning"
    ],
    contributions: [
      "Did the exploratory data analysis and preprocessing pipeline, including domain-knowledge handling of null values",
      "Implemented and fixed the KNN, Naive Bayes and ID3 classifiers",
      "Ran error analysis, produced the competition submission and wrote the report"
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
      "/projects/tubes2-ml-cnn-rnn-lstm/tubes2-ml-cnn-rnn-lstm_1.png",
      "/projects/tubes2-ml-cnn-rnn-lstm/tubes2-ml-cnn-rnn-lstm_2.png",
      "/projects/tubes2-ml-cnn-rnn-lstm/tubes2-ml-cnn-rnn-lstm_3.png",
      "/projects/tubes2-ml-cnn-rnn-lstm/tubes2-ml-cnn-rnn-lstm_4.png"
    ],
    category: "AI and Data",
    description: "A from-scratch implementation of Convolutional, Recurrent and Long Short-Term Memory neural networks for IF3270 Machine Learning at ITB, built as a group of three. Models are trained in Keras, then their weights are loaded into the hand-written forward-propagation implementation so predictions and F1-scores can be compared directly against Keras.",
    coreFeatures: [
      "CNN for image classification and RNN/LSTM for text classification",
      "Forward and backward propagation implemented without a deep learning framework",
      "Comparison of different numbers of layers, neurons and directions",
      "Weight extraction from Keras models to verify the from-scratch results"
    ],
    contributions: [
      "Implemented the LSTM part: forward propagation from scratch, verified against Keras models",
      "Trained and compared LSTM variants with different cell counts, layer counts and directions (unidirectional vs bidirectional)"
    ],
    techStack: ["Python", "TensorFlow", "NumPy", "Scikit-learn", "Pandas", "Matplotlib", "Jupyter"],
    duration: "May 2025",
    links: [
      { title: "GitHub", url: "https://github.com/evelynnn04/tubes2-ml" }
    ]
  },
  {
    id: "rock-segmentation",
    name: "Rock Segmentation",
    category: "AI and Data",
    description: "An image segmentation pipeline for mining field imagery, built through Inkubator IT, HMIF ITB for PT Kalimantan Prima Persada. It uses Meta's Segment Anything Model (SAM) together with OpenCV, and was refined with data analysts based on the project requirements.",
    coreFeatures: [
      "Image segmentation pipeline using Meta's Segment Anything Model (SAM) and OpenCV",
      "Built for mining field imagery",
      "Refined together with data analysts based on project requirements"
    ],
    contributions: [
      "Developed an image segmentation pipeline using Meta's Segment Anything Model (SAM) and OpenCV for mining field imagery",
      "Collaborated with data analysts to refine the solution based on project requirements"
    ],
    techStack: ["Segment Anything (SAM)", "OpenCV"],
    duration: "April 2025"
  },
  {
    id: "cnn-image-classification",
    name: "CNN Image Classification",
    photos: [],
    category: "AI and Data",
    description: "An image classification practicum for the IF3270 Machine Learning course, done in a pair. It walks through exploratory data analysis, splitting, preprocessing in a pipeline, and modelling with convolutional neural networks: an AlexNet built from scratch compared with a fine-tuned pretrained model.",
    coreFeatures: [
      "Exploratory data analysis of the image dataset",
      "Training and validation split and a preprocessing pipeline",
      "AlexNet architecture built from scratch",
      "Fine-tuned pretrained model for comparison, evaluated with confusion matrices"
    ],
    contributions: [
      "Completed the notebook with my partner, from data analysis and preprocessing to training and comparing both models"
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
      "/projects/ffnn-from-scratch/ffnn-from-scratch_1.png",
      "/projects/ffnn-from-scratch/ffnn-from-scratch_2.png",
      "/projects/ffnn-from-scratch/ffnn-from-scratch_3.png"
    ],
    category: "AI and Data",
    description: "A flexible Feedforward Neural Network (FFNN) implemented from scratch for IF3270 Machine Learning. It supports multiple activation functions, loss functions and weight initialisation methods, includes an autodiff-based variant alongside the basic one, and ships with notebooks for training, visualisation and analysis.",
    coreFeatures: [
      "Activations: Linear, ReLU, Sigmoid, tanh and Softmax",
      "Losses: MSE, Binary Cross-Entropy and Categorical Cross-Entropy",
      "Zero, uniform and normal weight initialisation",
      "Gradient-descent training with an automatic differentiation implementation",
      "Model visualisation and analysis tooling"
    ],
    contributions: [
      "Built the basic neural network and data loading",
      "Added ELU and Leaky ReLU activations, RMSNorm and regularisation",
      "Implemented model save and load, a training progress bar and the visualisation integration",
      "Fixed backpropagation and ran experiments on depth, width and learning rate"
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
      "/projects/parallel-pathfinder-network/pp_1.png",
      "/projects/parallel-pathfinder-network/pp_2.png",
      "/projects/parallel-pathfinder-network/pp_3.png"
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
      "Built the AVX2 SIMD version",
      "Built the CUDA version and optimised it",
      "Fixed the MPI version, added test cases and measured the speedups",
      "Wrote the README and documented the results"
    ],
    techStack: ["C++", "CUDA", "OpenMP", "MPI"],
    duration: "March 2025 - April 2025",
    links: [
      { title: "GitHub", url: "https://github.com/labsister21/tugas-kecil-sister-sisterzz" }
    ]
  },
  {
    id: "ocr-technical-reports",
    name: "Optical Character Recognition (OCR)",
    category: "AI and Data",
    description: "An end-to-end OCR pipeline that extracts structured information from formatted technical reports using Azure AI Document Intelligence, built through Inkubator IT, HMIF ITB for PT Kalimantan Prima Persada. The technical report templates were also redesigned into OCR-friendly formats.",
    coreFeatures: [
      "End-to-end OCR pipeline using Azure AI Document Intelligence",
      "Extracts structured information from formatted technical reports",
      "Technical report templates redesigned into OCR-friendly formats"
    ],
    contributions: [
      "Developed an end-to-end OCR pipeline using Azure AI Document Intelligence to extract structured information from formatted technical reports",
      "Redesigned technical report templates into OCR-friendly formats"
    ],
    techStack: ["Azure AI Document Intelligence"],
    duration: "March 2025"
  },
  {
    id: "postgreysiasql",
    name: "PostgreysiaSQL Mini DBMS",
    photos: [
      "/projects/postgreysiasql/postgreysiasql_1.png",
      "/projects/postgreysiasql/postgreysiasql_2.png"
    ],
    category: "Software Engineering",
    description: "A mini database management system built for the IF3140 Database System mega project. It can read and update existing tables, and implements the main DBMS components: a query optimizer, storage manager, failure recovery, concurrency control and query processor. A server and one or more clients can run side by side to execute multiple transactions simultaneously.",
    coreFeatures: [
      "Query optimizer for improving query execution",
      "Storage manager for reading and modifying tables",
      "Concurrency control for simultaneous transactions",
      "Failure recovery mechanism",
      "Client-server architecture with multiple clients"
    ],
    contributions: [
      "Built the failure recovery component: transaction logging to file and periodic checkpoints",
      "Wrote unit tests for the recovery process"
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
      "/projects/diagonal-magic-cube/gui.jpg"
    ],
    category: "AI and Data",
    description: "Solves the 5x5x5 diagonal magic cube with local search algorithms for the IF3170 Artificial Intelligence course at ITB, by a team of five. The objective counts how many rows, columns and diagonals miss the magic number, and each step swaps two cells. A desktop app replays every run step by step like a video, so the algorithms can be compared visually.",
    coreFeatures: [
      "Steepest ascent hill climbing, hill climbing with sideways moves, random restart and stochastic hill climbing",
      "Simulated annealing and a genetic algorithm",
      "Objective function plots for every run",
      "Video-player style app to replay the cube's state at each step"
    ],
    contributions: [
      "Implemented steepest ascent hill climbing, hill climbing with sideways moves and random restart hill climbing, with the neighbour generator and objective function, in the team's working repository",
      "Built the replay app in Flet: play and pause, playback speed, a step slider with values, and loading saved runs from JSON",
      "Wrote the README"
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
      "/projects/linkinpurry/lp_1.png",
      "/projects/linkinpurry/lp_2.png",
      "/projects/linkinpurry/lp_3.png",
      "/projects/linkinpurry/lp_4.png"
    ],
    category: "Software Engineering",
    description: "A web-based job search application built for the Web Development course. It covers job vacancy management and personalized job recommendations, with a PHP backend handling vacancies, recommendations and file attachments for job listings.",
    coreFeatures: [
      "Web interfaces in JavaScript, HTML and CSS for job vacancy management",
      "Personalized job recommendations",
      "PHP backend for job vacancies, recommendations and file attachments"
    ],
    contributions: [
      "Built the company-side pages: company home, create and edit job vacancy, vacancy detail and the applicants list",
      "Developed the PHP vacancy controller, repository and views, using database transactions for creating and updating vacancies",
      "Added file attachments and rich-text descriptions for job listings, plus company profile editing",
      "Implemented frontend and backend validation, including only letting a company edit its own vacancies",
      "Wrote the queries for personalized job recommendations on the home page"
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
      "/projects/fingerprint-identification/fingerprint_1.jpg"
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
      "Built image processing that turns fingerprint images into patterns for matching",
      "Built the database layer: SQL queries and a converter from the provided SQL dump to SQLite",
      "Added RSA encryption for personal data",
      "Showed the match percentage, results and execution time, and styled the app"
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
      "/projects/word-ladder-solver/word-ladder-solver_1.png"
    ],
    category: "Software Engineering",
    description: "A solver with a Java Swing GUI for the word ladder game, where a start word is transformed into an end word one letter at a time. Built for IF2211 Strategi Algoritma, it compares three search algorithms on the same puzzle.",
    coreFeatures: [
      "Uniform Cost Search (UCS)",
      "Greedy Best First Search",
      "A* search",
      "Desktop GUI built with Java Swing"
    ],
    contributions: [
      "Built the whole project solo: UCS, Greedy Best First Search and A* solvers, the Java Swing GUI and the tests"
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
      "/projects/farming-card-game/farm_1.png",
      "/projects/farming-card-game/farm_2.png",
      "/projects/farming-card-game/farm_3.png"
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
      "Built the Swing interface: main frame, page switching and the field layout",
      "Built the cards, the shop with buying, and the load, save and plugin pages",
      "Added background music with volume control and alerts, and styled the app",
      "Integrated the interface with the game logic"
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
      "/projects/wikirace-solver/wikirace-solver_1.jpg",
      "/projects/wikirace-solver/wikirace-solver_2.jpg"
    ],
    category: "Software Engineering",
    description: "A web app that solves the WikiRace game by finding a path of links between two Wikipedia articles. The search backend is written in Go and exposed to a web frontend. Built as a group of three for IF2211 Strategi Algoritma.",
    coreFeatures: [
      "Breadth-First Search (BFS) solver",
      "Iterative Deepening Search (IDS) solver",
      "Go backend with a web frontend"
    ],
    contributions: [
      "Built the web frontend in HTML and CSS, including the graph visualisation of the result path",
      "Added Wikipedia title autocomplete and input validation, such as requiring different start and target articles",
      "Connected the frontend to the Go backend and displayed the result and search runtime"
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
      "/projects/kelola-kerajaan/kerajaan_1.png",
      "/projects/kelola-kerajaan/kerajaan_2.png",
      "/projects/kelola-kerajaan/kerajaan_3.png"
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
      "Built the mayor role: collecting taxes, building from recipes and adding players with unique names",
      "Built the shop: buying and selling, with validation of quantities and input",
      "Added recipes to the game engine and fixed shop and building bugs"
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
      "/projects/bezier-curve-generator/bezier-curve-generator_1.png",
      "/projects/bezier-curve-generator/bezier-curve-generator_2.png"
    ],
    category: "Software Engineering",
    description: "A Bezier curve generator that draws smooth curves from control points using two algorithms, so their results and running time can be compared: brute force using the general Bezier formula, and divide and conquer using repeated midpoint subdivision of control points. Built for IF2211 Strategi Algoritma with a partner.",
    coreFeatures: [
      "Brute force algorithm using the general Bezier formula",
      "Divide and conquer algorithm using midpoint subdivision",
      "Comparison between the two approaches"
    ],
    contributions: [
      "Implemented the brute force Bezier algorithm and input handling",
      "Built and refined the GUI",
      "Wrote the project report"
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
      "/projects/diamonds-greedy-bot/diamonds_1.png",
      "/projects/diamonds-greedy-bot/diamonds_2.png"
    ],
    category: "Software Engineering",
    description: "A greedy-algorithm bot for the Diamonds game, where the objective is to collect as many diamonds as possible within a time limit. Built as a group of three for IF2211 Strategi Algoritma, running against the course game engine in Docker.",
    coreFeatures: [
      "Bot strategy based on a greedy algorithm",
      "Runs on the provided Node.js game engine with a Dockerised database"
    ],
    contributions: [
      "Cleaned up the bot code and wrote the project report"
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
      "/projects/breach-protocol-solver/breach-protocol-solver_1.png"
    ],
    category: "Software Engineering",
    description: "A brute force solver for the Breach Protocol hacking minigame from Cyberpunk 2077. It finds the buffer with the largest total reward by moving alternately horizontally and vertically through the code matrix, starting from the top row. Input can come from a txt file, the command line, or manual entry in the GUI.",
    coreFeatures: [
      "Brute force search for the highest-weight buffer",
      "Input from txt file, CLI or GUI fields",
      "Desktop GUI built with Flet"
    ],
    contributions: [
      "Built the whole project solo: the brute force solver, the three input modes and the Flet GUI"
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
      "/projects/global-conquest-prolog/conquest_1.png",
      "/projects/global-conquest-prolog/conquest_2.png",
      "/projects/global-conquest-prolog/conquest_3.png"
    ],
    category: "Software Engineering",
    description: "A turn-based territory conquest game written in Prolog for the IF2121 Computational Logic course, by a team of four. Players draft troops, move them between territories and attack neighbours until one player controls the map.",
    coreFeatures: [
      "World map of territories and players",
      "Drafting, moving and attacking with troops",
      "Reinforcements at the end of each turn and random risk cards",
      "Player and territory details, plus cheat commands"
    ],
    contributions: [
      "Wrote the rule and fact files for the game",
      "Built player and territory details, drafting, moving and reinforcements",
      "Wrote the README and the report"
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
      "/projects/html-checker-pda/html-checker_1.png"
    ],
    category: "Software Engineering",
    description: "Checks whether an HTML file is valid using a pushdown automaton, for the IF2124 Formal Language and Automata Theory course by a team of three. The HTML is broken into tags, attributes and values, which the automaton reads to decide whether the structure is valid.",
    coreFeatures: [
      "Pushdown automaton defined in a text file",
      "HTML parsing into tags, attributes and values",
      "Validity check of the whole HTML structure"
    ],
    contributions: [
      "Built the HTML parser that feeds the automaton, including lowercasing and tag counting",
      "Removed epsilon transitions and wrote the README"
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
      "/projects/burbir/burbir_1.png",
      "/projects/burbir/burbir_2.png",
      "/projects/burbir/burbir_3.png"
    ],
    category: "Software Engineering",
    description: "BurBir (Burung Biru) is a command-line social media app in C, like a small Twitter, built for the IF2110 Algorithms and Data Structures course by a team of five. Users post, reply in threads, add friends, save drafts and browse hashtags, all on data structures the team wrote themselves.",
    coreFeatures: [
      "Users, posts, threads and replies",
      "Friends and friend requests",
      "Drafts, hashtags and a recommended feed",
      "Saving and loading data, on hand-written lists, trees, graphs and priority queues"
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
      "/projects/reverse-image-search/cbir_1.jpg",
      "/projects/reverse-image-search/cbir_2.jpg",
      "/projects/reverse-image-search/cbir_3.jpg"
    ],
    category: "Software Engineering",
    description: "A reverse image search website built on vector algebra, for the IF2123 Linear Algebra and Geometry course by a team of three. Content-based image retrieval (CBIR) compares a query image with a dataset by colour or by texture and ranks the most similar images, which can be exported to PDF.",
    coreFeatures: [
      "Content-based image retrieval by colour",
      "Content-based image retrieval by texture",
      "Upload a query image and a dataset, with paginated results",
      "Export results to PDF"
    ],
    contributions: [
      "Built the website: home, about, concept and how-to pages",
      "Built image and dataset upload, the colour or texture toggle and paginated results",
      "Built the result page and PDF export"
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
      "/projects/matrix-calculator/matrix_1.png",
      "/projects/matrix-calculator/matrix_2.png",
      "/projects/matrix-calculator/matrix_3.png"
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
      "Implemented Cramer's rule, determinants and multiple linear regression, with their input and output",
      "Built the menu selector, added test cases and wrote the README"
    ],
    techStack: ["Java"],
    duration: "September 2023 - October 2023",
    links: [
      { title: "GitHub", url: "https://github.com/AureliusJustin/Algeo01-22020" }
    ]
  }
];
