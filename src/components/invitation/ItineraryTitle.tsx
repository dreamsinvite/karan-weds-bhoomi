"use client";

import { motion } from "framer-motion";

interface ItineraryTitleProps {
  backgroundImage: string;
  coupleName: string;
  dateRange: string;
  venueLines: string[];
}

export function ItineraryTitle({ backgroundImage, coupleName, dateRange, venueLines }: ItineraryTitleProps) {
  return (
    <section className="relative min-h-[100vh] w-full overflow-hidden select-none bg-[#FFF5F5] flex items-center justify-center">
      {/* Background Image (same as Hero) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={backgroundImage}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: "center" }}
      />

      {/* Soft shading at the seam where the Hero transitions into this section */}
      <div className="absolute top-0 inset-x-0 h-24 sm:h-32 z-[1] pointer-events-none bg-gradient-to-b from-black/30 via-black/8 to-transparent" />

      {/* Soft shading at the seam where this section transitions into the next */}
      <div className="absolute bottom-0 inset-x-0 h-28 sm:h-36 z-[1] pointer-events-none bg-gradient-to-t from-[#FFF5F5] via-[#FFF5F5]/40 to-transparent" />

      {/* Centered Content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.0, ease: "easeOut" }}
        className="relative z-10 w-full max-w-[340px] mx-auto px-6 flex flex-col items-center text-center -mt-28 sm:-mt-36"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/templates/wedding/karan-weds-bhoomi/ganesh-transparent.png"
          alt="Lord Ganesha"
          className="w-10 h-10 sm:w-12 sm:h-12 object-contain drop-shadow-[0_2px_6px_rgba(255,255,255,0.9)] mb-2"
        />

        <h2
          className="font-display italic text-3xl sm:text-4xl font-bold text-[#5C1D26] drop-shadow-[0_2px_6px_rgba(255,255,255,0.9)]"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Wedding Itinerary
        </h2>

        <span className="text-xs sm:text-sm uppercase tracking-[0.35em] font-bold text-[#8E5B61] mt-3 drop-shadow-[0_1px_2px_rgba(255,255,255,0.8)]">
          Of
        </span>

        <h3
          className="font-serif italic text-2xl sm:text-3xl font-bold text-[#5C1D26] mt-2 drop-shadow-[0_2px_6px_rgba(255,255,255,0.9)]"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {coupleName}
        </h3>

        <div className="w-20 h-[1.5px] bg-[#C5A059]/50 mx-auto my-5" />

        <p className="text-sm sm:text-base font-semibold italic text-[#4A2027] drop-shadow-[0_1px_3px_rgba(255,255,255,0.9)]">
          {dateRange}
        </p>
        {venueLines.map((line, i) => (
          <p
            key={i}
            className="text-sm sm:text-base font-semibold italic text-[#4A2027] drop-shadow-[0_1px_3px_rgba(255,255,255,0.9)]"
          >
            {line}
          </p>
        ))}
      </motion.div>
    </section>
  );
}
