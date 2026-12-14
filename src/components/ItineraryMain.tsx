"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import "./styles.css";

import { Hero } from "./invitation/Hero";
import { ItineraryTitle } from "./invitation/ItineraryTitle";
import { ItinerarySchedule } from "./invitation/ItinerarySchedule";

import leaf from "@/assets/leaf.png";

import { MusicPlayer, type MusicPlayerHandle } from "./invitation/MusicPlayer";
import { RainBackground } from "./invitation/RainBackground";

const HERO_IMAGE =
  "https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/itinerary-hero.webp";
const HERO_LOGO =
  "https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/logo.webp";
const HERO_HASHTAG =
  "https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/hastgae.webp";
const ITINERARY_MUSIC_URL =
  "https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/itinerary.mp3";

export default function ItineraryMain() {
  const [mounted, setMounted] = useState(false);
  const musicPlayerRef = useRef<MusicPlayerHandle | null>(null);

  const [showScrollDown, setShowScrollDown] = useState(false);
  const footerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setMounted(true);
    const img = new globalThis.Image();
    img.src = leaf.src;
  }, []);

  useEffect(() => {
    if (!mounted || !footerRef.current) return;

    setShowScrollDown(true);

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Hide scroll down icon when footer comes into view
        setShowScrollDown(!entry.isIntersecting);
      },
      { threshold: 0.08 }
    );

    observer.observe(footerRef.current);

    return () => observer.disconnect();
  }, [mounted]);

  const handleScrollDown = () => {
    window.scrollBy({ top: window.innerHeight * 0.8, behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen w-full bg-[#FFF5F5] flex justify-center selection:bg-[#B76E79]/20 selection:text-[#8E5B61]">
      <style dangerouslySetInnerHTML={{
        __html: `
        html, body {
          scroll-behavior: smooth !important;
        }
      `}} />

      {/* Desktop background raining animation */}
      <div className="fixed inset-0 pointer-events-none z-0 hidden sm:block">
        <RainBackground />
      </div>

      {/* Centered Mobile Viewport Column */}
      <main
        className="relative w-full max-w-[430px] min-h-screen bg-[#FFF5F5] text-[#4A4A4A] shadow-[0_0_50px_rgba(183,110,121,0.06)] sm:border-x sm:border-[#B76E79]/20 overflow-x-hidden z-10 flex flex-col"
      >
        {mounted && (
          <div className="relative z-10 w-full">
            {/* Background Music Player */}
            <MusicPlayer ref={musicPlayerRef} isOpened={true} showToggle musicUrl={ITINERARY_MUSIC_URL} />

            {/* Sticky Scroll Down Indicator until Footer */}
            <AnimatePresence>
              {showScrollDown && (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 15 }}
                  transition={{ duration: 0.3 }}
                  onClick={handleScrollDown}
                  className="fixed bottom-6 left-1/2 -translate-x-1/2 z-30 flex flex-col items-center cursor-pointer active:scale-90 transition-transform select-none"
                  title="Scroll down"
                  aria-label="Scroll down"
                >
                  <motion.div
                    animate={{ y: [0, 5, 0] }}
                    transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
                    className="w-10 h-10 rounded-full bg-black/45 backdrop-blur-md flex items-center justify-center border border-white/40 text-white shadow-[0_4px_16px_rgba(0,0,0,0.35)] hover:bg-black/60 transition-colors"
                  >
                    <ChevronDown size={22} strokeWidth={2.5} />
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Ambient mobile background particle rain */}
            <div className="fixed inset-y-0 w-full max-w-[430px] pointer-events-none z-0 left-1/2 -translate-x-1/2">
              <RainBackground />
            </div>

            {/* 1. Hero */}
            <div className="w-full relative">
              <Hero imageSrc={HERO_IMAGE} logoSrc={HERO_LOGO} hashtagSrc={HERO_HASHTAG} />
            </div>

            {/* 2. Itinerary Title */}
            <ItineraryTitle
              backgroundImage={HERO_IMAGE}
              coupleName="Karan & Bhoomi"
              dateRange="17th – 19th December 2026"
              venueLines={["Discover Resorts,", "Karjat"]}
            />

            {/* 3. Itinerary Schedule */}
            <ItinerarySchedule />

            {/* 4. Elegant Footer / Closing */}
            <section
              ref={footerRef}
              className="relative z-10 w-full min-h-[680px] sm:min-h-[720px] flex flex-col justify-between text-center overflow-hidden"
              style={{
                backgroundImage: `url("https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/footer.png")`,
                backgroundSize: "cover",
                backgroundPosition: "top center",
                backgroundRepeat: "no-repeat",
              }}
            >
              {/* Soft Shading Transition from Itinerary Section into Footer */}
              <div className="absolute top-0 inset-x-0 h-28 sm:h-36 z-[1] pointer-events-none bg-gradient-to-b from-[#FFF5F5] via-[#FFF5F5]/50 to-transparent" />

              {/* Top Text Content (Centered in the open sunset sky) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.0, ease: "easeOut" }}
                className="relative z-10 w-full max-w-[340px] mx-auto pt-16 sm:pt-24 px-6 flex flex-col items-center"
              >
                <h2
                  className="font-display italic text-2xl sm:text-4xl whitespace-nowrap text-[#5C1D26] drop-shadow-[0_2px_6px_rgba(255,255,255,0.9)]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  Dear Family &amp; Friends
                </h2>

                <div className="w-20 h-[1.5px] bg-[#C5A059]/50 mx-auto my-3" />

                <div className="flex flex-col gap-3 max-w-[260px] sm:max-w-[290px] mx-auto text-[#4A2027] font-serif italic text-xs sm:text-[13px] leading-relaxed drop-shadow-[0_1px_3px_rgba(255,255,255,0.9)]">
                  <p>
                    A little guide to help you plan your rest, your outfits, and your energy across the celebrations. Think of this as your heads-up for when to nap, when to dress up, and when to leave your sensible shoes by the door. Some events are lively and high-energy, while others are meant for unhurried catch-ups over good food and conversation. Dip into as much or as little as suits your mood, and jump in wherever the music pulls you.
                  </p>
                </div>

                <div
                  className="flex flex-col items-center font-serif italic text-xl sm:text-2xl text-[#5C1D26] font-bold mt-2 drop-shadow-[0_2px_6px_rgba(255,255,255,0.9)]"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  <span>Lots of Love,</span>
                  <span>Rokhana &amp; Sundrani Family</span>
                </div>

                {/* <p className="mt-2 text-[#4A2027] font-serif italic text-xs sm:text-[13px] leading-relaxed drop-shadow-[0_1px_3px_rgba(255,255,255,0.9)]">
                  P.S. Share the love! Please use <span className="font-bold text-[#8E5B61]">#BKomeOne{"∞︎"}</span> as you post pictures on social media, we would love to see your happy faces!
                </p> */}
              </motion.div>

              {/* Bottom Details Pill */}
              <div className="relative z-10 w-full px-4 pb-4 pt-6 mt-auto">
                <div className="bg-white/75 backdrop-blur-xs border border-white/60 shadow-[0_4px_20px_rgba(0,0,0,0.06)] rounded-2xl py-2.5 px-3 max-w-[340px] mx-auto flex flex-col items-center">
                  <p className="text-[#8E5B61] text-[9px] uppercase tracking-[0.25em] font-bold">
                    Made with ❤️ by Dreams Invite
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
