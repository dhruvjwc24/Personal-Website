import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import images from "../../constants/image";

const ease = [0.22, 1, 0.36, 1];

const lists = [
  { label: "Talk to me about", items: ["ML", "Books", "Startups", "Philosophy", "Politics"] },
  { label: "Recently reading", items: ["Khaled Hosseini", "Sandra Brown", "Sidney Sheldon", "Jeffery Archer", "Firoozeh Dumas"] },
  { label: "Currently listening", items: ["Avenoir", "Bryant Barnes", "Daniel Caesar", "Giveon", "Zayn"] },
];

const About = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const frameRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: frameRef, offset: ["start end", "end start"] });
  // Gentle parallax: the photo drifts inside its frame as the section scrolls past.
  const imageY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
      <motion.div
        viewport={{ once: true, margin: "-80px" }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease }}
        className="lg:col-span-7"
      >
        <p className="font-display text-[clamp(2.25rem,4.5vw,4rem)] leading-[1.05] tracking-[-0.015em]">
          My name is Dhruv, and I love to <span className="italic text-gilt">build.</span>
        </p>
        <div className="mt-10 max-w-2xl space-y-6 text-lg font-light leading-relaxed text-dim">
          <p>
            I study Computer Science at the University of Michigan, where I’m exploring the intersections of systems computing, data-driven modeling, and machine learning.
          </p>
          <p>
            I’m deeply interested in machine learning, financial markets, product design and ideation, and how technology shapes human decision-making. I love writing and reading, debating philosophy and politics, and learning from the way people think.
          </p>
          <p>
            Outside of academics, I enjoy practicing the guitar and singing, music production, playing tennis, running, and cooking.
          </p>
        </div>

        <div className="hairline mt-14 grid gap-10 border-t pt-10 sm:grid-cols-3">
          {lists.map((list) => (
            <div key={list.label}>
              <p className="eyebrow mb-4">{list.label}</p>
              <ul className="space-y-1.5 font-display text-xl">
                {list.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.figure
        viewport={{ once: true, margin: "-80px" }}
        initial={{ opacity: 0, clipPath: "inset(12% 12% 12% 12% round 28px)" }}
        whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0% round 28px)" }}
        transition={{ duration: 1.6, ease }}
        className="lg:col-span-5"
      >
        <div ref={frameRef} className="hairline relative aspect-[4/5] overflow-hidden rounded-[28px] border">
          {!isLoaded && <div className="absolute inset-0 animate-pulse bg-current opacity-5" />}
          <motion.img
            src={images.profile}
            alt="Dhruv Chandna"
            onLoad={() => setIsLoaded(true)}
            style={{ y: imageY, objectPosition: "center 40%" }}
            className={`absolute inset-x-0 -top-[8%] h-[116%] w-full object-cover ${isLoaded ? "" : "opacity-0"}`}
          />
        </div>
        <figcaption className="mt-4 flex justify-between">
          <span className="eyebrow">Ann Arbor, MI</span>
          <span className="eyebrow">CS · Michigan ’28</span>
        </figcaption>
      </motion.figure>
    </div>
  );
};

export default About;
