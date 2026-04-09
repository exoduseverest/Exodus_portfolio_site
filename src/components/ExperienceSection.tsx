import { motion } from "framer-motion";

const timeline = [
  {
    year: "2026",
    role: "Full-Stack Developer",
    company: "Gigo Analytics Ltd.",
    desc: "Leading development of enterprise SaaS products, managing a team of 5 engineers.",
  },
  {
    year: "2024",
    role: "Data Analyst & Instructor",
    company: "Cudose Creative Agency Ltd",
    desc: "Built analytics dashboards and automated reporting for clients.",
  },
  // {
  //   year: "2020",
  //   role: "Junior Web Developer",
  //   company: "CreativeStack Agency",
  //   desc: "Developed responsive web applications for e-commerce and fintech startups.",
  // },
  {
    year: "202022",
    role: "Computer Science Instructor",
    company: "Global Credence Academy",
    desc: "Prepared and delivered engaging lessons on programming fundamentals to high school students.",
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="bg-card/50 py-24">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <p className="mb-2 font-mono text-primary text-sm uppercase tracking-widest">
            Career Path
          </p>
          <h2 className="font-bold text-3xl sm:text-4xl">Experience</h2>
        </motion.div>

        <div className="relative">
          {/* Vertical line */}
          <div className="top-0 bottom-0 left-4 md:left-1/2 absolute bg-border w-px md:-translate-x-px" />

          <div className="space-y-12">
            {timeline.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative flex flex-col md:flex-row md:items-center gap-6 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Dot */}
                <div className="top-1 md:top-1/2 left-4 md:left-1/2 absolute bg-primary border-4 border-background rounded-full w-3 h-3 -translate-x-1.5 md:-translate-x-1.5 md:-translate-y-1.5" />

                {/* Year badge */}
                <div className={`md:w-1/2 ${i % 2 === 0 ? "md:text-right md:pr-12" : "md:text-left md:pl-12"} pl-10 md:pl-0`}>
                  <span className="inline-block bg-primary/10 px-3 py-1 rounded-full font-mono text-primary text-xs">
                    {item.year}
                  </span>
                </div>

                {/* Content */}
                <div className={`md:w-1/2 ${i % 2 === 0 ? "md:pl-12" : "md:pr-12"} pl-10 md:pl-0`}>
                  <h3 className="font-semibold text-lg">{item.role}</h3>
                  <p className="mb-2 font-medium text-accent text-sm">{item.company}</p>
                  <p className="text-muted-foreground text-sm">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
