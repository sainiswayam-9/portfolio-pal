import { motion } from "framer-motion";
import { GraduationCap, MapPin, Trophy } from "lucide-react";

const AboutSection = () => {
  return (
    <section id="about" className="section-padding">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-primary text-sm mb-2">// about me</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-10">
            Who I <span className="gradient-text">Am</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: GraduationCap,
              title: "Education",
              desc: "B.Tech in CSE at National Institute of Technology, Delhi (2023–2027)",
            },
            {
              icon: MapPin,
              title: "Location",
              desc: "Chandigarh, India — Open to relocation for opportunities worldwide",
            },
            {
              icon: Trophy,
              title: "Achievements",
              desc: "Top 1% in JEE Mains & qualified JEE Advanced among 1M+ candidates",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="p-6 rounded-xl border border-border bg-card card-hover"
            >
              <item.icon className="text-primary mb-4" size={24} />
              <h3 className="font-heading font-semibold text-lg mb-2">{item.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
