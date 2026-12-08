"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export function Hero({
  introFinished = true,
  videoSrc,
  imageSrc,
  logoSrc,
  hashtagSrc,
  onCanPlay,
}: {
  introFinished?: boolean;
  videoSrc?: string;
  imageSrc?: string;
  logoSrc?: string;
  hashtagSrc?: string;
  onCanPlay?: () => void;
}) {
  const [videoReady, setVideoReady] = useState(false);

  if (imageSrc) {
    return (
      <section className="relative min-h-[100vh] w-full overflow-hidden select-none bg-[#FFF5F5]">
        {/* Background Image */}
        <div className="absolute inset-0 w-full h-full z-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageSrc}
            alt=""
            className="w-full h-full object-cover absolute inset-0"
            style={{ objectPosition: "center" }}
          />
        </div>

        {/* Centered Logo with Zoom-In Animation */}
        {logoSrc && (
          <div className="absolute inset-0 z-[2] flex flex-col items-center justify-start pt-[34%] gap-3 pointer-events-none">
            <motion.img
              src={logoSrc}
              alt=""
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
              className="w-[68%] max-w-[320px] h-auto object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.25)]"
            />
            {hashtagSrc && (
              <motion.img
                src={hashtagSrc}
                alt=""
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="w-[48%] max-w-[220px] h-auto object-contain -mt-6 drop-shadow-[0_8px_24px_rgba(0,0,0,0.25)]"
              />
            )}
          </div>
        )}

        {/* Subtle bottom fade to blend with the next section */}
        <div className="absolute inset-x-0 bottom-0 h-20 z-[1] pointer-events-none bg-gradient-to-t from-[#FFF5F5] via-[#FFF5F5]/20 to-transparent" />
      </section>
    );
  }

  return (
    <section className="relative min-h-[100vh] w-full overflow-hidden select-none bg-[#FFF5F5]">
      {/* Background Video */}
      <motion.div className="absolute inset-0 w-full h-full z-0">
        <video
          src={
            videoSrc ||
            "https://media.dreamsinvite.com/client/templates/wedding/karan-weds-bhoomi/karan-weds-bhoomi-hero__1_.mp4"
          }
          autoPlay
          loop
          muted={true}
          playsInline={true}
          onCanPlay={() => {
            setVideoReady(true);
            if (onCanPlay) onCanPlay();
          }}
          className="w-full h-full object-cover transition-opacity duration-700 absolute inset-0"
          style={{ objectPosition: "center", opacity: videoReady ? 1 : 0 }}
        />
      </motion.div>

      {/* Subtle bottom fade to blend with the next section */}
      <div className="absolute inset-x-0 bottom-0 h-20 z-[1] pointer-events-none bg-gradient-to-t from-[#FFF5F5] via-[#FFF5F5]/20 to-transparent" />
    </section>
  );
}
