import { motion } from "framer-motion";
import { ExternalLink, Github, Eye, Brain, Route, Banana, Plane, ShieldCheck } from "lucide-react";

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
  {
    title: "Flight Price Predictor",
    period: "Aug 2024 – Dec 2024",
    tech: ["XGBoost", "Flask", "Pandas", "Scikit-Learn", "Seaborn", "HTML"],
    icon: Plane,
    github: "https://github.com/sainiswayam-9/Flight-Price-Predictor",
    live: null,
    highlights: [
      "Built a price prediction model to estimate flight fares under dynamic demand-supply conditions.",
      "Engineered features from ~10k records including travel date/time components, stop counts, and encoded route and airline variables; compared Linear Regression, Random Forest, and XGBoost using cross-validation.",
      "Achieved R² = 0.958 and RMSE = 4653 with XGBoost, reducing baseline error by 79.5%, and deployed the model as a Flask API for real-time price prediction.",
    ],
  },
  {
    title: "RBAC System (Auth + Data Services)",
    period: "Jan 2026 – May 2026",
    tech: ["FastAPI", "MongoDB", "JWT", "Python", "Docker", "Pandas"],
    icon: ShieldCheck,
    github: "https://github.com/anjulchauhan24/rbac_system",
    live: null,
    highlights: [
      "Built a role-based access control (RBAC) platform to securely manage authentication, authorization, and data operations across multi-user workflows using JWT-based access control.",
      "Designed decoupled Auth and Data services with FastAPI and MongoDB, implementing role-specific permissions, CSV/Excel ingestion pipelines, and approval-based change request workflows.",
      "Implemented secure token verification, role-aware API access, and dynamic category-based data management, supporting real-time search, download, and CRUD operations across structured datasets.",
    ],
  },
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
