"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  MapPin,
  X,
  Upload,
  Send,
  CheckCircle2,
  Zap,
} from "lucide-react";
import { careerOpenings } from "@/lib/site-data";

type Job = (typeof careerOpenings)[number];

const Openings = () => {
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!selectedJob) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedJob]);

  const closeModal = () => {
    setSelectedJob(null);
    setSubmitted(false);
    setCvFile(null);
    setIsSubmitting(false);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!cvFile) {
      alert("Please upload your CV before submitting.");
      return;
    }

    // Connect this form to your application API/email service
    // before treating applications as received.
    setIsSubmitting(true);

    try {
      const form = event.currentTarget;
      const formData = new FormData(form);
      formData.set("jobTitle", selectedJob?.title ?? "");
      formData.set("cv", cvFile);

      const response = await fetch("/api/careers/apply", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Application submission failed");
      }

      setSubmitted(true);
    } catch {
      alert(
        "We couldn't submit your application. Please try again or contact our team."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section
        id="open-positions"
        className="bg-white px-5 py-20 sm:px-8 md:px-12 md:py-28"
      >
        <div className="container-pigeon">
          <div className="mb-10 flex flex-col gap-5 border-b border-[#101914]/15 pb-8 sm:flex-row sm:items-end sm:justify-between md:mb-14">
            <div>
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-9 bg-[#8A1538]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8A1538] sm:text-xs">
                  Join the team
                </span>
              </div>

              <h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.04em] sm:text-5xl">
                Current openings
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#101914]/60">
                Explore the available roles and find an opportunity
                that aligns with your experience and career goals.
              </p>
            </div>

            <p className="text-xs text-[#101914]/50">
              <span className="font-mono text-[#8A1538]">
                {String(careerOpenings.length).padStart(2, "0")}
              </span>{" "}
              listed positions
            </p>
          </div>

          {careerOpenings.length > 0 ? (
            <div>
              {careerOpenings.map((job, index) => (
                <article
                  key={`${job.title}-${index}`}
                  className="group grid gap-5 border-b border-[#101914]/15 py-7 first:border-t first:border-[#101914]/15 md:grid-cols-[1fr_auto] md:items-center md:gap-8 md:py-9"
                >
                  <div className="flex items-start gap-4 sm:gap-6">
                    <span className="hidden pt-1 font-mono text-[10px] tracking-[0.15em] text-[#8A1538]/70 sm:block">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-3">
                        <h3 className="text-xl font-medium tracking-tight sm:text-2xl">
                          {job.title}
                        </h3>

                        {job.urgent && (
                          <span className="inline-flex items-center gap-1.5 border border-[#8A1538]/20 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#8A1538]">
                            <Zap size={11} />
                            Urgent
                          </span>
                        )}
                      </div>

                      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-xs text-[#101914]/55 sm:text-sm">
                        <span className="font-medium text-[#8A1538]">
                          {job.department}
                        </span>

                        <span className="inline-flex items-center gap-1.5">
                          <MapPin size={14} strokeWidth={1.5} />
                          {job.location}
                        </span>

                        <span className="inline-flex items-center gap-1.5">
                          <Clock size={14} strokeWidth={1.5} />
                          {job.type}
                        </span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setSelectedJob(job);
                      setSubmitted(false);
                      setCvFile(null);
                    }}
                    className="group/apply inline-flex min-h-11 items-center gap-4 self-start border-b border-[#101914]/25 pb-2 text-xs font-semibold uppercase tracking-[0.12em] transition-colors hover:border-[#8A1538] hover:text-[#8A1538] md:self-center"
                  >
                    Apply for role
                    <span className="flex h-8 w-8 items-center justify-center bg-[#8A1538] text-white transition-transform duration-300 group-hover/apply:translate-x-1">
                      <ArrowRight size={15} />
                    </span>
                  </button>
                </article>
              ))}
            </div>
          ) : (
            <div className="border-b border-[#101914]/15 py-12">
              <p className="text-lg font-medium">
                No listed openings right now.
              </p>
              <p className="mt-3 max-w-lg text-sm leading-7 text-[#101914]/60">
                You can still send your CV for consideration when a
                suitable opportunity becomes available.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Application modal */}
      <AnimatePresence>
        {selectedJob && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-end justify-center bg-[#101914]/75 p-0 backdrop-blur-sm sm:items-center sm:p-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) closeModal();
            }}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="application-title"
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 28, scale: 0.985 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 16, scale: 0.99 }
              }
              transition={{
                duration: reduceMotion ? 0 : 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto bg-[#F5F2EC] shadow-2xl sm:max-h-[90vh]"
            >
              <div className="flex items-start justify-between bg-[#101914] px-6 py-7 text-white sm:px-9 sm:py-9">
                <div>
                  <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#D89BAE]">
                    Careers at Pigeon
                  </p>
                  <h2
                    id="application-title"
                    className="max-w-lg text-2xl font-medium leading-tight tracking-[-0.035em] sm:text-3xl"
                  >
                    {submitted ? "Application submitted" : "Apply for this role"}
                  </h2>
                  <p className="mt-3 text-sm text-white/55">
                    {submitted
                      ? "Thank you for your interest in joining our team."
                      : selectedJob.title}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close application form"
                  className="ml-4 flex h-10 w-10 shrink-0 items-center justify-center border border-white/20 text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <X size={19} />
                </button>
              </div>

              {submitted ? (
                <div className="px-6 py-14 text-center sm:px-10 sm:py-16">
                  <CheckCircle2
                    size={42}
                    strokeWidth={1.3}
                    className="mx-auto text-[#8A1538]"
                  />
                  <h3 className="mt-5 text-xl font-medium">
                    Thank you for applying.
                  </h3>
                  <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-[#101914]/60">
                    Your application was received. Our team can review
                    your details and contact you if your profile matches
                    the role.
                  </p>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="mt-8 bg-[#8A1538] px-7 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#6F102D]"
                  >
                    Close
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="space-y-6 px-6 py-7 sm:px-9 sm:py-9"
                >
                  <input
                    type="hidden"
                    name="jobTitle"
                    value={selectedJob.title}
                  />

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="applicant-name"
                        className="mb-2 block text-xs font-semibold text-[#101914]/75"
                      >
                        Full name <span className="text-[#8A1538]">*</span>
                      </label>
                      <input
                        id="applicant-name"
                        name="name"
                        autoComplete="name"
                        required
                        maxLength={120}
                        placeholder="Your full name"
                        className="h-12 w-full border border-[#101914]/15 bg-white px-4 text-sm outline-none transition-colors placeholder:text-[#101914]/35 focus:border-[#8A1538]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="applicant-email"
                        className="mb-2 block text-xs font-semibold text-[#101914]/75"
                      >
                        Email address <span className="text-[#8A1538]">*</span>
                      </label>
                      <input
                        id="applicant-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        maxLength={254}
                        placeholder="you@example.com"
                        className="h-12 w-full border border-[#101914]/15 bg-white px-4 text-sm outline-none transition-colors placeholder:text-[#101914]/35 focus:border-[#8A1538]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="applicant-phone"
                        className="mb-2 block text-xs font-semibold text-[#101914]/75"
                      >
                        Phone number <span className="text-[#8A1538]">*</span>
                      </label>
                      <input
                        id="applicant-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        maxLength={30}
                        placeholder="Your contact number"
                        className="h-12 w-full border border-[#101914]/15 bg-white px-4 text-sm outline-none transition-colors placeholder:text-[#101914]/35 focus:border-[#8A1538]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="applicant-experience"
                        className="mb-2 block text-xs font-semibold text-[#101914]/75"
                      >
                        Years of experience
                      </label>
                      <select
                        id="applicant-experience"
                        name="experience"
                        defaultValue=""
                        className="h-12 w-full border border-[#101914]/15 bg-white px-4 text-sm outline-none focus:border-[#8A1538]"
                      >
                        <option value="">Select experience</option>
                        <option value="0-1">0–1 years</option>
                        <option value="2-4">2–4 years</option>
                        <option value="5-9">5–9 years</option>
                        <option value="10+">10+ years</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="applicant-message"
                      className="mb-2 block text-xs font-semibold text-[#101914]/75"
                    >
                      Brief introduction
                    </label>
                    <textarea
                      id="applicant-message"
                      name="message"
                      rows={3}
                      maxLength={2000}
                      placeholder="Tell us briefly about your experience and suitability for this role."
                      className="w-full resize-y border border-[#101914]/15 bg-white px-4 py-3 text-sm leading-6 outline-none transition-colors placeholder:text-[#101914]/35 focus:border-[#8A1538]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="applicant-cv"
                      className="mb-2 block text-xs font-semibold text-[#101914]/75"
                    >
                      Upload CV / Resume{" "}
                      <span className="text-[#8A1538]">*</span>
                    </label>

                    <label
                      htmlFor="applicant-cv"
                      className="flex cursor-pointer items-center gap-4 border border-dashed border-[#101914]/25 bg-white px-4 py-5 transition-colors hover:border-[#8A1538]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#8A1538]/10 text-[#8A1538]">
                        <Upload size={19} />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium">
                          {cvFile ? cvFile.name : "Choose your CV"}
                        </span>
                        <span className="mt-1 block text-xs text-[#101914]/45">
                          PDF, DOC or DOCX · Maximum 5 MB
                        </span>
                      </span>
                    </label>

                    <input
                      id="applicant-cv"
                      name="cv"
                      type="file"
                      accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      required
                      className="sr-only"
                      onChange={(event) => {
                        const file = event.target.files?.[0] ?? null;
                        const allowedExtensions = /\.(pdf|doc|docx)$/i;

                        if (
                          file &&
                          (!allowedExtensions.test(file.name) ||
                            file.size > 5 * 1024 * 1024)
                        ) {
                          alert(
                            "Please select a PDF, DOC or DOCX file smaller than 5 MB."
                          );
                          event.target.value = "";
                          setCvFile(null);
                          return;
                        }

                        setCvFile(file);
                      }}
                    />
                  </div>

                  <p className="text-xs leading-5 text-[#101914]/45">
                    By submitting, you confirm that the information provided
                    is accurate and may be used to assess your application.
                  </p>

                  <div className="flex flex-col gap-4 border-t border-[#101914]/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-[#101914]/45">
                      Fields marked * are required.
                    </p>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex min-h-12 items-center justify-center gap-3 bg-[#8A1538] px-7 py-4 text-xs font-semibold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#6F102D] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {isSubmitting ? "Submitting..." : "Submit application"}
                      <Send size={15} />
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Openings;
