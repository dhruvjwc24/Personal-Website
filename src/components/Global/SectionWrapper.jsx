import React from "react";
import classnames from "classnames";
import { motion } from "framer-motion";

const ease = [0.22, 1, 0.36, 1];

// Editorial section shell: numbered eyebrow over a serif heading.
// `bleed` renders children outside the container so card rails can run edge to edge.
const SectionWrapper = ({ heading, number, bleed, id, className, ...props }) => {
  return (
    <section
      id={id}
      className={classnames(className, "relative scroll-mt-24 py-16 md:py-24 lg:py-28")}
    >
      <div className="container">
        <div className="hairline mb-12 border-t pt-8 md:mb-16">
          <motion.p
            viewport={{ once: true }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8, ease }}
            className="eyebrow mb-5"
          >
            {number && <span className="text-gilt">{number}</span>}
            {number && <span className="mx-3 opacity-40">/</span>}
            {id}
          </motion.p>
          <motion.h2
            viewport={{ once: true }}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease }}
            className="font-display text-[clamp(3rem,7vw,6rem)] leading-[0.95] tracking-[-0.02em]"
          >
            {heading}
          </motion.h2>
        </div>
        {!bleed && props.children}
      </div>
      {bleed && props.children}
    </section>
  );
};

export default SectionWrapper;
