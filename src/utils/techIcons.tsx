import { Database, Layout, Globe, Code2, Cpu } from "lucide-react";
import { ReactOriginal, TypescriptOriginal, NodejsOriginal, DockerOriginal, GitOriginal, VuejsOriginal, TailwindcssOriginal, Css3Original, ExpressOriginal, NextjsOriginal, MongodbOriginal, SqliteOriginal, LinuxOriginal, PythonOriginal, KubernetesOriginal, GithubOriginal, FastapiOriginal, PrometheusOriginal, GrafanaOriginal, ApachekafkaOriginal, ScikitlearnOriginal } from 'devicons-react';

export const getTechIcon = (tech: string) => {
  const t = tech.toLowerCase();
  
  const iconClasses = "w-8 h-8 md:w-10 md:h-10 drop-shadow-[0_0_8px_rgba(255,255,255,0.1)] group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(0,210,255,0.4)] transition-all duration-300";
  const defaultClasses = "group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(0,210,255,0.4)] transition-all duration-300";

  if (t.includes('react')) return <ReactOriginal size="40" className={iconClasses} />;
  if (t.includes('typescript')) return <TypescriptOriginal size="40" className={iconClasses} />;
  if (t.includes('node')) return <NodejsOriginal size="40" className={iconClasses} />;
  if (t.includes('docker')) return <DockerOriginal size="40" className={iconClasses} />;
  if (t.includes('git')) return <GitOriginal size="40" className={iconClasses} />;
  if (t.includes('kubernetes') || t.includes('k3s')) return <KubernetesOriginal size="40" className={iconClasses} />;
  if (t.includes('linux')) return <LinuxOriginal size="40" className={iconClasses} />;
  if (t.includes('python')) return <PythonOriginal size="40" className={iconClasses} />;
  if (t.includes('sqlite')) return <SqliteOriginal size="40" className={iconClasses} />;
  if (t.includes('vue')) return <VuejsOriginal size="40" className={iconClasses} />;
  if (t.includes('tailwind')) return <TailwindcssOriginal size="40" className={iconClasses} />;
  if (t.includes('css')) return <Css3Original size="40" className={iconClasses} />;
  if (t.includes('express')) return <ExpressOriginal size="40" className={`${iconClasses} bg-white/90 p-1 rounded-md`} />;
  if (t.includes('next')) return <NextjsOriginal size="40" className={`${iconClasses} bg-white/90 p-1 rounded-full`} />;
  if (t.includes('mongo')) return <MongodbOriginal size="40" className={iconClasses} />;
  if (t.includes('fastapi')) return <FastapiOriginal size="40" className={iconClasses} />;

  if (t.includes('chromadb')) return (
    <img 
      src="/icons/chromadb.png" 
      alt="ChromaDB" 
      className="w-9 h-9 md:w-10 md:h-10 object-contain drop-shadow-[0_0_8px_rgba(255,255,255,0.1)] group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(0,210,255,0.4)] transition-all duration-300" 
    />
  );

  if (t.includes('shadcn') || t.includes('motion')) return <Layout size={36} className={defaultClasses} />;
  if (t.includes('sql') || t.includes('db')) return <Database size={36} className={defaultClasses} />;
  if (t.includes('api')) return <Globe size={36} className={defaultClasses} />;
  
  if (t.includes('groq')) return (
    <img 
      src="/icons/groq.ico" 
      alt="Groq" 
      className="w-9 h-9 md:w-10 md:h-10 object-contain drop-shadow-[0_0_8px_rgba(255,255,255,0.1)] group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(0,210,255,0.4)] transition-all duration-300" 
    />
  );
  
  if (t.includes('prometheus')) return <PrometheusOriginal size="40" className={iconClasses} />;
  if (t.includes('grafana')) return <GrafanaOriginal size="40" className={iconClasses} />;
  if (t.includes('kafka')) return <ApachekafkaOriginal size="40" className={`${iconClasses} bg-white/90 p-1 rounded-md`} />;
  if (t.includes('scikit')) return <ScikitlearnOriginal size="40" className={iconClasses} />;
  if (t.includes('github')) return <GithubOriginal size="40" className={iconClasses} />;
  
  const customIconClass = "w-9 h-9 md:w-10 md:h-10 object-contain drop-shadow-[0_0_8px_rgba(255,255,255,0.1)] group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(0,210,255,0.4)] transition-all duration-300";
  
  if (t.includes('mlflow')) return <img src="/icons/mlflow.png" alt="MLflow" className={customIconClass} />;
  if (t.includes('feast')) return <img src="https://www.google.com/s2/favicons?domain=docs.feast.dev&sz=128" alt="Feast" className={customIconClass} />;
  if (t.includes('great expectations')) return <img src="/icons/great-expectation.png" alt="Great Expectations" className={customIconClass} />;
  if (t.includes('evidently')) return <img src="https://www.google.com/s2/favicons?domain=evidentlyai.com&sz=128" alt="Evidently AI" className={customIconClass} />;
  
  return <Code2 size={36} className={defaultClasses} />;
};
