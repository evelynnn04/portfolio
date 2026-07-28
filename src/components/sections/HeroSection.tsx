import { motion } from "framer-motion";

export function HeroSection() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between text-left gap-10 md:gap-12 pt-10 md:pt-20 w-full relative">
      <motion.div
        className="w-full md:w-2/5 flex justify-center md:justify-start relative"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
      >
        <div className="relative animate-float">
          <div className="absolute inset-0 bg-accent-primary/20 blur-2xl rounded-[3rem]" />
          <img
            src="/photo/photo-1.png"
            alt="Eve"
            className="w-56 h-56 md:w-72 md:h-72 object-cover rounded-3xl md:rounded-[3rem] shadow-2xl shadow-accent-primary/20 relative z-10 border border-white/10"
          />
        </div>
      </motion.div>

      <div className="flex flex-col space-y-6 w-full md:w-3/5">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-full"
        >
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
            Hello!
            <br />
            <span className="text-gradient-neon">This is Eve</span>
          </h1>
        </motion.div>
        <motion.p
          className="max-w-md text-text-secondary text-sm md:text-base leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          Final-year Informatics Engineering student at Bandung Institute of Technology with a strong interest in artificial intelligence and data-driven technologies.
        </motion.p>
      </div>
    </section>
  );
}
