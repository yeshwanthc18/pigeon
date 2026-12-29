
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/* EDIT PRELOADER SETTINGS HERE */
const CONFIG = {
  duration: 2200, // Video display duration (milliseconds)
  fadeDuration: 650, // Fade-out duration (milliseconds)
  background: "#F5F2EC",
  videoWidth: "min(85vw, 520px)",
  videoFit: "contain" as "contain" | "cover",
  zIndex: 99999,
};

interface VideoPreloaderProps {
  videoSrc?: string;
}

function PreloaderScreen({
  videoSrc,
}: {
  videoSrc: string;
}) {
  const [visible, setVisible] = useState(true);
  const [leaving, setLeaving] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      setVisible(false);
      return;
    }

    const fadeTimer = window.setTimeout(() => {
      setLeaving(true);
    }, CONFIG.duration);

    const removeTimer = window.setTimeout(() => {
      setVisible(false);
    }, CONFIG.duration + CONFIG.fadeDuration);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 isolate flex items-center justify-center overflow-hidden"
      style={{
        zIndex: CONFIG.zIndex,
        backgroundColor: "#ffffff",
        opacity: leaving ? 0 : 1,
        transition: `opacity ${CONFIG.fadeDuration}ms cubic-bezier(0.22, 1, 0.36, 1)`,
      }}
    >
      <div
        className="relative flex flex-col items-center justify-center"
        style={{
          transform: leaving ? "scale(1.04)" : "scale(1)",
          transition: `transform ${CONFIG.fadeDuration}ms ease-out`,
        }}
      >
        {/* PRELOADER VIDEO */}

        {videoSrc.trim() && !videoFailed ? (
          <video
            src={videoSrc}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            disablePictureInPicture
            onError={() => setVideoFailed(true)}
            className="block max-h-[70svh] mix-blend-multiply"
            style={{
              width: CONFIG.videoWidth,
              objectFit: CONFIG.videoFit,
            }}
          />
        ) : (
          <span className="text-5xl font-semibold tracking-[-0.05em] text-[#8A1538]">
            PIGEON
          </span>
        )}

        {/* OPTIONAL BRAND TEXT */}


        {/* LOADING LINE */}

        <div className="h-[2px] w-32 overflow-hidden bg-[#8A1538]/10">
          <div
            className="h-full origin-left bg-[#8A1538]"
            style={{
              animation: `pigeon-loading ${CONFIG.duration}ms linear forwards`,
            }}
          />
        </div>
      </div>

      <style jsx>{`
        @keyframes pigeon-loading {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }
      `}</style>
    </div>
  );
}

export default function VideoPreloader({
  videoSrc = "/videos/preloader.mp4",
}: VideoPreloaderProps) {
  const pathname = usePathname();

  // Remount the preloader when the page pathname changes.
  return (
    <PreloaderScreen
      key={`${pathname}-${videoSrc}`}
      videoSrc={videoSrc}
    />
  );
}
