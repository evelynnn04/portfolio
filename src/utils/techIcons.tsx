import { Database, Layout, Globe, Code2 } from "lucide-react";
import { asset } from "./asset";
import ReactOriginal from "devicons-react/icons/ReactOriginal";
import TypescriptOriginal from "devicons-react/icons/TypescriptOriginal";
import NodejsOriginal from "devicons-react/icons/NodejsOriginal";
import DockerOriginal from "devicons-react/icons/DockerOriginal";
import GitOriginal from "devicons-react/icons/GitOriginal";
import VuejsOriginal from "devicons-react/icons/VuejsOriginal";
import TailwindcssOriginal from "devicons-react/icons/TailwindcssOriginal";
import Css3Original from "devicons-react/icons/Css3Original";
import ExpressOriginal from "devicons-react/icons/ExpressOriginal";
import NextjsOriginal from "devicons-react/icons/NextjsOriginal";
import MongodbOriginal from "devicons-react/icons/MongodbOriginal";
import SqliteOriginal from "devicons-react/icons/SqliteOriginal";
import PythonOriginal from "devicons-react/icons/PythonOriginal";
import KubernetesOriginal from "devicons-react/icons/KubernetesOriginal";
import GithubOriginal from "devicons-react/icons/GithubOriginal";
import FastapiOriginal from "devicons-react/icons/FastapiOriginal";
import PrometheusOriginal from "devicons-react/icons/PrometheusOriginal";
import GrafanaOriginal from "devicons-react/icons/GrafanaOriginal";
import ApachekafkaOriginal from "devicons-react/icons/ApachekafkaOriginal";
import ScikitlearnOriginal from "devicons-react/icons/ScikitlearnOriginal";
import JavaOriginal from "devicons-react/icons/JavaOriginal";
import GoOriginal from "devicons-react/icons/GoOriginal";
import RubyOriginal from "devicons-react/icons/RubyOriginal";
import JavascriptOriginal from "devicons-react/icons/JavascriptOriginal";
import Html5Original from "devicons-react/icons/Html5Original";
import JupyterOriginal from "devicons-react/icons/JupyterOriginal";
import NumpyOriginal from "devicons-react/icons/NumpyOriginal";
import TensorflowOriginal from "devicons-react/icons/TensorflowOriginal";
import PandasOriginal from "devicons-react/icons/PandasOriginal";
import PostgresqlOriginal from "devicons-react/icons/PostgresqlOriginal";
import CplusplusOriginal from "devicons-react/icons/CplusplusOriginal";
import MatplotlibOriginal from "devicons-react/icons/MatplotlibOriginal";
import PhpOriginal from "devicons-react/icons/PhpOriginal";
import PytorchOriginal from "devicons-react/icons/PytorchOriginal";
import OpencvOriginal from "devicons-react/icons/OpencvOriginal";
import AzureOriginal from "devicons-react/icons/AzureOriginal";
import PrismaOriginal from "devicons-react/icons/PrismaOriginal";
import NginxOriginal from "devicons-react/icons/NginxOriginal";
import GooglecloudOriginal from "devicons-react/icons/GooglecloudOriginal";
import ThreejsOriginal from "devicons-react/icons/ThreejsOriginal";
import RailwayOriginal from "devicons-react/icons/RailwayOriginal";
import DuckdbOriginal from "devicons-react/icons/DuckdbOriginal";
import FlutterOriginal from "devicons-react/icons/FlutterOriginal";
import DartOriginal from "devicons-react/icons/DartOriginal";
import Neo4jOriginal from "devicons-react/icons/Neo4jOriginal";
import GithubactionsOriginal from "devicons-react/icons/GithubactionsOriginal";
import COriginal from "devicons-react/icons/COriginal";
import CsharpOriginal from "devicons-react/icons/CsharpOriginal";
import DotNetOriginal from "devicons-react/icons/DotNetOriginal";
import ChromeOriginal from "devicons-react/icons/ChromeOriginal";
import FlaskOriginal from "devicons-react/icons/FlaskOriginal";
import GradleOriginal from "devicons-react/icons/GradleOriginal";
import OpenglOriginal from "devicons-react/icons/OpenglOriginal";
import PrologOriginal from "devicons-react/icons/PrologOriginal";

/**
 * Logos saved in public/icons for tools devicons does not cover.
 * Checked first, in order, so specific names win over generic matches below
 * (e.g. "MediaPipe" and "RapidFuzz" would otherwise match "api").
 */
