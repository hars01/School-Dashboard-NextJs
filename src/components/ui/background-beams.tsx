"use client";
import Image from "next/image";
import React, { useState } from "react";
import {
  motion,
  useTransform,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";

export const AnimatedTooltip = ({
  items,
}: {
  items: {
    id: number;
    name: string;
    designation: string;
    image: string;
  }[];
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const springConfig = { stiffness: 100, damping: 5 };
  const x = useMotionValue(0); // going to set this value on mouse move
  // rotate the tooltip
  const rotate = useSpring(
    useTransform(x, [-100, 100], [-45, 45]),
    springConfig
  );
  // translate the tooltip
  const translateX = useSpring(
    useTransform(x, [-100, 100], [-50, 50]),
    springConfig
  );
  const handleMouseMove = (event: React.MouseEvent<HTMLImageElement>) => {
    const halfWidth = (event.target as HTMLElement).offsetWidth / 2;
    const rect = (event.target as HTMLElement).getBoundingClientRect();
    const offsetX = event.clientX - rect.left;
    x.set(offsetX - halfWidth);
  };

  return (
    <>
  {items.map((item) => (
        <div
          className="-mr-4  relative group"
          key={item.name}
          onMouseEnter={() => setHoveredIndex(item.id)}
          onMouseLeave={() => setHoveredIndex(null)}
        >
          <AnimatePresence mode="wait">
            {hoveredIndex === item.id && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.6 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    type: "spring",
                    stiffness: 260,
                    damping: 10,
                  },
                }}
                exit={{ opacity: 0, y: 20, scale: 0.6 }}
                style={{
                  translateX: translateX,
                  rotate: rotate,
                  whiteSpace: "nowrap",
                }}
                className="absolute -top-16 -left-1/2 translate-x-1/2 flex text-xs  flex-col items-center justify-center rounded-md bg-black z-50 shadow-xl px-4 py-2"
              >
                <div className="absolute inset-x-10 z-30 w-[20%] -bottom-px bg-gradient-to-r from-transparent via-emerald-500 to-transparent h-px " />
                <div className="absolute left-10 w-[40%] z-30 -bottom-px bg-gradient-to-r from-transparent via-sky-500 to-transparent h-px " />
                <div className="font-bold text-white relative z-30 text-base">
                  {item.name}
                </div>
                <div className="text-white text-xs">{item.designation}</div>
              </motion.div>
            )}
          </AnimatePresence>
          <Image
            onMouseMove={handleMouseMove}
            height={100}
            width={100}
            src={item.image}
            alt={item.name}
            className="object-cover !m-0 !p-0 object-top rounded-full h-14 w-14 border-2 group-hover:scale-105 group-hover:z-30 border-white  relative transition duration-500"
          />
        </div>
      ))}
    </>
  );
};

// Simple BackgroundBeams component: renders animated gradient beams for page backgrounds.
export const BackgroundBeams = ({
  className,
}: {
  className?: string;
}) => {
  return (
    <div
      aria-hidden
      className={
        (className ? className + " " : "") +
        "pointer-events-none overflow-hidden"
      }
    >
      {/* A few blurred gradient divs to simulate beams */}
      <div className="absolute -top-40 left-1/2 w-[120%] h-96 -translate-x-1/2 transform-gpu blur-3xl opacity-40 bg-gradient-to-r from-teal-400 via-sky-500 to-violet-500 animate-[pan_20s_linear_infinite]" />
      <div className="absolute top-1/4 right-1/3 w-96 h-72 transform-gpu rotate-12 blur-2xl opacity-30 bg-gradient-to-r from-pink-400 via-amber-300 to-yellow-300 animate-[pan_25s_linear_infinite]" />
      <div className="absolute bottom-0 left-0 w-[60%] h-56 transform-gpu -translate-x-1/4 blur-2xl opacity-20 bg-gradient-to-r from-indigo-400 via-fuchsia-400 to-rose-300 animate-[pan_30s_linear_infinite]" />
    </div>
  );
};