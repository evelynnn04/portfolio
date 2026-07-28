import { motion } from "framer-motion";

export function ExperiencesSection() {
  return (
    <section className="flex flex-col items-center space-y-16 pb-24 relative z-10">
      <motion.h2 
        className="text-2xl md:text-3xl font-bold tracking-wide"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        Experiences
      </motion.h2>
      
      {/* Placeholder for future experience entries */}
      <motion.div
        className="glass-card w-full h-48 md:h-64 rounded-3xl flex items-center justify-center text-text-secondary transition-all duration-300 group cursor-pointer"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6, delay: 0.2 }}
        whileHover={{ scale: 1.02 }}
      >
        <div className="text-center">
          <p className="text-lg font-medium group-hover:text-text-primary transition-colors">
            Experience details coming soon...
          </p>
          <div className="mt-4 w-12 h-1 bg-accent-secondary/50 mx-auto rounded-full group-hover:bg-accent-primary transition-colors duration-300 blur-[1px]" />
        </div>
      </motion.div>
    </section>
  );
}
