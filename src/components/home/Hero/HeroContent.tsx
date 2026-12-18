"use client";

import { motion, Variants } from "framer-motion";

interface HeroContentProps {
  itemVariants: Variants;
}

export const heroParagraphText =
  "Sreshta Multispeciality Ayurveda Research & Therapeutics Pvt. Ltd. Classical Wisdom. Clinical Excellence. Compassionate Care. Sreshta brings authentic classical Ayurveda and modern clinical understanding together through specialized treatments, personalized therapies, preventive healthcare, rehabilitation, maternal care, and holistic wellness. With a commitment to research, clinical excellence, and compassionate care, we aim to restore balance, nurture health, and enhance quality of life.";

export const HeroContent = ({ itemVariants }: HeroContentProps) => {
  const paragraphText = heroParagraphText;

  return (
    <>
      {/* 1. Badge Animation */}
      <div className="overflow-hidden inline-block">
        <motion.span
          variants={itemVariants}
          // FIXED: Strictly left aligned
          className="mx-0 inline-flex rounded-xl border border-[#C9A86A]/40 bg-[#C9A86A]/5 
          px-3 py-1.5 text-[8px] tracking-widest
          md:px-4 md:py-2 md:text-xs md:tracking-[0.15em]
          font-bold text-[#C9A86A] uppercase backdrop-blur-md"
        >
          Trusted Ayurvedic Healthcare
        </motion.span>
      </div>

      {/* 2. Heading Animation (Line-by-Line with your custom mobile breaks) */}
      <h1 className="mt-2 mb-5 font-serif text-xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl leading-[1.3] md:leading-[1.12] text-[#1F3D35] tracking-tight text-center lg:text-left">
        <span className="inline-block overflow-hidden align-bottom pb-1 md:pb-2">
          <motion.span variants={itemVariants} className="inline-block">
            Sreshta
          </motion.span>
        </span>{" "}
        <span className="inline-block overflow-hidden align-bottom pb-1 md:pb-2">
          <motion.span variants={itemVariants} className="inline-block">
            Ayurvedic
          </motion.span>
        </span>{" "}
        <br className="block md:hidden" />
        <span className="inline-block overflow-hidden align-bottom pb-1 md:pb-2">
          <motion.span variants={itemVariants} className="inline-block">
            Way of
          </motion.span>
        </span>{" "}
        <span className="inline-block overflow-hidden align-bottom pb-1 md:pb-2">
          <motion.span variants={itemVariants} className="inline-block">
            Advanced
          </motion.span>
        </span>{" "}
        <span className="inline-block overflow-hidden align-bottom pb-1 md:pb-2">
          <motion.span variants={itemVariants} className="inline-block">
            Care
          </motion.span>
        </span>
      </h1>

      {/* 3. Paragraph Animation (Word-by-Word) */}
      {/* FIXED: Added "hidden md:block" to hide this paragraph on mobile phones */}
      <p className="hidden lg:block text-base sm:text-lg leading-relaxed text-[#1F3D35]/80 max-w-xl text-justify mx-0">
        {paragraphText.split(" ").map((word, index) => (
          <span
            key={index}
            className="inline-block overflow-hidden align-bottom pb-1"
          >
            <motion.span variants={itemVariants} className="inline-block">
              {word}&nbsp;
            </motion.span>
          </span>
        ))}
      </p>
    </>
  );
};
