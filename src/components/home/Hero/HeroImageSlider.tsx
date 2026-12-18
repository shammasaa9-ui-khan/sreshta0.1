"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, Variants } from "framer-motion";

const sliderImages = [
  {
    id: 1,
    src: "/images/hero/slide-1.webp",
    alt: "Authentic Ayurvedic Herbs and Therapies",
  },
  {
    id: 2,
    src: "/images/hero/building-slide-10.webp",
    alt: "Sreshta Multispeciality Ayurveda Clinic",
  },
  {
    id: 3,
    src: "/images/hero/slide-3.webp",
    alt: "Sreshta Expert Ayurvedic Doctors",
  },
];

interface HeroImageSliderProps {
  itemVariants: Variants;
}

export const HeroImageSlider = ({ itemVariants }: HeroImageSliderProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % sliderImages.length);
    }, 4500); // Transitions every 4.5 seconds

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      variants={itemVariants}
      className="relative w-full h-[210px] sm:h-[260px] md:h-130 lg:h-145 overflow-hidden group"
    >
      {/* Cinematic Wipe & Scale Loop */}
      <AnimatePresence initial={false}>
        <motion.div
          key={currentIndex}
          // The wipe starts from the right side, slightly zoomed in
          initial={{ clipPath: "inset(0 0 0 100%)", scale: 1.05 }}
          // It fully reveals the image and settles into its normal scale
          animate={{ clipPath: "inset(0 0 0 0)", scale: 1 }}
          // As it leaves, it wipes away towards the left
          exit={{ clipPath: "inset(0 100% 0 0)", scale: 1 }}
          transition={{
            duration: 1.2,
            ease: [0.77, 0, 0.175, 1], // A premium, snappy cubic-bezier easing
          }}
          className="absolute inset-0 w-full h-full z-0"
        >
          <Image
            src={sliderImages[currentIndex].src}
            alt={sliderImages[currentIndex].alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className={`object-contain ${
              sliderImages[currentIndex].id === 2
                ? "scale-90 lg:-translate-y-6 lg:[mask-image:linear-gradient(to_bottom,black_68%,transparent_80%)]"
                : sliderImages[currentIndex].id === 3
                  ? "[mask-image:linear-gradient(to_bottom,black_82%,transparent_96%)] lg:[mask-image:linear-gradient(to_bottom,black_55%,transparent_78%)]"
                  : ""
            }`}
            priority
          />
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
};
