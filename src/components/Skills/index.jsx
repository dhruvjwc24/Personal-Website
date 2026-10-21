import React from "react";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

const skillGroups = [
  {
    label: "Languages",
    items: ["Python", "Go", "C++", "TypeScript", "Java", "SQL", "JavaScript", "HTML/CSS"],
  },
  {
    label: "Frameworks & Libraries",
    items: ["Claude Code", "Codex", "PyTorch", "NumPy", "pandas", "Next.js", "React", "Playwright"],
  },
  {
    label: "Infrastructure & Tools",
    items: ["Git / GitHub / GitLab", "Supabase", "PostgreSQL", "REST APIs", "Linux / Unix", "zsh / bash", "Google Cloud"],
  },
  {
    label: "Concepts",
    items: ["Fault Tolerance", "Concurrency", "Context Engineering", "Machine Learning", "Object-Oriented Design"],
  },
];

const Skills = () => (
  <div>
    {skillGroups.map((group, i) => (
      <motion.div
        key={group.label}
        viewport={{ once: true, margin: "-60px" }}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease, delay: i * 0.06 }}
        className="hairline grid gap-4 border-b py-8 md:grid-cols-12 md:gap-8 md:py-10"
      >
        <div className="flex items-baseline gap-4 md:col-span-4">
          <span className="font-mono text-xs text-gilt">{String(i + 1).padStart(2, "0")}</span>
          <h3 className="eyebrow !text-[12px]">{group.label}</h3>
        </div>
        <ul className="flex flex-wrap items-baseline gap-x-3 gap-y-1 font-display text-[clamp(1.6rem,3vw,2.5rem)] leading-[1.25] md:col-span-8">
          {group.items.map((item, j) => (
            <li key={item} className="flex items-baseline gap-x-3">
              <span className="transition-colors duration-500 hover:text-gilt">{item}</span>
              {j < group.items.length - 1 && <span className="text-dim opacity-40">/</span>}
            </li>
          ))}
        </ul>
      </motion.div>
    ))}
  </div>
);

export default Skills;
