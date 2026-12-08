"use client";

import { motion } from "framer-motion";

interface ItineraryItem {
  title: string;
  time: string;
  venue: string;
  icon?: string;
}

const DEFAULT_ICON = "/templates/wedding/karan-weds-bhoomi/ganesh-transparent.png";

interface ItineraryDay {
  day: string;
  dateLabel: string;
  items: ItineraryItem[];
  mapImage?: string;
}

const ITINERARY_DAYS: ItineraryDay[] = [
  {
    day: "Day 1",
    dateLabel: "Thursday, 17th December 2026",
    mapImage:
      "https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/map-1.webp",
    items: [
      {
        title: "Welcome & Check in Ceremony",
        time: "10:00 a.m. onwards",
        venue: "Entrance Trellis",
        icon: "https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/check-in-icon.webp",
      },
      { title: "Mandap Muharat", time: "11:15 a.m. onwards", venue: "Khazana Banquets" },
      {
        title: "Lunch",
        time: "12:30 p.m. onwards",
        venue: "Portico",
        icon: "https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/lunch-icon.webp",
      },
      {
        title: "Hi Tea",
        time: "4:30 p.m. onwards",
        venue: "D Centrum Buffe Area",
        icon: "https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/tea-icon.webp",
      },
      {
        title: "Rings & Rhythm",
        time: "6:30 p.m. onwards",
        venue: "Centrum",
        icon: "https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/rhythm-icon.webp",
      },
      {
        title: "Dinner",
        time: "8:00 p.m. onwards",
        venue: "Centrum",
        icon: "https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/dinner-icon.webp",
      },
      {
        title: "After Party",
        time: "11:00 p.m. onwards",
        venue: "Roxi",
        icon: "https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/party-icon.webp",
      },
    ],
  },
  {
    day: "Day 2",
    dateLabel: "Friday, 18th December 2026",
    mapImage:
      "https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/map-2.webp",
    items: [
      {
        title: "Breakfast",
        time: "8:00 a.m. – 10:00 a.m.",
        venue: "Food Court",
        icon: "https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/breakfast-icon.webp",
      },
      {
        title: "Pithi & Petals",
        time: "10:00 a.m. onwards",
        venue: "G Lawn",
        icon: "https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/petals-icon.webp",
      },
      {
        title: "Lunch",
        time: "12:30 p.m. onwards",
        venue: "Khazana Banquets",
        icon: "https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/lunch-icon.webp",
      },
      {
        title: "Hi Tea",
        time: "3:30 p.m. onwards",
        venue: "D Centrum Buffe Area",
        icon: "https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/tea-icon.webp",
      },
      {
        title: "Band Baaja Baarat",
        time: "6:30 p.m. onwards",
        venue: "Main Entrance",
        icon: "https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/baarat-icon.webp",
      },
      {
        title: "Garlands & Grace",
        time: "5:00 p.m. onwards",
        venue: "Centrum",
        icon: "https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/garlands-icon.webp",
      },
      {
        title: "Mangal Parinay",
        time: "6:00 p.m. onwards",
        venue: "Centrum",
        icon: "https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/mangalparinay-icon.webp",
      },
      {
        title: "Dinner",
        time: "8:00 p.m. onwards",
        venue: "Centrum",
        icon: "https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/dinner-icon.webp",
      },
    ],
  },
  {
    day: "Day 3",
    dateLabel: "Saturday, 19th December 2026",
    mapImage:
      "https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/map-3.webp",
    items: [
      {
        title: "Breakfast",
        time: "8:00 a.m. – 10:00 a.m.",
        venue: "Food Court",
        icon: "https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/breakfast-icon.webp",
      },
      {
        title: "Check-out with wondeful memories and amazing pictures",
        time: "10:00 a.m. onwards",
        venue: "Reception",
        icon: "https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/checkout-icon.webp",
      },
    ],
  },
];

