"use client";

import { motion, Variants } from "framer-motion";
import { HeroBackground } from "./HeroBackground";
import { HeroContent, heroParagraphText } from "./HeroContent";
import { HeroActions } from "./HeroActions";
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
    <section className="w-full">
      <div className="relative w-full overflow-hidden min-h-[68svh] sm:min-h-[70svh] flex items-start lg:items-center pt-20 sm:pt-24 pb-16 lg:pt-28 lg:pb-12 lg:min-h-screen">
        <HeroBackground />

        <Container>
          <motion.div
            className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left z-10 relative"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <HeroContent itemVariants={itemVariants} />
            <div className="hidden lg:block w-full">
              <HeroActions itemVariants={itemVariants} />
            </div>
          </motion.div>
        </Container>
      </div>

      {/* Mobile/tablet only: place the hero paragraph and button below the hero image */}
      <motion.div
        className="block lg:hidden bg-[#F8F5EF] py-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <Container>
          <p className="text-sm leading-relaxed text-[#1F3D35]/85 text-justify">
            {heroParagraphText}
          </p>
          <HeroActions itemVariants={itemVariants} />
        </Container>
      </motion.div>
    </section>
  );
}
