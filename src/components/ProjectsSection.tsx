import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink } from "lucide-react";

const tags = ["All", "Data Visualization", "Fintech", "E-commerce", "SaaS"];

const projects = [
  {
    title: "Revenue Dashboard",
    tags: ["Data Visualization", "Fintech"],
    problem: "Scattered financial data across multiple spreadsheets with no real-time visibility.",
    solution: "Built an interactive Power BI dashboard consolidating 5 data sources with live KPI tracking.",
  },
  {
    title: "ShopStream Platform",
    tags: ["E-commerce", "SaaS"],
    problem: "Legacy e-commerce system couldn't handle scale or modern UX expectations.",
    solution: "Developed a React + Node.js storefront with real-time inventory and 40% faster load times.",
  },
  {
    title: "FinTrack Analytics",
    tags: ["Fintech", "Data Visualization"],
    problem: "Manual monthly reporting consuming 20+ analyst hours with error-prone outputs.",
    solution: "Automated pipeline with Python & SQL generating pixel-perfect reports in under 5 minutes.",
  },
  {
    title: "Customer Insights Engine",
    tags: ["Data Visualization", "SaaS"],
    problem: "No unified view of customer behavior across web and mobile channels.",
    solution: "Created a unified analytics platform with cohort analysis and predictive churn scoring.",
  },
  {
    title: "PayFlow Gateway",
    tags: ["Fintech", "E-commerce"],
    problem: "Payment processing failures causing 12% cart abandonment increase.",
    solution: "Integrated multi-provider payment orchestration reducing failures by 95%.",
  },
  {
    title: "Inventory Optimizer",
    tags: ["E-commerce", "Data Visualization"],
    problem: "Overstocking and stockouts costing $200K+ annually in lost revenue.",
    solution: "ML-powered demand forecasting system achieving 94% prediction accuracy.",
  },
];

export default function ProjectsSection() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.tags.includes(active));

  return (
    <section id="projects" className="py-24 bg-card/50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="text-sm font-mono text-primary tracking-widest uppercase mb-2">
            Portfolio
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold">Projects</h2>
        </motion.div>

        {/* Filter */}
        <div className="flex flex-wrap gap-2 mb-10">
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setActive(t)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                active === t
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((p) => (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="group relative rounded-xl border border-border bg-card overflow-hidden card-glow"
              >
                {/* Default */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-lg font-semibold">{p.title}</h3>
                    <ExternalLink
                      size={16}
                      className="text-muted-foreground group-hover:text-primary transition-colors mt-1"
                    />
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-card/95 backdrop-blur-sm p-6 flex flex-col justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="mb-4">
                    <p className="text-xs font-mono text-primary uppercase mb-1">Problem</p>
                    <p className="text-sm text-muted-foreground">{p.problem}</p>
                  </div>
                  <div>
                    <p className="text-xs font-mono text-accent uppercase mb-1">Solution</p>
                    <p className="text-sm text-foreground">{p.solution}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
