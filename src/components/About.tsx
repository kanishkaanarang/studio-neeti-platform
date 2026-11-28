"use client";

import Image from "next/image";
import { useState } from "react";
import type { MouseEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { GRAIN } from "@/lib/grain";

const milestones = [
  {
    age: "Age 21",
    title: "Photography begins",
    text: "A passion for photography became a craft he has kept refining ever since.",
  },
  {
    age: "Age 25",
    title: "Studio Neeti opens",
    text: "He opens his own studio and names it after his daughter, Neeti, so every frame carries a little of home.",
  },
  {
    age: "Today",
    title: "A dedicated team, one promise",
    text: "He leads a small, dedicated team across weddings, portraits and films, with the same promise: your story, told with care.",
  },
];

const traits = [
  { name: "Passionate", text: "Every story is photographed with real excitement." },
  { name: "Hardworking", text: "Every shoot gets his full effort, start to finish." },
  { name: "Kind", text: "Patient and warm with every client and family." },
  { name: "Dedicated", text: "He takes responsibility for every result he delivers." },
];

export default function About() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);

  // Photo tilt: follows the cursor, springs back when it leaves.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const rotateY = useSpring(px, { stiffness: 150, damping: 15 });
  const rotateX = useSpring(py, { stiffness: 150, damping: 15 });

  function tilt(e: MouseEvent<HTMLElement>) {
    if (reduceMotion) return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width - 0.5) * 10);
    py.set(-((e.clientY - r.top) / r.height - 0.5) * 10);
  }
  function level() {
    px.set(0);
    py.set(0);
  }

  const fadeUp = (delay = 0) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 24 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, margin: "-60px" },
          transition: { duration: 0.7, delay, ease: "easeOut" as const },
        };

  const slideIn = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, x: -30 },
        whileInView: { opacity: 1, x: 0 },
        viewport: { once: true, margin: "-80px" },
        transition: { duration: 0.8, ease: "easeOut" as const },
      };

  return (
    <section id="about" className="relative overflow-hidden bg-cream px-5 py-20 sm:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.08] mix-blend-multiply"
        style={{ backgroundImage: GRAIN }}
      />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2">
        {/* Photo */}
        <motion.div
          onMouseMove={tilt}
          onMouseLeave={level}
          {...slideIn}
          className="relative mx-auto w-full max-w-lg"
        >
          <div
            aria-hidden
            className="absolute inset-0 translate-x-4 translate-y-4 rounded-md border border-gold-deep/60"
          />
          <motion.div
            style={{ rotateX, rotateY, transformPerspective: 900 }}
            className="relative rounded-md bg-sand p-2 shadow-xl shadow-espresso/30"
          >
            <div className="relative aspect-[11/12] overflow-hidden rounded-sm">
              <Image
                src="/founder.jpg"
                alt="The founder of Studio Neeti in his studio"
                fill
                sizes="(min-width: 1024px) 512px, 90vw"
                className="object-cover"
              />
            </div>
            <p className="py-3 text-center text-[11px] tracking-[0.3em] text-gold-deep">
              FOUNDER · STUDIO NEETI
            </p>
          </motion.div>
        </motion.div>

        {/* Story */}
        <div>
          <motion.div {...fadeUp()}>
            <p className="mb-3 text-sm tracking-[0.3em] text-gold-deep">
              THE STORY BEHIND THE STUDIO
            </p>
            <h2 className="text-3xl sm:text-5xl">Built with passion, named with love</h2>
            <p className="mt-5 text-mocha">
              Behind every Studio Neeti frame is our founder, a photographer who is
              passionate about his craft, hard-working, kind, and personally
              responsible for the results he delivers.
            </p>
          </motion.div>

          {/* Timeline: click a point and the gold line follows */}
          <div className="relative mt-10 pl-8">
            {milestones.map((m, i) => {
              const isActive = i === active;
              const reached = i <= active;
              return (
                <motion.div
                  key={m.age}
                  className="relative pb-8 last:pb-0"
                  {...fadeUp(i * 0.2)}
                >
                  {/* Line down to the next point: faint track + gold fill */}
                  {i < milestones.length - 1 ? (
                    <>
                      <span
                        aria-hidden
                        className="absolute -bottom-3.5 -left-5 top-3.5 w-px bg-gold-deep/30"
                      />
                      <motion.span
                        aria-hidden
                        className="absolute -bottom-3.5 -left-5 top-3.5 w-px origin-top bg-gold-deep"
                        initial={false}
                        animate={{ scaleY: i < active ? 1 : 0 }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                      />
                    </>
                  ) : null}

                  {/* Point */}
                  <span
                    aria-hidden
                    className={`absolute -left-[26px] top-2 h-3 w-3 rounded-full border-2 border-gold-deep transition duration-300 ${
                      reached ? "bg-gold-deep" : "bg-cream"
                    } ${isActive ? "scale-125" : ""}`}
                  />

                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={isActive}
                    className="block w-full cursor-pointer text-left"
                  >
                    <h3
                      className={`text-xl transition-colors duration-300 sm:text-2xl ${
                        isActive ? "text-gold-deep" : "text-coffee/70 hover:text-gold-deep"
                      }`}
                    >
                      {m.age} · {m.title}
                    </h3>
                    <p
                      className={`mt-1 text-mocha transition-opacity duration-300 ${
                        isActive ? "opacity-100" : "opacity-70"
                      }`}
                    >
                      {m.text}
                    </p>
                  </button>
                </motion.div>
              );
            })}
          </div>

          {/* Traits */}
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {traits.map((t, i) => (
              <motion.div
                key={t.name}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                className="rounded-xl border border-gold/50 bg-sand/60 p-4"
              >
                <motion.div {...fadeUp(i * 0.1)}>
                  <p className="text-xs tracking-[0.25em] text-gold-deep">
                    {t.name.toUpperCase()}
                  </p>
                  <p className="mt-1 text-sm text-mocha">{t.text}</p>
                </motion.div>
              </motion.div>
            ))}
          </div>

          <motion.p
            {...fadeUp()}
            className="mt-8 border-l-2 border-gold-deep pl-4 text-lg text-coffee"
          >
            It was never only about money. A shoot is finished when the client is
            smiling.
          </motion.p>

          <a
            href="#enquire"
            className="mt-8 inline-block rounded-full border border-gold-deep px-8 py-3 text-sm tracking-widest text-gold-deep transition hover:bg-gold-deep hover:text-cream"
          >
            TELL US ABOUT YOUR DAY →
          </a>
        </div>
      </div>
    </section>
  );
}
