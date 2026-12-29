"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Phone, ArrowUp } from "lucide-react";

const phoneNumber = "97444779532"; 
const message =
  "Hi, I would like to know more about Pigeon Engineering.";

export default function WhatsAppButton() {
  const reduceMotion = useReducedMotion();
  const [showBackToTop, setShowBackToTop] = useState(false);

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
    message
  )}`;

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 350);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "instant" : "smooth",
    });
  };

  return (
    <div className="fixed bottom-5 right-5 z-[100] flex flex-col items-center gap-3 sm:bottom-7 sm:right-7">
        {/* WhatsApp button */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Pigeon Engineering on WhatsApp"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={reduceMotion ? undefined : { scale: 1.07 }}
        whileTap={reduceMotion ? undefined : { scale: 0.94 }}
        transition={{ duration: 0.25 }}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgba(0,0,0,0.22)] sm:h-[50px] sm:w-[50px]"
      >
        {/* Subtle pulse */}
        {!reduceMotion && (
          <motion.span
            aria-hidden="true"
            className="absolute inset-0 rounded-full border-2 border-[#25D366]"
            animate={{
              scale: [1, 1.35, 1.5],
              opacity: [0.45, 0.15, 0],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: "easeOut",
            }}
          />
        )}

        {/* WhatsApp icon */}
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="relative z-10 h-7 w-7 sm:h-8 sm:w-8"
          aria-hidden="true"
        >
          <path d="M16.02 3.2A12.67 12.67 0 0 0 5.08 22.25L3.3 28.8l6.7-1.75a12.72 12.72 0 1 0 6.02-23.85Zm0 23.1a10.4 10.4 0 0 1-5.3-1.45l-.38-.22-3.97 1.04 1.06-3.87-.25-.4a10.4 10.4 0 1 1 8.84 4.9Zm5.72-7.8c-.31-.16-1.86-.92-2.15-1.02-.29-.1-.5-.16-.71.16-.21.31-.81 1.02-.99 1.23-.18.2-.36.23-.67.08-.31-.16-1.31-.49-2.49-1.54-.92-.82-1.54-1.84-1.72-2.15-.18-.31-.02-.48.14-.63.14-.14.31-.36.46-.54.15-.18.2-.31.31-.52.1-.2.05-.38-.03-.54-.08-.15-.71-1.7-.97-2.33-.25-.61-.51-.53-.71-.54h-.61c-.21 0-.54.08-.82.39-.28.31-1.07 1.05-1.07 2.57s1.1 2.98 1.26 3.18c.15.21 2.16 3.3 5.23 4.63.73.31 1.3.5 1.74.64.73.23 1.4.2 1.93.12.59-.09 1.86-.76 2.13-1.49.26-.74.26-1.37.18-1.5-.08-.13-.28-.2-.59-.36Z" />
        </svg>

        <span className="pointer-events-none absolute right-[calc(100%+12px)] whitespace-nowrap rounded-sm bg-[#101914] px-3 py-2 text-[11px] font-medium text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 translate-x-2">
          Chat with us
        </span>
      </motion.a>
         {/* Call button */}
      <motion.a
        href={`tel:+${phoneNumber}`}
        aria-label="Call Pigeon Engineering"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={reduceMotion ? undefined : { scale: 1.08 }}
        whileTap={reduceMotion ? undefined : { scale: 0.94 }}
        transition={{ duration: 0.25 }}
        className="group relative flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-[#8A1538] text-white shadow-lg transition-colors duration-300 hover:bg-[#101914] sm:h-13 sm:w-13"
      >
        <Phone
          size={22}
          strokeWidth={1.8}
          className="transition-transform duration-300 group-hover:rotate-12"
        />

        <span className="pointer-events-none absolute right-[calc(100%+12px)] whitespace-nowrap rounded-sm bg-[#101914] px-3 py-2 text-[11px] font-medium text-white opacity-0 shadow-lg transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 translate-x-2">
          Call us
        </span>
      </motion.a>  
     
      {/* Back to top - appears after scrolling */}
      <motion.button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        initial={false}
        animate={{
          opacity: showBackToTop ? 1 : 0,
          y: showBackToTop ? 0 : 12,
          scale: showBackToTop ? 1 : 0.8,
          pointerEvents: showBackToTop ? "auto" : "none",
        }}
        transition={{
          duration: reduceMotion ? 0 : 0.3,
          ease: "easeOut",
        }}
        tabIndex={showBackToTop ? 0 : -1}
        className="group flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-[#101914] text-white shadow-lg transition-colors duration-300 hover:bg-[#8A1538] sm:h-12 sm:w-12"
      >
        <ArrowUp
          size={19}
          strokeWidth={1.8}
          className="transition-transform duration-300 group-hover:-translate-y-1"
        />
      </motion.button>

   

   
    </div>
  );
}