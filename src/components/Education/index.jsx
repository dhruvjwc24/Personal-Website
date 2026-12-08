import React from "react";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

const michigan = {
  school: "University of Michigan",
  degree: "B.S.E. in Computer Science",
  college: "CSE",
  location: "Ann Arbor, MI",
  graduation: "May 2028",
  gpa: "3.8",
  coursework: [
    {
      label: "Computer Science",
      courses: [
        "EECS 498 - Applied Agentic Software Engineering",
        "EECS 491 - Introduction to Distributed Systems",
        "EECS 445 - Introduction to Machine Learning",
        "EECS 370 - Introduction to Computer Organization",
        "EECS 281 - Data Structures & Algorithms",
        "EECS 280 - Programming & Data Structures",
        "EECS 203 - Discrete Mathematics",
        "EECS 201 - Computer Science Pragmatics",
      ],
    },
    {
      label: "Mathematics",
      courses: [
        "MATH 215 - Multivariable & Vector Calculus",
        "MATH 214 - Applied Linear Algebra",
        "MATH 121 - Calculus II (AP credit)",
        "MATH 120 - Calculus I (AP credit)",
        "STATS 180 - AP Statistics",
      ],
    },
  ],
};

const highSchool = {
  school: "Thomas Jefferson High School for Science and Technology",
  location: "Alexandria, VA",
};

const extras = [
  {
    label: "Programs",
    items: ["Jane Street – Academy of Math & Programming"],
  },
  {
    label: "Activities & Societies",
    items: ["V1@Michigan Product Studio", "Michigan Recreation Tennis"],
  },
  {
    label: "Scholarships & Awards",
    items: ["2025 National Merit Scholarship Winner — 2,500 selected from over 1.3 million entrants nationally."],
  },
];

const Reveal = ({ delay = 0, className, children }) => (
  <motion.div
    viewport={{ once: true, margin: "-60px" }}
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1.1, ease, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

const Course = ({ course }) => {
  const [code, name] = course.replace("*", "").split(" - ");
  return (
    <li className="hairline flex items-baseline gap-5 border-b py-3 text-[15px]">
      <span className="w-20 flex-none font-mono text-[11px] tracking-wider text-dim">{code}</span>
      <span className="font-light">
        {name}
        {course.startsWith("*") && <sup className="ml-1 text-gilt">*</sup>}
      </span>
    </li>
  );
};

const EducationList = () => (
  <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
    <Reveal className="lg:col-span-5">
      <p className="eyebrow mb-6">{michigan.graduation}</p>
      <h3 className="font-display text-5xl leading-[1] tracking-[-0.01em] md:text-6xl">{michigan.school}</h3>
      <p className="mt-4 font-display text-2xl italic text-dim">{michigan.degree}</p>

      <dl className="mt-10 grid grid-cols-3 gap-6">
        {[
          ["GPA", michigan.gpa],
          ["Location", michigan.location],
          ["College", michigan.college],
        ].map(([k, v]) => (
          <div key={k}>
            <dt className="eyebrow mb-2">{k}</dt>
            <dd className="text-[15px]">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="hairline mt-12 border-t pt-8">
        <p className="eyebrow mb-3">Previously</p>
        <p className="font-display text-2xl leading-snug">{highSchool.school}</p>
        <p className="mt-1 text-sm text-dim">{highSchool.location}</p>
      </div>
    </Reveal>

    <div className="grid gap-12 sm:grid-cols-2 lg:col-span-7 lg:gap-10">
      {michigan.coursework.map((group, i) => (
        <Reveal key={group.label} delay={0.1 + i * 0.08}>
          <p className="eyebrow mb-4">{group.label}</p>
          <ul className="hairline border-t">
            {group.courses.map((course) => (
              <Course key={course} course={course} />
            ))}
          </ul>
        </Reveal>
      ))}

      {extras.map((group, i) => (
        <Reveal key={group.label} delay={0.2 + i * 0.08}>
          <p className="eyebrow mb-4">{group.label}</p>
          <ul className="space-y-3 text-[15px] font-light leading-relaxed">
            {group.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Reveal>
      ))}
    </div>
  </div>
);

export default EducationList;
