"use client";

import type { MouseEvent } from "react";
import { motion, useReducedMotion } from "motion/react";

type Props = {
  label: string;
  title: string;
  description: string;
  featured?: boolean;
  href?: string;
  linkText?: string;
  delay?: number;
};

const corners = [
  "left-3 top-3 border-l border-t",
  "right-3 top-3 border-r border-t",
  "bottom-3 left-3 border-b border-l",
  "bottom-3 right-3 border-b border-r",
];

export default function ServiceCard({
  label,
  title,
  description,
  featured = false,
  href,
  linkText,
  delay = 0,
}: Props) {
  const reduceMotion = useReducedMotion();

  // Remember where the cursor is inside the card, for the spotlight.
  function track(e: MouseEvent<HTMLElement>) {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  }

  const surface = featured
    ? "border-gold-deep/50 bg-cream"
    : href
      ? "border-dashed border-gold-deep/50 bg-transparent"
      : "border-gold/60 bg-cream/70";

  return (
    <motion.div
      onMouseMove={track}
      initial={reduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={
        reduceMotion
          ? undefined
          : { y: -6, transition: { type: "spring", stiffness: 300, damping: 20 } }
      }
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={`group relative overflow-hidden rounded-2xl border transition-shadow duration-500 hover:shadow-xl hover:shadow-espresso/25 ${surface}`}
    >
      {/* The "developing" fill that rises on hover */}
      <div
        aria-hidden
        className="absolute inset-0 origin-bottom scale-y-0 bg-gradient-to-t from-espresso to-coffee transition-transform duration-500 ease-out group-hover:scale-y-100"
      />
      {/* Spotlight that follows the cursor */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), rgba(201,168,120,0.28), transparent 70%)",
        }}
      />
      {/* Viewfinder corners */}
      {corners.map((c) => (
        <span
          key={c}
          aria-hidden
          className={`pointer-events-none absolute h-3 w-3 scale-75 border-gold opacity-0 transition duration-300 group-hover:scale-100 group-hover:opacity-100 ${c}`}
        />
      ))}

      <div className={`relative z-10 h-full ${featured ? "p-8 sm:p-10" : "p-6"}`}>
        <p className="mb-5 text-[11px] tracking-[0.3em] text-gold-deep transition-colors duration-500 group-hover:text-gold">
          {label}
        </p>
        <h3
          className={`transition-colors duration-500 group-hover:text-cream ${
            featured
              ? "text-2xl text-gold-deep group-hover:text-gold sm:text-3xl"
              : "text-xl text-espresso"
          }`}
        >
          {title}
        </h3>
        <p
          className={`mt-3 text-mocha transition-colors duration-500 group-hover:text-cream/80 ${
            featured ? "text-sm sm:text-base" : "text-sm"
          }`}
        >
          {description}
        </p>
        {href ? (
          <a
            href={href}
            className="mt-6 inline-block text-sm tracking-widest text-gold-deep transition-colors duration-500 after:absolute after:inset-0 after:content-[''] group-hover:text-gold focus-visible:underline"
          >
            {linkText} →
          </a>
        ) : null}
      </div>
    </motion.div>
  );
}
