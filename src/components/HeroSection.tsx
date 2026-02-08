import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ChevronDown } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center section-padding relative overflow-hidden">
      {/* Grid background */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "linear-gradient(hsl(160 100% 50%) 1px, transparent 1px), linear-gradient(90deg, hsl(160 100% 50%) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="text-center relative z-10 max-w-3xl"
      >
        <p className="font-mono text-primary text-sm mb-4 tracking-widest uppercase">
          Hello, I'm
        </p>

        <h1 className="font-heading text-5xl md:text-7xl font-bold mb-4">
          <span className="gradient-text">Swayam Saini</span>
        </h1>

        <div className="font-mono text-muted-foreground text-lg md:text-xl mb-8 flex items-center justify-center gap-2">
          <span className="text-primary">$</span>
          <span>ML Engineer & CS Student</span>
          <span className="inline-block w-2.5 h-5 bg-primary animate-blink" />
        </div>

        <p className="text-secondary-foreground text-base md:text-lg max-w-xl mx-auto mb-10 leading-relaxed">
          B.Tech in Computer Science at NIT Delhi. Passionate about Machine Learning, 
          Deep Learning, and building intelligent systems that solve real-world problems.
        </p>

        <div className="flex items-center justify-center gap-4 mb-16">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg border border-border hover:border-primary hover:text-primary transition-all duration-300 card-hover"
          >
            <Github size={20} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg border border-border hover:border-primary hover:text-primary transition-all duration-300 card-hover"
          >
            <Linkedin size={20} />
          </a>
          <a
            href="https://mail.google.com/mail/?view=cm&to=swayamsaini9@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg border border-border hover:border-primary hover:text-primary transition-all duration-300 card-hover"
          >
            <Mail size={20} />
          </a>
        </div>

        <motion.a
          href="#about"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="text-muted-foreground hover:text-primary transition-colors"
        >
          <ChevronDown size={28} />
        </motion.a>
      </motion.div>
    </section>
  );
};

export default HeroSection;