const LOCAL_ICONS: { match: string; src: string; alt: string; wide?: boolean }[] = [
  { match: "claude", src: "/icons/claude.svg", alt: "Claude" },
  { match: "cuda", src: "/icons/cuda.svg", alt: "NVIDIA CUDA" },
  { match: "openmp", src: "/icons/openmp.png", alt: "OpenMP", wide: true },
  { match: "sentence transformers", src: "/icons/sentence-transformers.png", alt: "Sentence Transformers", wide: true },
  { match: "hugging face", src: "/icons/huggingface.svg", alt: "Hugging Face" },
  { match: "gemini", src: "/icons/gemini.svg", alt: "Gemini" },
  { match: "maplibre", src: "/icons/maplibre.svg", alt: "MapLibre" },
  { match: "flet", src: "/icons/flet.svg", alt: "Flet" },
  { match: "postgis", src: "/icons/postgis.png", alt: "PostGIS" },
  { match: "xgboost", src: "/icons/xgboost.png", alt: "XGBoost", wide: true },
  { match: "scipy", src: "/icons/scipy.svg", alt: "SciPy" },
  { match: "seaborn", src: "/icons/seaborn.svg", alt: "Seaborn" },
  { match: "librosa", src: "/icons/librosa.svg", alt: "Librosa" },
  { match: "mediapipe", src: "/icons/mediapipe.svg", alt: "MediaPipe" },
  { match: "segment anything", src: "/icons/meta.svg", alt: "Meta" },
  { match: "rapidfuzz", src: "/icons/rapidfuzz.svg", alt: "RapidFuzz", wide: true },
  { match: "feast", src: "/icons/feast.png", alt: "Feast" },
  { match: "evidently", src: "/icons/evidently.png", alt: "Evidently AI" },
  { match: "chromadb", src: "/icons/chromadb.png", alt: "ChromaDB" },
  { match: "groq", src: "/icons/groq.ico", alt: "Groq" },
  { match: "mlflow", src: "/icons/mlflow.png", alt: "MLflow" },
  { match: "great expectations", src: "/icons/great-expectation.png", alt: "Great Expectations" },
];

/** Wordmark logos get more width than the square icon box so they stay legible. */
const WIDE_ICON_CLASS = "h-8 md:h-9 w-auto max-w-[4.25rem] object-contain drop-shadow-[0_0_8px_rgba(255,255,255,0.1)] group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(244,183,203,0.35)] transition-all duration-300";

const LOCAL_ICON_CLASS = "w-9 h-9 md:w-10 md:h-10 object-contain drop-shadow-[0_0_8px_rgba(255,255,255,0.1)] group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(244,183,203,0.35)] transition-all duration-300";

