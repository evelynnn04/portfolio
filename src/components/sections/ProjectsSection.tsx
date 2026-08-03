import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { projects } from "../../data/projects";

export function ProjectsSection() {
  return (
    <section className="flex flex-col items-center space-y-16 relative z-10 w-full">
      <motion.h2 
        className="text-2xl md:text-3xl font-bold tracking-wide"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        Projects
      </motion.h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 w-full">
        {projects.map((project, index) => (
          <Link key={project.id} to={`/project/${project.id}`} className="block group">
            <motion.div
              className="glass-card rounded-3xl overflow-hidden flex flex-col h-full transition-all duration-300 group-hover:-translate-y-2 group-hover:shadow-[0_0_30px_rgba(0,210,255,0.15)]"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="h-48 bg-bg-surface/50 overflow-hidden relative">
                {/* Fallback pattern if image is not ready yet, but we have dummy image paths */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent-primary/10 to-accent-secondary/10" />
                <div className="absolute inset-0 flex items-center justify-center text-text-secondary opacity-50 group-hover:opacity-100 transition-opacity">
                  <span className="font-semibold tracking-widest uppercase text-sm">View Project</span>
                </div>
              </div>
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-2 group-hover:text-gradient-neon transition-all">{project.name}</h3>
                <p className="text-text-secondary text-sm mb-6 line-clamp-2">{project.description}</p>
                <div className="mt-auto flex flex-wrap gap-2">
                  {project.techStack.slice(0, 3).map(tech => (
                    <span key={tech} className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-accent-primary">
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 3 && (
                    <span className="text-xs px-3 py-1 rounded-full bg-white/5 border border-white/10 text-text-secondary">
                      +{project.techStack.length - 3}
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          </Link>
        ))}
      </div>
    </section>
  );
}
