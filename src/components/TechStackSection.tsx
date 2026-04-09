import { motion } from "framer-motion";

const techs = [
  "JavaScript", "TypeScript", "React", "Node.js", "Python",
  "SQL", "Power BI", "Excel", "Tailwind CSS", "PostgreSQL",
  "Git", "Docker", "REST APIs", "GraphQL",
];

export default function TechStackSection() {
  const doubled = [...techs, ...techs];

  return (
    <section id="stack" className="py-24 overflow-hidden">
      <div className="container mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="text-sm font-mono text-primary tracking-widest uppercase mb-2">
            Tools &amp; Technologies
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold">Tech Stack</h2>
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />

        <div className="flex animate-marquee w-max">
          {doubled.map((t, i) => (
            <div
              key={`${t}-${i}`}
              className="flex-shrink-0 mx-3 px-6 py-3 rounded-lg border border-border bg-card text-sm font-mono text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors"
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
