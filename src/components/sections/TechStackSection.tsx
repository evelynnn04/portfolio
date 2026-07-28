import { motion } from "framer-motion";

const TechIcon = () => (
  <svg
    viewBox="-11.5 -10.23174 23 20.46348"
    className="w-10 h-10 md:w-12 md:h-12 text-accent-primary drop-shadow-[0_0_8px_rgba(0,210,255,0.6)]"
  >
    <circle cx="0" cy="0" r="2.05" fill="currentColor"/>
    <g stroke="currentColor" strokeWidth="1" fill="none">
      <ellipse rx="11" ry="4.2"/>
      <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
      <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
    </g>
  </svg>
);

export function TechStackSection() {
  const icons = Array.from({ length: 18 });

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
        <div className="grid grid-cols-6 md:grid-cols-9 gap-6 md:gap-10 justify-items-center w-full">
          {icons.map((_, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              whileHover={{ scale: 1.25, rotate: 180 }}
              className="cursor-pointer group"
            >
              <TechIcon />
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
