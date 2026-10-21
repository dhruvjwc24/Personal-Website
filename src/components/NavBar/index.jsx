import React, { useState, useEffect, Fragment } from "react";
import { Popover, Transition } from "@headlessui/react";
import { motion } from "framer-motion";
import useDarkMode from "../../hooks/useDarkMode";

export const socials = [
  { name: "LinkedIn", link: "https://www.linkedin.com/in/dhruv-chandna/" },
  { name: "GitHub", link: "https://github.com/dhruvjwc24" },
  { name: "Medium", link: "https://medium.com/@dhruvjwc" },
  { name: "Email", link: "mailto:dhruvjwc@umich.edu" },
];

const navlinks = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Education", href: "#education" },
];

const ThemeToggle = ({ dark, onToggle }) => (
  <button
    type="button"
    onClick={onToggle}
    aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
    className="grid h-9 w-9 place-items-center rounded-full transition-colors duration-500 hover:text-gilt"
  >
    <motion.svg
      key={dark ? "sun" : "moon"}
      initial={{ rotate: -90, opacity: 0 }}
      animate={{ rotate: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      viewBox="0 0 24 24"
      className="h-[18px] w-[18px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    >
      {dark ? (
        <>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </>
      ) : (
        <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
      )}
    </motion.svg>
  </button>
);

export default function NavBar() {
  const [darkTheme, toggleTheme] = useDarkMode();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Popover className="fixed inset-x-0 top-0 z-[100]">
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        className="container"
      >
        <div
          className={`mt-4 flex items-center justify-between rounded-full py-2 pl-5 pr-2 transition-all duration-700 ease-silk ${
            scrolled ? "hairline border backdrop-blur-xl" : "border border-transparent"
          }`}
          style={scrolled ? { background: "rgb(var(--paper) / 0.6)" } : undefined}
        >
          <a href="#home" className="font-display text-2xl tracking-tight">
            Dhruv<span className="italic text-gilt">C.</span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {navlinks.map((navlink) => (
              <a key={navlink.name} href={navlink.href} className="link-draw text-sm text-dim transition-colors duration-500 hover:text-current">
                {navlink.name}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1">
            <a href="#contact" className="btn-pill hidden !py-2 lg:inline-flex">
              Let’s talk
            </a>
            <ThemeToggle dark={darkTheme} onToggle={toggleTheme} />
            <Popover.Button className="grid h-9 w-9 place-items-center rounded-full lg:hidden" aria-label="Open menu">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                <path d="M4 9h16M4 15h10" />
              </svg>
            </Popover.Button>
          </div>
        </div>
      </motion.div>

      <Transition
        as={Fragment}
        enter="duration-500 ease-silk"
        enterFrom="opacity-0"
        enterTo="opacity-100"
        leave="duration-300 ease-in"
        leaveFrom="opacity-100"
        leaveTo="opacity-0"
      >
        <Popover.Panel focus className="fixed inset-0 z-[110] flex flex-col bg-paper px-6 pb-10 pt-6 lg:hidden">
          {({ close }) => (
            <>
              <div className="flex items-center justify-between">
                <span className="font-display text-2xl">
                  Dhruv<span className="italic text-gilt">C.</span>
                </span>
                <Popover.Button className="grid h-9 w-9 place-items-center rounded-full" aria-label="Close menu">
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </Popover.Button>
              </div>
              <nav className="mt-16 flex flex-col">
                {[...navlinks, { name: "Contact", href: "#contact" }].map((navlink, i) => (
                  <motion.a
                    key={navlink.name}
                    href={navlink.href}
                    onClick={() => close()}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.05 * i }}
                    className="hairline flex items-baseline justify-between border-b py-4 font-display text-4xl"
                  >
                    {navlink.name}
                    <span className="font-mono text-xs text-dim">{String(i + 1).padStart(2, "0")}</span>
                  </motion.a>
                ))}
              </nav>
              <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2">
                {socials.map((social) => (
                  <a key={social.name} href={social.link} target="_blank" rel="noopener noreferrer" className="eyebrow">
                    {social.name}
                  </a>
                ))}
              </div>
            </>
          )}
        </Popover.Panel>
      </Transition>
    </Popover>
  );
}
