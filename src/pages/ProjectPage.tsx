import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Globe } from "lucide-react";
import { GithubOriginal } from 'devicons-react';
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/image-gallery.css";
import { projects } from "../data/projects";
import { getTechIcon } from "../utils/techIcons";

export function ProjectPage() {
  const { id } = useParams<{ id: string }>();
  const project = projects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-6">
        <h2 className="text-3xl font-bold">Project Not Found</h2>
        <Link to="/" className="text-accent-primary hover:text-white transition-all duration-300 flex items-center gap-2 group">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform duration-300" /> Back to Home
        </Link>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col space-y-12 relative z-10 w-full pb-20"
    >
      <Link to="/" className="text-text-secondary hover:text-accent-primary transition-colors duration-300 flex items-center gap-2 w-fit group">
        <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform duration-300" />
        <span>Back to Home</span>
      </Link>

      {/* Project Title and Period */}
      <div className="space-y-2">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-gradient-neon">{project.name}</h1>
        <p className="text-accent-secondary font-medium tracking-wide">{project.duration}</p>
      </div>

      {/* Gallery Slider at the Top */}
      <div className="w-full -mx-6 px-6 md:mx-0 md:px-0">
        <ImageGallery 
          items={project.photos.map(photo => ({ original: photo, thumbnail: photo }))} 
          showPlayButton={false}
          showBullets={true}
          autoPlay={true}
          slideInterval={5000}
        />
      </div>

      {/* Project Description */}
      <div className="space-y-6 w-full">
        <p className="text-text-secondary leading-relaxed text-lg md:text-xl text-justify">{project.description}</p>
      </div>

      {/* Core Functionality */}
      {project.coreFeatures && project.coreFeatures.length > 0 && (
        <div className="space-y-6 pt-4 w-full">
          <h2 className="text-2xl font-semibold text-white">Core Features</h2>
          <ul className="list-disc list-inside text-text-secondary leading-relaxed text-lg md:text-xl space-y-2">
            {project.coreFeatures.map((feature, idx) => (
              <li key={idx} className="marker:text-accent-primary">{feature}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Tech Stack Icons */}
      <div className="space-y-6 pt-4">
        <h2 className="text-2xl font-semibold text-white">Tech Stack</h2>
        <div className="flex flex-wrap gap-6 md:gap-8 items-center">
          {project.techStack.map(tech => (
            <div key={tech} className="flex flex-col items-center gap-3 text-text-secondary hover:text-white transition-all hover:-translate-y-1 group" title={tech}>
              {getTechIcon(tech)}
              <span className="text-sm font-medium tracking-wide">{tech}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Links */}
      {project.links && project.links.length > 0 && (
        <div className="space-y-6 pt-4">
          <h2 className="text-2xl font-semibold text-white">Links</h2>
          <div className="flex flex-wrap gap-4">
            {project.links.map(link => {
              const isGithub = link.title.toLowerCase().includes('github');
              
              return (
                <a
                  key={link.title}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative flex items-center justify-center text-text-secondary hover:text-white transition-all duration-300 hover:-translate-y-1 group"
                >
                  {isGithub ? (
                    <div className="group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(0,210,255,0.4)] transition-all duration-300">
                      <GithubOriginal size="36" className="drop-shadow-[0_0_8px_rgba(255,255,255,0.1)] bg-white rounded-full" />
                    </div>
                  ) : (
                    <Globe size={36} className="group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(0,210,255,0.4)] transition-all duration-300" />
                  )}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </motion.div>
  );
}
