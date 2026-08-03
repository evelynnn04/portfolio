export interface ProjectLink {
  title: string;
  url: string;
}

export interface Project {
  id: string;
  name: string;
  photos: string[];
  description: string;
  coreFeatures?: string[];
  techStack: string[];
  duration: string;
  links?: ProjectLink[];
}

export const projects: Project[] = [
  {
    id: "phonix",
    name: "PHONIX",
    photos: [
      "/projects/phonix/phonix_1.png",
      "/projects/phonix/phonix_2.png",
      "/projects/phonix/phonix_3.png",
      "/projects/phonix/phonix_4.png",
      "/projects/phonix/phonix_5.png",
      "/projects/phonix/phonix_6.png"
    ],
    description: "PHONIX is an AI-powered solution designed to address slow government response times by proactively extracting unstructured citizen complaints from social media platforms like X. It uses an integrated AI pipeline to automatically convert informal, emotional narratives and slang into structured, actionable reporting tickets. This project is a Retrieval-Augmented Generation (RAG) system that scrapes data, stores it in a vector database (ChromaDB), and provides an API and CLI for querying the information using an LLM via the Groq API.",
    coreFeatures: [
      "Retrieval-Augmented Generation (RAG) architecture for intelligent querying",
      "Automated web scraping and data ingestion pipeline",
      "Advanced NLP intent parsing and query sanitization",
      "Interactive dashboard for administrative control and user interaction",
      "Containerized microservices deployment via Kubernetes (K3s)"
    ],
    techStack: ["React", "TypeScript", "Node.js", "Express", "SQLite", "Python", "FastAPI", "ChromaDB", "Groq"],
    duration: "July 2026",
    links: [
      { title: "GitHub", url: "https://github.com/evelynnn04/PHONIX-BRIN-AIDeaNation" }
    ]
  },
  {
    id: "mlops-demand-forecasting",
    name: "E-Commerce Demand Forecasting MLOps",
    photos: [
      "/projects/mlops-demand-forecasting/mlops-demand-forecasting_1.png"
    ],
    description: "An end-to-end Machine Learning Operations (MLOps) pipeline for forecasting store-level demand using the Rossmann Store Sales dataset. This project transitions a machine learning model from a local training script into a production-ready, containerized microservice running on Kubernetes with feature stores, model registries, and monitoring.",
    coreFeatures: [
      "End-to-End MLOps pipeline running entirely on Kubernetes (K3s)",
      "Feature store integration using Feast and PostgreSQL",
      "Continuous model training and registry management with MLflow",
      "Zero-downtime blue-green model serving via FastAPI",
      "Comprehensive drift monitoring and data validation (Great Expectations, Evidently AI)"
    ],
    techStack: ["Scikit-learn", "Feast", "MLflow", "Python", "FastAPI", "Apache Kafka", "React", "Docker", "K3s", "GitHub Actions", "Great Expectations", "Evidently AI", "Grafana", "Prometheus"],
    duration: "April 2026 - May 2026",
    links: [
      { title: "GitHub", url: "https://github.com/AureliusJustin/AI-in-Production---Group-7" }
    ]
  }
];
