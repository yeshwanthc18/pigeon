"use client";

import { useEffect, useRef } from "react";

/* ─────────── Customize the cursor effect here ─────────── */
const CURSOR_CONFIG = {
  size: 54,             // Bird size in pixels.
  offsetX: 34,          // Distance to the side of the real cursor.
  offsetY: 28,          // Distance below the real cursor.
  followMs: 115,        // Lower = faster following; higher = more glide.
  maxTilt: 22,          // Maximum banking angle in degrees.
  speedForFullTilt: 1200, // Cursor speed (px/s) for maximum banking.
  wingSpeed: 5,        // Base wingbeats per second while moving.
  wingSpeedBoost: 5,   // Extra wingbeats per second during fast movement.
  wingAmplitude: 24,   // Maximum wing rotation in degrees.
  color: "#8A1538",   // Pigeon Engineering burgundy.
  wingColor: "#8A1538",
  outline: "#8A1538",
  zIndex: 60,
} as const;

const clamp = (n: number, min: number, max: number) =>
  Math.min(Math.max(n, min), max);

const INTERACTIVE =
  'a, button, input, textarea, select, label, [contenteditable="true"], [role="button"], [role="link"], [data-cursor-hide]';

export default function PigeonCursor() {
  const rootRef = useRef<HTMLDivElement>(null);
  const birdRef = useRef<HTMLDivElement>(null);
  const wingRef = useRef<SVGGElement>(null);
  const farWingRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const bird = birdRef.current;
    const wing = wingRef.current;
    const farWing = farWingRef.current;
    if (!root || !bird || !wing || !farWing) return;

    const pointerMedia = window.matchMedia("(any-hover: hover) and (any-pointer: fine)");
    const motionMedia = window.matchMedia("(prefers-reduced-motion: reduce)");
    let enabled = pointerMedia.matches && !motionMedia.matches;
    let visible = false;
    let frame = 0;
    let previousFrame = 0;
    let lastMove = 0;
    let rawX = 0, rawY = 0;
    let targetX = 0, targetY = 0;
    let x = 0, y = 0;
    let vx = 0, vy = 0;
    let tilt = 0, phase = 0, flap = 0;
    let facing = 1;
    let side = 1;

    const placeTarget = () => {
      const half = CURSOR_CONFIG.size / 2 + 4;
      const width = window.innerWidth;
      const height = window.innerHeight;
      // Flip the offset near the viewport edge rather than clipping the bird.
      side = rawX + CURSOR_CONFIG.offsetX + half > width ? -1 : 1;
      const vertical = rawY + CURSOR_CONFIG.offsetY + half > height ? -1 : 1;
      targetX = clamp(rawX + side * CURSOR_CONFIG.offsetX, half, Math.max(half, width - half));
      targetY = clamp(rawY + vertical * CURSOR_CONFIG.offsetY, half, Math.max(half, height - half));
    };

    const render = () => {
      root.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
      bird.style.transform = `rotate(${tilt.toFixed(2)}deg) scaleX(${facing})`;
      wing.setAttribute("transform", `rotate(${flap.toFixed(2)} 34 32)`);
      farWing.setAttribute("transform", `rotate(${(-flap * 0.65).toFixed(2)} 35 32)`);
    };

    const tick = (now: number) => {
      frame = 0;
      if (!visible || !enabled) return;
      const dt = Math.min(48, Math.max(1, now - (previousFrame || now - 16)));
      previousFrame = now;
      // Frame-rate-independent damping: consistent on 60Hz and 120Hz displays.
      const alpha = 1 - Math.exp(-dt / CURSOR_CONFIG.followMs);
      x += (targetX - x) * alpha;
      y += (targetY - y) * alpha;

      // Decay stale pointer velocity even when the mouse stops sending events.
      if (now - lastMove > 45) {
        const decay = Math.exp(-dt / 85);
        vx *= decay;
        vy *= decay;
      }
      const speed = Math.hypot(vx, vy);
      const intensity = clamp(speed / CURSOR_CONFIG.speedForFullTilt, 0, 1);
      const desiredTilt = clamp(vy / CURSOR_CONFIG.speedForFullTilt, -1, 1) * CURSOR_CONFIG.maxTilt;
      tilt += (desiredTilt - tilt) * (1 - Math.exp(-dt / 95));
      phase += dt / 1000 * Math.PI * 2 * (CURSOR_CONFIG.wingSpeed + intensity * CURSOR_CONFIG.wingSpeedBoost);
      const desiredFlap = Math.sin(phase) * CURSOR_CONFIG.wingAmplitude * intensity;
      flap += (desiredFlap - flap) * (1 - Math.exp(-dt / 22));
      render();

      // Stop RAF when at rest; pointermove wakes it up again.
      if (Math.hypot(targetX - x, targetY - y) > 0.2 || speed > 1 || Math.abs(tilt) > 0.1 || Math.abs(flap) > 0.1 || now - lastMove < 80) {
        frame = requestAnimationFrame(tick);
      } else {
        x = targetX; y = targetY; tilt = 0; flap = 0;
        render();
        previousFrame = 0;
      }
    };

    const hide = () => {
      visible = false;
      root.style.opacity = "0";
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
      previousFrame = 0;
      lastMove = 0;
      vx = 0; vy = 0;
      tilt = 0; flap = 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!enabled || e.pointerType !== "mouse") { hide(); return; }
      // Leave buttons, inputs and links completely unobstructed.
      if (e.target instanceof Element && e.target.closest(INTERACTIVE)) { hide(); return; }
      const now = performance.now();
      if (lastMove && visible) {
        const dt = Math.max(8, now - lastMove) / 1000;
        const dx = e.clientX - rawX;
        const dy = e.clientY - rawY;
        const instantX = clamp(dx / dt, -3000, 3000);
        const instantY = clamp(dy / dt, -3000, 3000);
        vx = vx * 0.55 + instantX * 0.45;
        vy = vy * 0.55 + instantY * 0.45;
        if (Math.abs(vx) > 100) facing = vx < 0 ? -1 : 1;
      }
      rawX = e.clientX; rawY = e.clientY;
      lastMove = now;
      placeTarget();
      if (!visible) {
        x = targetX; y = targetY;
        facing = side;
        visible = true;
        render();
        root.style.opacity = "1";
      }
      if (!frame) frame = requestAnimationFrame(tick);
    };

    const onPointerOver = (e: PointerEvent) => {
      if (e.target instanceof Element && e.target.closest(INTERACTIVE)) hide();
    };
    const onPointerOut = (e: PointerEvent) => {
      if (!e.relatedTarget) hide();
    };
    const onMediaChange = () => {
      enabled = pointerMedia.matches && !motionMedia.matches;
      if (!enabled) hide();
    };
    const onResize = () => { hide(); };
    const onVisibility = () => { if (document.hidden) hide(); };
    // Hide on native page scroll until the pointer moves again.
    window.addEventListener("scroll", hide, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerover", onPointerOver, { passive: true });
    window.addEventListener("pointerout", onPointerOut, { passive: true });
    window.addEventListener("pointercancel", hide);
    window.addEventListener("blur", hide);
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);
    pointerMedia.addEventListener("change", onMediaChange);
    motionMedia.addEventListener("change", onMediaChange);

    return () => {
      hide();
      window.removeEventListener("scroll", hide);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerover", onPointerOver);
      window.removeEventListener("pointerout", onPointerOut);
      window.removeEventListener("pointercancel", hide);
      window.removeEventListener("blur", hide);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      pointerMedia.removeEventListener("change", onMediaChange);
      motionMedia.removeEventListener("change", onMediaChange);
    };
  }, []);

  // Stable server/client markup. No portal, no changes to body styles,
  // and no element participating in the page's document flow.
  return (
    <div
      aria-hidden="true"
      style={{
        position: "fixed", inset: 0, overflow: "hidden",
        pointerEvents: "none", zIndex: CURSOR_CONFIG.zIndex,
        contain: "strict", isolation: "isolate",
      }}
    >
      <div ref={rootRef} style={{
        position: "absolute", top: 0, left: 0, width: 0, height: 0,
        pointerEvents: "none", opacity: 0,
        transition: "opacity 180ms ease", willChange: "transform, opacity",
      }}>
      <div style={{ position: "absolute", width: CURSOR_CONFIG.size, height: CURSOR_CONFIG.size,
        left: -CURSOR_CONFIG.size / 2, top: -CURSOR_CONFIG.size / 2 }}>
        <div ref={birdRef} style={{ width: "100%", height: "100%", transformOrigin: "50% 50%", willChange: "transform" }}>
          {/* Original stylized pigeon illustration; no external images needed. */}
          <svg viewBox="0 0 64 64" width="100%" height="100%" fill="none" focusable="false"
            style={{ display: "block", pointerEvents: "none", overflow: "hidden", filter: "drop-shadow(0 2px 3px rgba(16,25,20,.25))" }}>
            <g stroke={CURSOR_CONFIG.outline} strokeWidth="1.45" strokeLinejoin="round" strokeLinecap="round">
              {/* Rear wing */}
              <g ref={farWingRef}>
                <path d="M36 33C27 29 22 22 19 14C29 16 40 22 43 30L36 33Z" fill={CURSOR_CONFIG.wingColor}/>
              </g>
              {/* Tail */}
              <path d="M25 35L7 33L14 41L8 43L25 46L33 40Z" fill={CURSOR_CONFIG.color}/>
              {/* Body, neck and head */}
              <path d="M19 39C20 29 30 26 39 28L43 22C45 18 50 17 53 20C56 23 55 27 53 30L49 33C46 43 39 48 29 47C23 47 19 44 19 39Z" fill={CURSOR_CONFIG.color}/>
              {/* Front wing: animates independently around the shoulder */}
              <g ref={wingRef}>
                <path d="M38 34C34 26 24 20 12 17C15 29 22 40 30 42C34 41 37 38 38 34Z" fill={CURSOR_CONFIG.wingColor}/>
                <path d="M17 24C22 29 26 33 31 35" stroke={CURSOR_CONFIG.color} strokeOpacity=".7" strokeWidth="1.1"/>
              </g>
              {/* Beak */}
              <path d="M54 23L60 26L54 28Z" fill="#C6A174" strokeWidth="1.1"/>
            </g>
            <circle cx="51" cy="23" r="1.55" fill={CURSOR_CONFIG.outline}/>
            <circle cx="51.3" cy="23" r=".7" fill="#101914"/>
          </svg>
        </div>
      </div>
      </div>
    </div>
  );
}
