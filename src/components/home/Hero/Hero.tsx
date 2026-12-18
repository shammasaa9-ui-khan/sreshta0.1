"use client";

import { motion, Variants } from "framer-motion";
import { HeroContent, heroParagraphText } from "./HeroContent";
import { HeroActions } from "./HeroActions";
import { HeroImageSlider } from "./HeroImageSlider";
import { Container } from "../../common/Container";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.2 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 35 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.215, 0.61, 0.355, 1.0] },
    },
  };

  return (
    // REMOVED: bg-[#F8F5EF] so there is no solid color blocking the image
    <section className="relative w-full bg-[#F8F5EF] overflow-hidden pt-4 pb-10 lg:pt-0 lg:pb-0 lg:flex lg:items-center lg:min-h-[calc(100vh-90px)]">

      <Container>
        {/* Mobile Layout: Heading (2 lines) -> Image -> Paragraph -> Button */}
        <div className="block lg:hidden relative z-10 text-center">
          <HeroContent itemVariants={itemVariants} />
          <div className="-mt-2 mb-2 w-full">
            <HeroImageSlider itemVariants={itemVariants} />
          </div>
          <motion.p
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-sm leading-relaxed text-[#1F3D35]/80 text-justify"
          >
            {heroParagraphText.split(" ").map((word, index) => (
              <span
                key={index}
                className="inline-block overflow-hidden align-bottom pb-1"
              >
                <motion.span variants={itemVariants} className="inline-block">
                  {word}&nbsp;
                </motion.span>
              </span>
            ))}
          </motion.p>
          <HeroActions itemVariants={itemVariants} />
        </div>

        {/* Desktop Layout: 2-column side-by-side */}
        <div className="hidden lg:flex lg:flex-row lg:items-center lg:gap-12 relative z-10">
          <motion.div
            className="w-1/2 flex flex-col items-start text-left"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <HeroContent itemVariants={itemVariants} />
            <HeroActions itemVariants={itemVariants} />
          </motion.div>

          <motion.div
            className="w-1/2"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <HeroImageSlider itemVariants={itemVariants} />
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
