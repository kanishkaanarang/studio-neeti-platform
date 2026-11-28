"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { GalleryItem } from "@/data/gallery";

const tones = ["bg-sand", "bg-gold/30", "bg-coffee/70", "bg-mocha/50"];
// Fixed tilts in degrees, so the server and the browser render the same thing.
const tilts = [-3, 2, -1.5, 3, -2, 1.5, -3.5, 2.5];

export default function GalleryBoard({ items }: { items: GalleryItem[] }) {
  const boardRef = useRef<HTMLDivElement>(null);
  const [topId, setTopId] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <div ref={boardRef} className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
      {items.map((item, i) => {
        const tilt = tilts[i % tilts.length];
        return (
          <motion.figure
            key={item.id}
            drag
            dragConstraints={boardRef}
            dragElastic={0.15}
            dragMomentum={false}
            onDragStart={() => setTopId(item.id)}
            animate={{ rotate: tilt, boxShadow: "0 6px 14px rgba(23,12,13,0.2)" }}
            whileHover={reduceMotion ? undefined : { rotate: tilt + 3, scale: 1.04 }}
            whileDrag={
              reduceMotion
                ? undefined
                : { rotate: 0, scale: 1.08, boxShadow: "0 24px 40px rgba(23,12,13,0.35)" }
            }
            transition={{ type: "spring", stiffness: 260, damping: 10 }}
            style={{ zIndex: topId === item.id ? 20 : 1 }}
            className="cursor-grab select-none rounded-md bg-cream p-2 pb-8 active:cursor-grabbing"
          >
            <div className={`aspect-[4/5] overflow-hidden rounded-sm ${tones[i % tones.length]}`}>
              {item.url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.url}
                  alt={item.caption}
                  draggable={false}
                  loading="lazy"
                  className="pointer-events-none h-full w-full object-cover"
                />
              ) : null}
            </div>
          </motion.figure>
        );
      })}
    </div>
  );
}
