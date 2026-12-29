"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/site/animated";

const faqs = [
  {
    question: "What services does Pigeon Engineering provide?",
    answer:
      "Pigeon Engineering provides engineering, MEP contract and construction, technical manpower support, and services for civil, industrial, oil and gas, and petrochemical projects. Contact our team to discuss your specific requirements.",
  },
  {
    question: "Which industries do you work with?",
    answer:
      "Our experience spans construction and industrial environments, including civil and MEP projects, oil and gas, and petrochemical sectors. Our team can discuss the scope, technical requirements and resources needed for your project.",
  },
  {
    question: "Do you provide technical manpower for projects?",
    answer:
      "We support project requirements involving technical and skilled personnel. Share your required disciplines, workforce numbers, project location and expected timeline so our team can assess your needs.",
  },
  {
    question: "Can you support large or time-sensitive projects?",
    answer:
      "We work with clients to understand project scope, schedules, resource requirements and delivery expectations. Contact us with your project details so we can discuss the appropriate support.",
  },
  {
    question: "How can I enquire about your services?",
    answer:
      "You can contact us by phone or email, or submit an enquiry through our Contact page. Include your project scope, required services and preferred timeline to help us understand your needs.",
  },
  {
    question: "How can I apply for a job at Pigeon Engineering?",
    answer:
      "Visit our Careers page to review listed positions and apply for a suitable role. If no current opening matches your experience, you can contact our team to enquire about future opportunities.",
  },
];

const FAQs = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-[#F5F2EC] relative px-5 py-20 text-[#101914] sm:px-8 md:px-12 md:py-28">
           <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-8 select-none"
      >
        <img
          src="/images/pigeon.png"
          alt=""
          className="w-[280px] opacity-[0.06] md:w-[420px] lg:w-[520px]"
        />
      </div>
      <div className="container-pigeon">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Heading column */}
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-9 bg-[#8A1538]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8A1538] sm:text-xs">
                  Frequently asked questions
                </span>
              </div>

              <h2 className="max-w-lg text-4xl font-medium leading-[1.02] tracking-[-0.05em] sm:text-5xl md:text-6xl">
                Good questions.
                <span className="block text-[#101914]/40">
                  Clear answers.
                </span>
              </h2>

              <p className="mt-6 max-w-md text-sm leading-7 text-[#101914]/60 sm:text-base sm:leading-8">
                Learn more about our services, project capabilities
                and how to work with Pigeon Engineering.
              </p>

              <Link
                href="/contact"
                className="group mt-8 inline-flex items-center gap-3 border-b border-[#8A1538]/40 pb-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#8A1538] transition-colors hover:border-[#101914] hover:text-[#101914]"
              >
                Still have questions?
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </Reveal>

          {/* Accordion */}
          <div className="border-t border-[#101914]/20">
            {faqs.map((faq, index) => {
              const isOpen = activeIndex === index;
              const answerId = `faq-answer-${index}`;
              const questionId = `faq-question-${index}`;

              return (
                <Reveal key={faq.question} delay={index * 0.035}>
                  <article className="border-b border-[#101914]/20">
                    <h3>
                      <button
                        id={questionId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        onClick={() =>
                          setActiveIndex(isOpen ? null : index)
                        }
                        className="group flex w-full items-center gap-4 py-6 text-left sm:py-7"
                      >
                        <span
                          className={`hidden w-7 shrink-0 font-mono text-[10px] tracking-[0.12em] sm:block ${
                            isOpen
                              ? "text-[#8A1538]"
                              : "text-[#101914]/35"
                          }`}
                        >
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span
                          className={`flex-1 text-base font-medium leading-7 tracking-[-0.015em] transition-colors duration-300 sm:text-lg ${
                            isOpen
                              ? "text-[#8A1538]"
                              : "text-[#101914] group-hover:text-[#8A1538]"
                          }`}
                        >
                          {faq.question}
                        </span>

                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center transition-colors duration-300 ${
                            isOpen
                              ? "text-[#8A1538]"
                              : "text-[#101914]/50 group-hover:text-[#8A1538]"
                          }`}
                        >
                          <motion.span
                            animate={{ rotate: isOpen ? 45 : 0 }}
                            transition={{
                              duration: reduceMotion ? 0 : 0.25,
                              ease: "easeInOut",
                            }}
                          >
                            <Plus size={20} strokeWidth={1.4} />
                          </motion.span>
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={answerId}
                          role="region"
                          aria-labelledby={questionId}
                          initial={
                            reduceMotion
                              ? false
                              : { height: 0, opacity: 0 }
                          }
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: reduceMotion ? 0 : 0.3,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >
                          <p className="max-w-2xl pb-7 pl-0 pr-10 text-sm leading-7 text-[#101914]/60 sm:pb-8 sm:pl-11 sm:text-base sm:leading-8">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQs;
