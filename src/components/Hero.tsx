"use client";

import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";

const HEADLINE = "Moments worth keeping, told with care.";

// Faint film grain, drawn as an inline SVG so it needs no image file.
const GRAIN = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>")`;

export default function Hero({ whatsappLink }: { whatsappLink: string }) {
  const reduceMotion = useReducedMotion();
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Magnetic button
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 200, damping: 15 });
  const sy = useSpring(my, { stiffness: 200, damping: 15 });

  // Viewfinder that follows the cursor
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const ro = useMotionValue(0);
  const rxs = useSpring(rx, { stiffness: 300, damping: 28 });
  const rys = useSpring(ry, { stiffness: 300, damping: 28 });
  const ros = useSpring(ro, { stiffness: 200, damping: 25 });

  const words = HEADLINE.split(" ");
  const drift = (values: number[], duration: number) =>
    reduceMotion
      ? undefined
      : { x: values, transition: { duration, repeat: Infinity, ease: "easeInOut" as const } };

  function focusPull(e: React.MouseEvent<HTMLElement>) {
    if (reduceMotion) return;
    const r = e.currentTarget.getBoundingClientRect();
    rx.set(e.clientX - r.left);
    ry.set(e.clientY - r.top);
    ro.set(1);

    for (const el of wordRefs.current) {
      if (!el) continue;
      const b = el.getBoundingClientRect();
      // Distance from the cursor to the nearest edge of the word (0 when over it).
      const dx = Math.max(b.left - e.clientX, 0, e.clientX - b.right);
      const dy = Math.max(b.top - e.clientY, 0, e.clientY - b.bottom);
      const d = Math.hypot(dx, dy);
      const t = Math.min(Math.max((d - 30) / 220, 0), 1);
      el.style.filter = `blur(${(t * 2.4).toFixed(2)}px)`;
      el.style.opacity = String(1 - t * 0.5);
      el.style.textShadow = d < 1 ? "0 0 26px rgba(201,168,120,0.55)" : "none";
    }
  }

  function releaseFocus() {
    ro.set(0);
    for (const el of wordRefs.current) {
      if (!el) continue;
      el.style.filter = "";
      el.style.opacity = "";
      el.style.textShadow = "";
    }
  }

  return (
    <section
      onMouseMove={focusPull}
      onMouseLeave={releaseFocus}
      className="relative flex min-h-[80svh] flex-col items-center justify-center overflow-hidden bg-espresso px-5 py-24 text-center"
    >
      {/* Drifting glow */}
      <motion.div
        aria-hidden
        className="absolute -left-24 top-10 h-80 w-80 rounded-full bg-gold/20 blur-3xl"
        animate={drift([0, 80, -30, 0], 20)}
      />
      <motion.div
        aria-hidden
        className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-mocha/40 blur-3xl"
        animate={drift([0, -70, 40, 0], 24)}
      />
      {/* Film grain */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-overlay"
        style={{ backgroundImage: GRAIN }}
      />

      {/* Viewfinder */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 z-20 -ml-7 -mt-7 hidden h-14 w-14 md:block"
        style={{ x: rxs, y: rys, opacity: ros }}
      >
        <span className="absolute left-0 top-0 h-3 w-3 border-l border-t border-gold" />
        <span className="absolute right-0 top-0 h-3 w-3 border-r border-t border-gold" />
        <span className="absolute bottom-0 left-0 h-3 w-3 border-b border-l border-gold" />
        <span className="absolute bottom-0 right-0 h-3 w-3 border-b border-r border-gold" />
        <span className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold" />
      </motion.div>

      <div className="relative z-10">
        <motion.p
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="mb-4 text-xs tracking-[0.2em] text-gold sm:text-sm sm:tracking-[0.35em]"
        >
          PHOTOGRAPHY &amp; FILMS · NEW DELHI
        </motion.p>

        <h1 className="mx-auto max-w-3xl text-4xl text-cream sm:text-6xl">
          {words.map((word, i) => (
            <span key={i}>
              {/* Outer span: focus effect (set directly by the mouse handler). */}
              <span
                ref={(el) => {
                  wordRefs.current[i] = el;
                }}
                className="inline-block transition-[filter,opacity,text-shadow] duration-300"
              >
                {/* Inner span: entrance animation. */}
                <motion.span
                  className={`inline-block ${i === words.length - 1 ? "text-gold" : ""}`}
                  initial={reduceMotion ? false : { opacity: 0, y: 28, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  transition={{ duration: 0.8, delay: 0.3 + i * 0.12, ease: "easeOut" }}
                >
                  {word}
                </motion.span>
              </span>{" "}
            </span>
          ))}
        </h1>

        <motion.div
          aria-hidden
          className="mx-auto mt-8 h-px w-28 bg-gold"
          initial={reduceMotion ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 1.5, ease: "easeOut" }}
        />

        <motion.p
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.7 }}
          className="mx-auto mt-6 max-w-xl text-cream/75"
        >
          Weddings, pre-wedding shoots, portraits and events, captured across India
          by Studio Neeti.
        </motion.p>

        <motion.a
          href={whatsappLink}
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.9 }}
          onMouseMove={(e) => {
            if (reduceMotion) return;
            const r = e.currentTarget.getBoundingClientRect();
            mx.set((e.clientX - (r.left + r.width / 2)) * 0.3);
            my.set((e.clientY - (r.top + r.height / 2)) * 0.3);
          }}
          onMouseLeave={() => {
            mx.set(0);
            my.set(0);
          }}
          style={{ x: sx, y: sy }}
          className="mt-10 inline-block rounded-full bg-gold px-8 py-3 text-sm tracking-widest text-espresso transition-colors hover:bg-cream"
        >
          PLAN YOUR SHOOT
        </motion.a>
      </div>
    </section>
  );
}
