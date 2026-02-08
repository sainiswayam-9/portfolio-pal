import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="section-padding">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-primary text-sm mb-2">// contact</p>
          <h2 className="font-heading text-3xl md:text-4xl font-bold mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-muted-foreground mb-10 max-w-md mx-auto">
            I'm always open to discussing new projects, research collaborations, or opportunities.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <a
            href="https://mail.google.com/mail/?view=cm&to=swayamsaini9@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-6 py-3 rounded-lg border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 font-mono text-sm"
          >
            <Mail size={18} />
            Say Hello
          </a>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <Phone size={16} />
            <span className="font-mono">+91-7009570187</span>
          </div>
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <MapPin size={16} />
            <span>Delhi, India</span>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="mt-20 pt-8 border-t border-border text-center">
        <p className="font-mono text-xs text-muted-foreground">
          Designed & Built by Swayam Saini · © {new Date().getFullYear()}
        </p>
      </div>
    </section>
  );
};

export default ContactSection;
