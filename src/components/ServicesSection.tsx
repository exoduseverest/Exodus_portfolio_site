import { motion } from "framer-motion";
import { Code2, BarChart3, Settings2 } from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Web Development",
    description:
      "Specializing in React, Node.js, and scalable web applications with clean, maintainable code.",
  },
  {
    icon: BarChart3,
    title: "Data Analytics",
    description:
      "Expert in SQL, Python, and Power BI to drive business intelligence and data-driven decision making.",
  },
  {
    icon: Settings2,
    title: "IT Consulting",
    description:
      "Streamlining digital workflows, tech integration, and infrastructure optimization for growing teams.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-24 relative">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="text-sm font-mono text-primary tracking-widest uppercase mb-2">
            What I Do
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold">Services</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group p-8 rounded-xl bg-card border border-border card-glow"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <s.icon className="text-primary" size={24} />
              </div>
              <h3 className="text-xl font-semibold mb-3">{s.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {s.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