export const getTechIcon = (tech: string) => {
  const t = tech.toLowerCase();

  const iconClasses = "w-8 h-8 md:w-10 md:h-10 drop-shadow-[0_0_8px_rgba(255,255,255,0.1)] group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(244,183,203,0.35)] transition-all duration-300";
  const defaultClasses = "group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(244,183,203,0.35)] transition-all duration-300";

  const local = LOCAL_ICONS.find((icon) => t.includes(icon.match));
  if (local) return <img loading="lazy" decoding="async" src={asset(local.src)} alt={local.alt} className={local.wide ? WIDE_ICON_CLASS : LOCAL_ICON_CLASS} />;

  if (t === 'mpi') return <img loading="lazy" decoding="async" src={asset("/icons/open-mpi.png")} alt="Open MPI" className={LOCAL_ICON_CLASS} />;
  if (t === 'c') return <COriginal size="40" className={iconClasses} />;
  if (t === 'c#') return <CsharpOriginal size="40" className={iconClasses} />;
  if (t === '.net') return <DotNetOriginal size="40" className={iconClasses} />;
  if (t.includes('chrome')) return <ChromeOriginal size="40" className={iconClasses} />;
  if (t.includes('flask')) return <FlaskOriginal size="40" className={`${iconClasses} bg-white/90 p-1 rounded-md`} />;
  if (t.includes('gradle')) return <GradleOriginal size="40" className={iconClasses} />;
  if (t.includes('opengl')) return <OpenglOriginal size="40" className={iconClasses} />;
  if (t.includes('prolog')) return <PrologOriginal size="40" className={iconClasses} />;
  // Swing has no logo of its own; it is part of Java.
  if (t === 'swing') return <JavaOriginal size="40" className={iconClasses} />;
  if (t.includes('github actions')) return <GithubactionsOriginal size="40" className={iconClasses} />;
  if (t.includes('pytorch')) return <PytorchOriginal size="40" className={iconClasses} />;
  if (t.includes('opencv')) return <OpencvOriginal size="40" className={iconClasses} />;
  if (t.includes('azure')) return <AzureOriginal size="40" className={iconClasses} />;
  if (t.includes('prisma')) return <PrismaOriginal size="40" className={`${iconClasses} bg-white/90 p-1 rounded-md`} />;
  if (t.includes('neo4j')) return <Neo4jOriginal size="40" className={iconClasses} />;
  if (t.includes('flutter')) return <FlutterOriginal size="40" className={iconClasses} />;
  if (t === 'dart') return <DartOriginal size="40" className={iconClasses} />;
  if (t.includes('nginx')) return <NginxOriginal size="40" className={iconClasses} />;
  if (t.includes('google cloud')) return <GooglecloudOriginal size="40" className={iconClasses} />;
  if (t.includes('three')) return <ThreejsOriginal size="40" className={`${iconClasses} bg-white/90 p-1 rounded-md`} />;
  if (t.includes('railway')) return <RailwayOriginal size="40" className={iconClasses} />;
  if (t.includes('duckdb')) return <DuckdbOriginal size="40" className={iconClasses} />;
  if (t === 'php') return <PhpOriginal size="40" className={iconClasses} />;
  if (t.includes('react')) return <ReactOriginal size="40" className={iconClasses} />;
  if (t.includes('typescript')) return <TypescriptOriginal size="40" className={iconClasses} />;
  if (t.includes('node')) return <NodejsOriginal size="40" className={iconClasses} />;
  if (t.includes('docker')) return <DockerOriginal size="40" className={iconClasses} />;
  if (t.includes('git')) return <GitOriginal size="40" className={iconClasses} />;
  if (t.includes('kubernetes') || t.includes('k3s')) return <KubernetesOriginal size="40" className={iconClasses} />;
  // Pre-rendered: the devicons Tux is 216 KB of SVG paths, more than all other icons together.
  if (t.includes('linux')) return <img loading="lazy" decoding="async" src={asset("/icons/linux.png")} alt="Linux" className={`${iconClasses} object-contain`} />;
  if (t.includes('python')) return <PythonOriginal size="40" className={iconClasses} />;
  if (t.includes('sqlite')) return <SqliteOriginal size="40" className={iconClasses} />;
  if (t.includes('vue')) return <VuejsOriginal size="40" className={iconClasses} />;
  if (t.includes('tailwind')) return <TailwindcssOriginal size="40" className={iconClasses} />;
  if (t.includes('css')) return <Css3Original size="40" className={iconClasses} />;
  if (t.includes('express')) return <ExpressOriginal size="40" className={`${iconClasses} bg-white/90 p-1 rounded-md`} />;
  if (t.includes('next')) return <NextjsOriginal size="40" className={`${iconClasses} bg-white/90 p-1 rounded-full`} />;
  if (t.includes('mongo')) return <MongodbOriginal size="40" className={iconClasses} />;
  if (t.includes('fastapi')) return <FastapiOriginal size="40" className={iconClasses} />;
  if (t.includes('javascript')) return <JavascriptOriginal size="40" className={iconClasses} />;
  if (t.includes('java')) return <JavaOriginal size="40" className={iconClasses} />;
  if (t === 'go') return <GoOriginal size="40" className={iconClasses} />;
  if (t.includes('ruby')) return <RubyOriginal size="40" className={iconClasses} />;
  if (t.includes('html')) return <Html5Original size="40" className={iconClasses} />;
  if (t.includes('jupyter')) return <JupyterOriginal size="40" className={iconClasses} />;
  if (t.includes('numpy')) return <NumpyOriginal size="40" className={iconClasses} />;
  if (t.includes('tensorflow')) return <TensorflowOriginal size="40" className={iconClasses} />;
  if (t.includes('pandas')) return <PandasOriginal size="40" className={iconClasses} />;
  if (t.includes('postgres')) return <PostgresqlOriginal size="40" className={iconClasses} />;
  if (t === 'c++') return <CplusplusOriginal size="40" className={iconClasses} />;
  if (t.includes('matplotlib')) return <MatplotlibOriginal size="40" className={iconClasses} />;

  if (t.includes('shadcn') || t.includes('motion')) return <Layout size={36} className={defaultClasses} />;
  if (t.includes('sql') || t.includes('db')) return <Database size={36} className={defaultClasses} />;
  if (t.includes('api')) return <Globe size={36} className={defaultClasses} />;

  if (t.includes('prometheus')) return <PrometheusOriginal size="40" className={iconClasses} />;
  if (t.includes('grafana')) return <GrafanaOriginal size="40" className={iconClasses} />;
  if (t.includes('kafka')) return <ApachekafkaOriginal size="40" className={`${iconClasses} bg-white/90 p-1 rounded-md`} />;
  if (t.includes('scikit')) return <ScikitlearnOriginal size="40" className={iconClasses} />;
  if (t.includes('github')) return <GithubOriginal size="40" className={iconClasses} />;

  return <Code2 size={36} className={defaultClasses} />;
};
