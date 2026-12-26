import { motion } from "framer-motion";
import { ArrowDown, Github, Linkedin, Mail } from "lucide-react";

const socialLinks = [
  { label: "GitHub", href: "https://github.com/sainiswayam-9", icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
  { label: "Email", href: "https://mail.google.com/mail/?view=cm&to=swayamsaini9@gmail.com", icon: Mail },
];

const HeroSection = () => (
  <section id="top" className="hero flex min-h-[85svh] items-center border-b border-border px-6 pb-20 pt-32">
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="mx-auto w-full max-w-5xl"
    >
      <p className="mb-5 font-mono text-sm text-primary">Hello, I'm</p>
      <h1 className="mb-5 text-5xl font-bold tracking-tight sm:text-7xl lg:text-8xl">
        Swayam Saini
      </h1>
      <p className="mb-5 text-xl font-medium text-primary sm:text-2xl">ML Engineer &amp; CS Student</p>
      <p className="mb-9 max-w-xl text-base leading-relaxed text-secondary-foreground sm:text-lg">
        B.Tech in Computer Science at NIT Delhi. Passionate about Machine Learning,
        Deep Learning, and building intelligent systems that solve real-world problems.
      </p>
      <div className="flex flex-wrap items-center gap-3">
        <a
          href="#about"
          className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-colors hover:bg-accent"
        >
          About me
          <ArrowDown size={16} aria-hidden="true" />
        </a>
        {socialLinks.map(({ label, href, icon: Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="inline-flex size-11 items-center justify-center rounded-lg border border-border bg-card transition-colors hover:border-primary hover:text-primary"
          >
            <Icon size={18} aria-hidden="true" />
          </a>
        ))}
      </div>
    </motion.div>
  </section>
);

export default HeroSection;
