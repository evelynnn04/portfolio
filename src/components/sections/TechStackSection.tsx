import { motion } from "framer-motion";
import { projects } from "../../data/projects";
import { getTechIcon } from "../../utils/techIcons";

export function TechStackSection() {
  // Extract all unique tech stack items across all projects
  const uniqueTechStack = Array.from(
    new Set(projects.flatMap((project) => project.techStack))
  );

  return (
    <section className="flex flex-col items-center space-y-16 relative z-10">
      <motion.h2 
        className="text-2xl md:text-3xl font-bold tracking-wide"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        Tech Stack
      </motion.h2>
      
      <motion.div 
        className="glass-card rounded-[2.5rem] p-10 md:p-16 w-full max-w-4xl"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.7 }}
      >
        <div className="flex flex-wrap justify-center gap-8 md:gap-12 w-full">
          {uniqueTechStack.map((tech, index) => (
            <motion.div
              key={tech}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ scale: 1.1, y: -5 }}
              className="flex flex-col items-center gap-3 text-text-secondary hover:text-white transition-all cursor-pointer group"
              title={tech}
            >
              {getTechIcon(tech)}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
