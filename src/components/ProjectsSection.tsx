import { motion } from "framer-motion";
import { ExternalLink, Github, Eye, Brain, Route, Banana } from "lucide-react";

const projects = [
  {
    title: "Driver Alertness System",
    period: "Dec 2025 – Feb 2026",
    tech: ["Python", "OpenCV", "dlib", "NumPy"],
    icon: Eye,
    github: "https://github.com/sainiswayam-9/Driver-Alertness-System",
    live: null,
    highlights: [
      "Developed a real-time driver alertness monitoring system using OpenCV and dlib 68-point facial landmarks to compute Eye Aspect Ratio (EAR) and Mouth Aspect Ratio (MAR) for blink and yawn analysis.",
      "Implemented temporal EAR thresholding (EAR < 0.20, sustained closure > 1.5s) to detect prolonged eye closure and trigger audio alerts while minimizing transient false positives.",
      "Integrated webcam capture and audio alerts, achieving ~10–15 FPS real-time performance via an OpenCV video pipeline, laying the foundation for future MediaPipe Face Mesh and CNN enhancements.",
    ],
  },
  {
    title: "Automated AI Interviewer",
    period: "Aug 2025 – Dec 2025",
    tech: ["Next.js", "CSS", "spaCy", "Gemini API", "PostgreSQL"],
    icon: Brain,
    github: "https://github.com/sainiswayam-9/Automated-AI-Interviewer",
    live: "https://github.com/sainiswayam-9/Automated-AI-Interviewer",
    highlights: [
      "Engineered a full-stack AI mock interview platform integrating Gemini API for dynamic question generation and evaluation using semantic similarity, improving feedback accuracy and reducing manual effort by ~70%.",
      "Implemented NLP pipelines using spaCy for linguistic analysis and stored session data in PostgreSQL via Drizzle ORM, enabling structured performance tracking and real-time feedback with response latency under 1.5 seconds.",
    ],
  },
  {
    title: "Banana Freshness Predictor",
    period: "Jan 2025 – May 2025",
    tech: ["Flask", "PyTorch", "Python", "GoogLeNet", "scikit-learn", "AWS"],
    icon: Banana,
    github: "https://github.com/sainiswayam-9/Banana_Freshness",
    live: "https://bananafreshness.duckdns.org",
    highlights: [
      "Built a vision-based freshness scoring system to automate banana quality assessment, enabling scalable inspection workflows in retail and agricultural supply chains.",
      "Leveraged a modified GoogLeNet architecture on ~6k labeled images and improved robustness using augmentation, color normalization, and texture-based feature extraction.",
      "Achieved R² = 0.88 and MAE = 6.7, reducing baseline MAE by 44%; containerized and deployed the real-time inference service on AWS EC2 using Docker with HTTPS-enabled custom domain hosting.",
    ],
  },
  {
    title: "Smart Evacuation Route",
    period: "Aug 2024 – Dec 2024",
    tech: ["Python", "Streamlit", "Folium", "OSMnx", "NetworkX"],
    icon: Route,
    github: "https://github.com/sainiswayam-9/Smart-Evacuation_Route",
    live: "https://smart-evacuation-route.onrender.com/",
    highlights: [
      "Designed an intelligent evacuation planning system to compute safe routes during emergencies by dynamically avoiding hazardous zones in urban road networks.",
      "Implemented a custom A* algorithm on OSMnx road graphs (~100k edges) for adaptive, heuristic-optimized pathfinding.",
      "Reduced path computation time by ~35% compared to Dijkstra and built an interactive Streamlit + Folium dashboard for real-time route visualization with distance and travel-time metrics.",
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
              className="group p-6 rounded-xl border border-border bg-card card-hover flex flex-col"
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

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-1 rounded text-[11px] font-mono bg-muted text-muted-foreground border border-border"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3 mt-auto pt-2 border-t border-border">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Github size={14} />
                    GitHub
                  </a>
                )}
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-primary transition-colors"
                  >
                    <ExternalLink size={14} />
                    Live
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;

const projects = [
  {
    title: "Driver Alertness System",
    period: "Jan 2026",
    tech: ["Python", "OpenCV", "dlib", "TensorFlow", "MobileNetV2"],
    icon: Eye,
    highlights: [
      "Developed a real-time driver fatigue detection system using vision-based monitoring to reduce accident risk.",
      "Fine-tuned MobileNetV2 on ~20k labeled frames with dlib 68-point facial landmarks for EAR/MAR metrics, combining heuristics with CNN confidence.",
      "Achieved 95% accuracy (AUC 0.96), reduced false positives by 28%, ~120 ms/frame latency with temporal smoothing for sustained eye detection (>1.5 sec).",
    ],
  },
  {
    title: "Banana Freshness Predictor",
    period: "Nov 2025",
    tech: ["PyTorch", "Flask", "Python", "GoogLeNet", "scikit-learn"],
    icon: Banana,
    highlights: [
      "Built a vision-based model to quantify banana freshness, enabling automated quality inspection in retail & agriculture.",
      "Trained modified GoogLeNet on ~6k labeled images with color normalization, augmentation, and texture descriptors.",
      "Achieved R² = 0.88, MAE = 6.7 (44% over baseline), reduced validation MAE by 11%; Flask API with ~150 ms inference latency.",
    ],
  },
  {
    title: "Automated AI Interviewer",
    period: "Jan 2025 – May 2025",
    tech: ["Next.js", "Tailwind", "Gemini API", "PostgreSQL", "spaCy", "Drizzle ORM"],
    icon: Brain,
    highlights: [
      "Built an AI-powered mock interview platform to automate candidate evaluation with structured performance feedback.",
      "Integrated Gemini API for dynamic question generation & SentenceTransformers (384-d) with cosine similarity for semantic scoring.",
      "Reduced manual evaluation effort by ~70%, real-time feedback with <1.5s response latency via PostgreSQL tracking.",
    ],
  },
  {
    title: "Smart Evacuation Route",
    period: "May 2025",
    tech: ["Python", "Streamlit", "OSMnx", "NetworkX", "Folium"],
    icon: Route,
    highlights: [
      "Developed an intelligent evacuation system to compute safe routes by dynamically avoiding hazardous zones in urban networks.",
      "Modeled city road graphs (~100k edges) with custom A* algorithm using admissible geo-distance heuristic and hazard-weighting.",
      "Reduced path computation by ~35% vs Dijkstra; interactive Streamlit + Folium dashboard with real-time route visualization.",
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
