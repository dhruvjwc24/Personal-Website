import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

// Each word slides up from behind a mask, letter by letter.
const MaskedWord = ({ word, delay, className }) => (
  <span className={`inline-flex overflow-hidden pb-[0.08em] ${className ?? ""}`}>
    {word.split("").map((letter, i) => (
      <motion.span
        key={i}
        className="inline-block"
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.3, ease, delay: delay + i * 0.045 }}
      >
        {letter}
      </motion.span>
    ))}
  </span>
);

const FadeIn = ({ delay, className, children }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 1.2, ease, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

const HeroSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative flex min-h-[100svh] flex-col overflow-hidden">
      <div className="aurora" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      {/* Soft vignette so the aurora melts into the page */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(120% 80% at 50% 0%, transparent 40%, rgb(var(--paper)) 100%)" }}
      />

      <motion.div style={{ opacity: fade }} className="container relative flex flex-1 flex-col justify-end pb-10 pt-32 md:pb-14">
        <FadeIn delay={0.2} className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2">
          <span className="eyebrow flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-gilt" />
            Software Engineer
          </span>
          <span className="eyebrow">Ann Arbor, MI</span>
          <span className="eyebrow">CS · University of Michigan</span>
        </FadeIn>

        <motion.h1
          style={{ y: nameY }}
          className="font-display text-[clamp(4.5rem,21vw,16rem)] leading-[0.86] tracking-[-0.035em]"
        >
          <MaskedWord word="Dhruv" delay={0.35} />
          <br />
          <MaskedWord word="Chandna" delay={0.6} className="italic text-gilt" />
        </motion.h1>

        <div className="hairline mt-12 grid gap-8 border-t pt-8 md:mt-16 md:grid-cols-12 md:items-end">
          <FadeIn delay={1.1} className="md:col-span-6">
            <p className="max-w-xl text-lg font-light leading-relaxed text-dim md:text-xl">
              I build fault-tolerant distributed systems, agentic developer tooling, and applied machine learning.
            </p>
          </FadeIn>
          <FadeIn delay={1.25} className="md:col-span-3">
            <p className="eyebrow mb-2">Currently</p>
            <p className="text-[15px] leading-relaxed">
              Contributing to Aider
              <br />
              Building Furnishion
            </p>
          </FadeIn>
          <FadeIn delay={1.4} className="flex gap-3 md:col-span-3 md:justify-end">
            <a href="#experience" className="btn-pill btn-pill--solid">View work</a>
            <a href="#contact" className="btn-pill">Contact</a>
          </FadeIn>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
