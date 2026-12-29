"use client";

import { useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { ChevronDown } from "lucide-react";

import { welfareSections } from "@/lib/welfare-data";
import { EASE } from "@/lib/motion";

const links = welfareSections.map(({ id, nav }) => ({ id, nav }));

export function SiteNav({ active }: { active: string }) {
  const reduce = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.3 });
  const [visible, setVisible] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (value) => {
    const pastHero = value > 480;
    setVisible(pastHero);
    if (!pastHero) setMenuOpen(false);
  });

  const activeLabel = links.find((link) => link.id === active)?.nav ?? "Workers' Welfare";

  return (
    <>
      <motion.div
        aria-hidden
        className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-[#8A1538]"
        style={{ scaleX: progress }}
      />

      <AnimatePresence>
        {visible && (
          <motion.div
            initial={reduce ? false : { y: -28, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { y: -28, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
            className="pointer-events-none fixed inset-x-0 top-4 z-[60] px-4"
          >
            <div className="container-pigeon flex justify-center">
              <nav
                aria-label="Page sections"
                className="pointer-events-auto hidden items-center gap-0.5 rounded-full bg-[#101914]/90 p-1.5 text-[#F5F2EC] shadow-[0_24px_60px_-28px_rgba(16,25,20,0.85)] ring-1 ring-white/10 backdrop-blur-md lg:flex"
              >
                {links.map((link) => {
                  const isActive = link.id === active;
                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      aria-current={isActive ? "true" : undefined}
                      className={`relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A9BC] ${
                        isActive ? "text-white" : "text-[#F5F2EC]/60 hover:text-white"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="site-nav-pill"
                          transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
                          className="absolute inset-0 rounded-full bg-[#8A1538]"
                        />
                      )}
                      <span className="relative">{link.nav}</span>
                    </a>
                  );
                })}
              </nav>

              <div className="pointer-events-auto flex flex-col items-center lg:hidden">
                <button
                  type="button"
                  aria-expanded={menuOpen}
                  aria-controls="mobile-section-menu"
                  onClick={() => setMenuOpen((open) => !open)}
                  className="flex items-center gap-2.5 rounded-full bg-[#101914]/90 px-4 py-2.5 text-xs font-medium text-[#F5F2EC] shadow-[0_24px_60px_-28px_rgba(16,25,20,0.85)] ring-1 ring-white/10 backdrop-blur-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5A9BC]"
                >
                  <span aria-hidden className="h-2 w-2 rounded-full bg-[#8A1538]" />
                  {activeLabel}
                  <ChevronDown
                    size={14}
                    aria-hidden
                    className={`transition-transform duration-300 ${menuOpen ? "rotate-180" : ""}`}
                  />
                </button>

                <AnimatePresence>
                  {menuOpen && (
                    <motion.div
                      id="mobile-section-menu"
                      initial={reduce ? false : { opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
                      transition={{ duration: reduce ? 0 : 0.22, ease: EASE }}
                      className="mt-2 w-full max-w-sm rounded-[20px] bg-[#101914]/95 p-2 text-[#F5F2EC] shadow-xl ring-1 ring-white/10 backdrop-blur-md"
                    >
                      <ul className="grid gap-0.5">
                        {links.map((link) => {
                          const isActive = link.id === active;
                          return (
                            <li key={link.id}>
                              <a
                                href={`#${link.id}`}
                                onClick={() => setMenuOpen(false)}
                                aria-current={isActive ? "true" : undefined}
                                className={`block rounded-[14px] px-3.5 py-2.5 text-sm font-medium transition-colors ${
                                  isActive
                                    ? "bg-[#8A1538] text-white"
                                    : "text-[#F5F2EC]/75 hover:bg-white/5 hover:text-white"
                                }`}
                              >
                                {link.nav}
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