export function ItinerarySchedule() {
  return (
    <section
      id="itinerary-section"
      className="relative z-10 pt-16 pb-6 px-4 sm:px-6 text-[#4A1D24] flex flex-col items-center justify-center overflow-hidden border-t border-[#B76E79]/20 bg-[#FFF5F5]"
    >
      <div className="w-full max-w-[460px] mx-auto flex flex-col items-center relative z-10 text-center">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mb-8 text-center"
        >
          <span className="text-[10px] tracking-[0.4em] uppercase font-bold text-[#B76E79] block">
            Celebration Schedule
          </span>

          <h2
            className="font-serif italic text-3xl sm:text-4xl text-[#4A1D24] font-bold mt-1 tracking-wide"
            style={{
              fontFamily: "'Playfair Display', serif",
              textShadow: "0 1px 3px rgba(255, 255, 255, 0.9)",
            }}
          >
            Itinerary
          </h2>

          <div className="flex items-center justify-center gap-2 my-2.5">
            <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-[#B76E79]/50" />
            <span className="text-xs text-[#C5A059]">✦</span>
            <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-[#B76E79]/50" />
          </div>
        </motion.div>

        {/* Day-wise Schedule */}
        {ITINERARY_DAYS.map((dayBlock, dIdx) => (
          <motion.div
            key={dayBlock.day}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: dIdx * 0.1 }}
            className="w-full mb-2 last:mb-0"
          >
            {/* Day Header */}
            <h3
              className="font-serif italic text-xl sm:text-2xl font-bold text-[#8E5B61] mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {dayBlock.day}: {dayBlock.dateLabel}
            </h3>

            {/* Vertical Timeline */}
            <div className="relative w-full">
              {/* Central Axis Line */}
              <div className="absolute left-1/2 -translate-x-1/2 top-1 bottom-1 w-[1.5px] bg-[#B76E79]/35 z-0" />

              <div className="flex flex-col gap-7 relative z-10">
                {dayBlock.items.map((item, idx) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: idx * 0.07 }}
                    className="relative w-full flex items-center"
                  >
                    {/* Left: Event Title */}
                    <div className="w-1/2 pr-4 text-right">
                      <span
                        className="font-serif italic text-sm sm:text-base font-bold text-[#8E5B61]"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {item.title}
                      </span>
                    </div>

                    {/* Center Icon */}
                    <div className="relative z-10 shrink-0 w-8 h-8 rounded-full border-2 border-[#B76E79]/40 bg-white shadow-xs overflow-hidden p-1">
                      <img
                        src={item.icon || DEFAULT_ICON}
                        alt=""
                        className="w-full h-full object-contain"
                      />
                    </div>

                    {/* Right: Time & Venue */}
                    <div className="w-1/2 pl-4 text-left">
                      <p className="text-xs sm:text-sm font-semibold text-[#4A1D24] leading-snug">
                        {item.time}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-[#4A1D24] leading-snug">
                        Venue: {item.venue}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Event Locations Map */}
            {dayBlock.mapImage && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="w-full mt-8"
              >
                <img
                  src={dayBlock.mapImage}
                  alt={`${dayBlock.day} event locations map`}
                  className="w-full h-auto"
                />
              </motion.div>
            )}

            {/* Ornamental Divider between Days */}
            {dIdx < ITINERARY_DAYS.length - 1 && (
              <div className="flex items-center justify-center gap-3 mt-10">
                <div className="w-16 h-[1px] bg-gradient-to-r from-transparent to-[#C5A059]/60" />
                <div className="w-2 h-2 rotate-45 border border-[#C5A059]/70 bg-[#FFF5F5]" />
                <span className="text-sm text-[#C5A059]">✦</span>
                <div className="w-2 h-2 rotate-45 border border-[#C5A059]/70 bg-[#FFF5F5]" />
                <div className="w-16 h-[1px] bg-gradient-to-l from-transparent to-[#C5A059]/60" />
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
