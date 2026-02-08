import { motion } from "framer-motion";
import { Briefcase, Award } from "lucide-react";

const ExperienceSection = () => {
  return (
    <section id="experience" className="section-padding">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-primary text-sm mb-2">// experience & certs</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-10">
            Experience & <span className="gradient-text">Certifications</span>
          </h2>
        </motion.div>

        {/* Experience */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="p-6 rounded-xl border border-border bg-card mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <Briefcase className="text-primary" size={20} />
            <div>
              <h3 className="font-heading font-semibold text-lg">McKinsey Forward Program</h3>
              <p className="text-muted-foreground text-sm font-mono">McKinsey & Company · 2025</p>
            </div>
          </div>
          <ul className="space-y-2 ml-8">
            <li className="text-muted-foreground text-sm flex gap-2">
              <span className="text-primary shrink-0">▹</span>
              Selected for a global 10-week career development program focused on problem-solving, leadership and digital fluency.
            </li>
            <li className="text-muted-foreground text-sm flex gap-2">
              <span className="text-primary shrink-0">▹</span>
              Completed live simulations, collaborative case exercises, and hands-on sessions with McKinsey experts.
            </li>
          </ul>
        </motion.div>

        {/* Certifications */}
        <div className="grid md:grid-cols-3 gap-4">
          {[
            "Oracle OCI Data Science Professional",
            "Oracle OCI Generative AI Professional",
            "J.P. Morgan Quantitative Research",
          ].map((cert, i) => (
            <motion.div
              key={cert}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-4 rounded-xl border border-border bg-card card-hover flex items-start gap-3"
            >
              <Award className="text-primary shrink-0 mt-0.5" size={18} />
              <p className="text-sm text-secondary-foreground">{cert}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
