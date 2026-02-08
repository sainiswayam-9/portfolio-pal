import { motion } from "framer-motion";
import { ExternalLink, Eye, Brain, Route, Banana } from "lucide-react";

const projects = [
  {
    title: "Driver Alertness System",
    period: "Dec 2025 – Jan 2026",
    tech: ["Python", "OpenCV", "dlib", "TensorFlow", "MobileNetV2"],
    icon: Eye,
    highlights: [
      "95% frame-level accuracy with AUC 0.96 for closed-eye detection",
      "Reduced false positives 28% by combining EAR heuristics with CNN",
      "~120 ms/frame CPU latency with real-time alert module",
    ],
  },
  {
    title: "Banana Freshness Predictor",
    period: "Aug 2025 – Dec 2025",
    tech: ["Python", "Flask", "PyTorch", "GoogLeNet"],
    icon: Banana,
    highlights: [
      "R² = 0.88 and MAE = 6.7, improving baseline by 44%",
      "Improved validation MAE by 11% using color normalization & augmentation",
      "Flask API with ~150 ms CPU inference latency",
    ],
  },
  {
    title: "Automated AI Interviewer",
    period: "Jan 2025 – May 2025",
    tech: ["Next.js", "Tailwind", "Gemini API", "PostgreSQL", "spaCy"],
    icon: Brain,
    highlights: [
      "Dynamic question generation with Gemini API",
      "SentenceTransformers (384-d) for semantic scoring via cosine similarity",
      "Reduced manual evaluation effort by ~70%",
    ],
  },
  {
    title: "Smart Evacuation Route",
    period: "Aug 2024 – Dec 2024",
    tech: ["Python", "Streamlit", "OSMnx", "NetworkX", "Folium"],
    icon: Route,
    highlights: [
      "Custom A* algorithm on ~100k-edge road networks",
      "Reduced path computation time ~35% vs Dijkstra",
      "Interactive map with hazard-weighting and real-time recalculation",
    ],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-primary text-sm mb-2">// projects</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-10">
            Featured <span className="gradient-text">Work</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group p-6 rounded-xl border border-border bg-card card-hover"
            >
              <div className="flex items-start justify-between mb-4">
                <project.icon className="text-primary" size={24} />
                <span className="font-mono text-xs text-muted-foreground">{project.period}</span>
              </div>

              <h3 className="font-heading font-semibold text-lg mb-3 group-hover:text-primary transition-colors">
                {project.title}
              </h3>

              <ul className="space-y-2 mb-5">
                {project.highlights.map((h, j) => (
                  <li key={j} className="text-muted-foreground text-sm flex gap-2">
                    <span className="text-primary mt-1 shrink-0">▹</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-1 rounded text-[11px] font-mono bg-muted text-muted-foreground border border-border"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
