import { motion } from "framer-motion";

const passions = [
  "Machine Learning",
  "Natural Language\nProcessing",
  "Fullstack"
];

export function PassionsSection() {
  return (
    <section className="flex flex-col items-center space-y-16 relative z-10">
      <motion.h2 
        className="text-2xl md:text-3xl font-bold tracking-wide"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        What I Passionate About
      </motion.h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 w-full text-center">
        {passions.map((passion, index) => (
          <motion.div
            key={passion}
            className="glass-card rounded-2xl p-8 flex items-center justify-center min-h-[160px] text-lg font-medium text-text-primary transition-all duration-300 hover:-translate-y-2 whitespace-pre-line group cursor-pointer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <span className="group-hover:text-gradient-neon transition-all duration-300">
              {passion}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
