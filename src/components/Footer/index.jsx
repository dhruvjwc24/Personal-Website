import React from "react";
import { motion } from "framer-motion";
import { socials } from "../NavBar";

const ease = [0.22, 1, 0.36, 1];
const email = "dhruvjwc@umich.edu";

const Footer = () => (
  <footer id="contact" className="relative overflow-hidden pb-10 pt-24 md:pt-40">
    <div className="aurora opacity-60" aria-hidden="true">
      <span />
      <span />
    </div>
    <div className="container relative">
      <div className="hairline border-t pt-8">
        <p className="eyebrow mb-10">
          <span className="text-gilt">06</span>
          <span className="mx-3 opacity-40">/</span>
          contact
        </p>
        <motion.h2
          viewport={{ once: true }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease }}
          className="font-display text-[clamp(3.5rem,11vw,10rem)] leading-[0.9] tracking-[-0.03em]"
        >
          Let’s build
          <br />
          <span className="italic text-gilt">something.</span>
        </motion.h2>

        <motion.a
          viewport={{ once: true }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1.2, ease, delay: 0.2 }}
          href={`mailto:${email}`}
          className="group mt-12 inline-flex items-center gap-4 font-display text-[clamp(1.5rem,3.5vw,2.75rem)]"
        >
          <span className="link-draw">{email}</span>
          <svg viewBox="0 0 24 24" className="h-7 w-7 transition-transform duration-700 ease-silk group-hover:-translate-y-1 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="1.2">
            <path d="M7 17 17 7M8 7h9v9" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </motion.a>
      </div>

      <div className="hairline mt-24 flex flex-col gap-6 border-t pt-8 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-x-8 gap-y-3">
          {socials.map((social) => (
            <a
              key={social.name}
              href={social.link}
              target="_blank"
              rel="noopener noreferrer"
              className="link-draw text-sm text-dim transition-colors duration-500 hover:text-current"
            >
              {social.name}
            </a>
          ))}
        </div>
        <p className="eyebrow">© {new Date().getFullYear()} Dhruv Chandna</p>
      </div>
    </div>
  </footer>
);

export default Footer;
