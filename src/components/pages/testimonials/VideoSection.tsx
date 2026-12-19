"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Play, ChevronLeft, ChevronRight, X } from "lucide-react";
import { Container } from "../../common/Container";

interface Video {
  id: string | number;
  youtubeId?: string;
  videoSrc?: string;
  thumbnail: string;
  name: string;
  location: string;
}

interface VideoCarouselSectionProps {
  videos: Video[];
}

export const VideoCarouselSection = ({ videos }: VideoCarouselSectionProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeVideoId, setActiveVideoId] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Reset to the first video whenever the passed videos array changes
  useEffect(() => {
    setActiveIndex(0);
  }, [videos]);

  const handleNext = () => {
    if (!videos || videos.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % videos.length);
  };

  const handlePrev = () => {
    if (!videos || videos.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + videos.length) % videos.length);
  };

  const openVideo = (youtubeId: string) => {
    setActiveVideoId(youtubeId);
    setIsModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeVideo = () => {
    setIsModalOpen(false);
    setActiveVideoId("");
    document.body.style.overflow = "unset";
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeVideo();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Return null if no videos exist to prevent rendering an empty section
  if (!videos || videos.length === 0) {
    return null;
  }

  return (
    <>
      <section
        id="video-stories"
        className="py-20 lg:py-28 bg-[#F9F6F0] overflow-hidden relative"
      >
        <Container>
          <div className="text-center mb-10">
            <span className="text-xs md:text-sm font-semibold uppercase tracking-[0.2em] text-[#C9A86A] mb-3 block">
              Featured Stories
            </span>
            <h2 className="text-4xl md:text-5xl font-serif text-gray-900 font-normal">
              Stories of successful recovery
            </h2>
          </div>

          <div className="relative h-[300px] md:h-[450px] flex items-center justify-center w-full max-w-6xl mx-auto">
            {videos.map((video, index) => {
              let relativeIndex = (index - activeIndex) % videos.length;
              if (relativeIndex < 0) relativeIndex += videos.length;
              if (relativeIndex > Math.floor(videos.length / 2)) {
                relativeIndex -= videos.length;
              }

              // Calculate animations based on position
              const isActive = relativeIndex === 0;
              const isSide = Math.abs(relativeIndex) === 1;
              const isFarSide = Math.abs(relativeIndex) === 2;

              let scale = isActive ? 1 : isSide ? 0.75 : isFarSide ? 0.55 : 0;
              let x = isActive
                ? 0
                : isSide
                  ? relativeIndex > 0
                    ? 220
                    : -220
                  : relativeIndex > 0
                    ? 380
                    : -380;
              let opacity = isActive ? 1 : isSide ? 0.8 : isFarSide ? 0.5 : 0;
              let zIndex = isActive ? 20 : isSide ? 15 : 10;
              let filter = isActive
                ? "brightness(100%)"
                : isSide
                  ? "brightness(70%)"
                  : "brightness(40%)";

              if (typeof window !== "undefined" && window.innerWidth < 768) {
                x *= 0.4;
              }

              return (
                <motion.div
                  key={video.id}
                  animate={{ scale, x, opacity, zIndex, filter }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="absolute w-[240px] h-[240px] md:w-[350px] md:h-[350px] rounded-3xl overflow-hidden cursor-pointer shadow-xl"
                  onClick={() => {
                    if (isActive) openVideo(video.videoSrc || video.youtubeId || "");
                    else if (relativeIndex > 0) handleNext();
                    else handlePrev();
                  }}
                >
                  <Image
                    src={video.thumbnail}
                    alt={video.name}
                    fill
                    className="object-cover scale-[1.85]"
                  />
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 flex items-center justify-center bg-black/10"
                    >
                      <div className="w-16 h-16 md:w-20 md:h-20 flex items-center justify-center bg-white/20 backdrop-blur-sm rounded-full">
                        <Play className="w-8 h-8 md:w-10 md:h-10 text-white fill-white ml-2" />
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              );
            })}
          </div>

          <div className="flex items-center justify-center mt-12 gap-8 md:gap-16">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-gray-400 text-gray-600 hover:border-[#2F5D50] hover:text-[#2F5D50] flex items-center justify-center"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="text-center min-w-[200px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                >
                  <h3 className="text-xl md:text-2xl font-serif text-gray-900 mb-1">
                    {videos[activeIndex].name}
                  </h3>
                  <p className="text-sm font-medium text-gray-500 uppercase tracking-widest">
                    {videos[activeIndex].location}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-gray-400 text-gray-600 hover:border-[#2F5D50] hover:text-[#2F5D50] flex items-center justify-center"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </Container>
      </section>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {isModalOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/90 p-0 md:p-4"
                onClick={closeVideo}
              >
                <button
                  onClick={closeVideo}
                  className="absolute top-4 right-4 md:top-6 md:right-6 z-20 rounded-full bg-black/50 p-1.5 text-white/90 hover:text-white"
                >
                  <X className="w-8 h-8 md:w-10 md:h-10" />
                </button>
                <div
                  className={`relative w-full bg-black overflow-hidden shadow-2xl ${
                    !activeVideoId.startsWith("/")
                      ? "h-[100dvh] md:h-auto md:max-w-5xl md:aspect-video md:rounded-xl"
                      : "max-w-5xl aspect-video rounded-xl"
                  }`}
                  onClick={(e) => e.stopPropagation()}
                >
                  {activeVideoId.startsWith("/") ? (
                    <video
                      src={activeVideoId}
                      controls
                      autoPlay
                      playsInline
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <iframe
                      src={`https://www.youtube.com/embed/${activeVideoId}?autoplay=1&playsinline=1&rel=0`}
                      className="w-full h-full border-0"
                      allowFullScreen
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    />
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
};
