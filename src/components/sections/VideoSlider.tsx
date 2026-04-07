"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Section } from "@/components/ui/section";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { ChevronLeft, ChevronRight, Play, Pause, Volume2, VolumeX } from "lucide-react";

const slides = [
  {
    src: "/videos/video-1.mp4",
    title: "Science Lab Activities",
    desc: "Students perform experiments to understand science",
  },
  {
    src: "/videos/video-2.mp4",
    title: "Teachers Day",
    desc: "Celebrating teachers for their guidance and dedication",
  },
  {
    src: "/videos/video-3.mp4",
    title: "2D and 3D Shapes",
    desc: "Understanding the properties of 2D and 3D shapes",
  },
];

export function VideoSlider() {
  const [current, setCurrent] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const showSlide = useCallback((index: number) => {
    // pause and reset all
    videoRefs.current.forEach((v) => {
      if (v) { 
        v.pause(); 
        v.currentTime = 0; 
      }
    });
    setProgress(0);
    setCurrent(index);
    setIsPlaying(true);
  }, []);

  // play the active video whenever current changes
  useEffect(() => {
    const v = videoRefs.current[current];
    if (v) {
      if (isPlaying) {
        v.play().catch(() => setIsPlaying(false));
      } else {
        v.pause();
      }
    }
  }, [current, isPlaying]);

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsPlaying(!isPlaying);
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMuted(!isMuted);
  };

  const handleTimeUpdate = () => {
    const v = videoRefs.current[current];
    if (v) {
      const currentProgress = (v.currentTime / v.duration) * 100;
      setProgress(currentProgress || 0);
    }
  };

  const prev = (e?: React.SyntheticEvent) => {
    e?.stopPropagation();
    showSlide((current - 1 + slides.length) % slides.length);
  };

  const next = (e?: React.SyntheticEvent) => {
    e?.stopPropagation();
    showSlide((current + 1) % slides.length);
  };

  return (
    <Section className="bg-gradient-to-b from-transparent to-[var(--brand-primary)]/5 pb-24 pt-16">
      <Container>
        {/* Section header */}
        <div className="mb-14 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-4 flex items-center justify-center gap-3"
          >
            <span className="h-[2px] w-8 rounded-full bg-[var(--brand-secondary)]" />
            <span className="text-[13px] font-bold uppercase tracking-[0.2em] text-[var(--brand-secondary)]">
              School Events
            </span>
            <span className="h-[2px] w-8 rounded-full bg-[var(--brand-secondary)]" />
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <Heading as="h2" className="mb-4 text-4xl font-extrabold tracking-tight text-[var(--brand-primary)] md:text-5xl">
              Science &amp; Highlights
            </Heading>
            <Text muted className="mx-auto max-w-lg text-lg leading-relaxed">
              Experience the vibrant life at Baraem through our engaging science experiments, joyous celebrations, and dynamic school activities.
            </Text>
          </motion.div>
        </div>

        {/* Slider */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative mx-auto max-w-5xl"
        >
          {/* Main Video Container */}
          <div 
            className="group relative overflow-hidden rounded-[2rem] bg-black shadow-2xl shadow-[var(--brand-primary)]/10 ring-1 ring-white/10"
            onClick={togglePlay}
          >
            <div className="relative aspect-video w-full bg-black/80">
              {/* Pre-render all videos for seamless loading and transitions */}
              {slides.map((slide, index) => (
                <video
                  key={index}
                  ref={(el) => { videoRefs.current[index] = el; }}
                  src={slide.src}
                  muted={isMuted}
                  playsInline
                  autoPlay={index === current}
                  preload="auto"
                  onEnded={index === current ? next : undefined}
                  onTimeUpdate={index === current ? handleTimeUpdate : undefined}
                  className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
                    index === current ? "opacity-100 z-10" : "opacity-0 z-0"
                  }`}
                />
              ))}
              
              {/* Gradient Overlay (always visible) */}
              <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 pointer-events-none" />
              
              {/* Dynamic Text Overlay */}
              <div className="absolute inset-0 z-30 flex flex-col justify-end p-6 md:p-10 pointer-events-none">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5 }}
                    className="max-w-2xl"
                  >
                    <span className="mb-3 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                      Featured Event
                    </span>
                    <h3 className="mb-2 text-3xl font-bold text-white drop-shadow-lg md:text-5xl">
                      {slides[current].title}
                    </h3>
                    <p className="text-base text-gray-200 drop-shadow md:text-xl">
                      {slides[current].desc}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Play/Pause Center Indicator (shows briefly on hover) */}
            <div className="absolute inset-0 m-auto flex h-20 w-20 items-center justify-center rounded-full bg-black/40 text-white opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 scale-90 group-hover:scale-100 pointer-events-none">
              {isPlaying ? <Pause size={32} /> : <Play size={32} className="ml-2" />}
            </div>

            {/* Controls Overlay */}
            <div className="absolute right-6 top-6 z-10 flex gap-3">
              <button
                onClick={toggleMute}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-black/30 text-white backdrop-blur-md transition-all hover:bg-white/20 hover:scale-105"
                aria-label={isMuted ? "Unmute" : "Mute"}
              >
                {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
              </button>
            </div>

            {/* Navigation Arrows */}
            <button
              onClick={prev}
              className="absolute left-4 top-1/2 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-black/30 text-white opacity-0 backdrop-blur-md transition-all duration-300 hover:bg-[var(--brand-secondary)] hover:text-white group-hover:opacity-100 hover:scale-110"
              aria-label="Previous video"
            >
              <ChevronLeft size={28} />
            </button>
            <button
              onClick={next}
              className="absolute right-4 top-1/2 -translate-y-1/2 flex h-14 w-14 items-center justify-center rounded-full border border-white/10 bg-black/30 text-white opacity-0 backdrop-blur-md transition-all duration-300 hover:bg-[var(--brand-secondary)] hover:text-white group-hover:opacity-100 hover:scale-110"
              aria-label="Next video"
            >
              <ChevronRight size={28} />
            </button>

            {/* Progress Bar Container */}
            <div className="absolute bottom-0 left-0 h-1.5 w-full bg-white/20 backdrop-blur-sm pointer-events-none">
              <motion.div 
                className="h-full bg-[var(--brand-secondary)]" 
                style={{ width: `${progress}%` }}
                layout
              />
            </div>
          </div>

          {/* Interactive Thumbnails / Dots below */}
          <div className="mt-8 flex flex-wrap justify-center gap-3 md:gap-4">
            {slides.map((slide, i) => (
              <button
                key={i}
                onClick={() => showSlide(i)}
                className={`group relative flex h-2 rounded-full transition-all duration-500 overflow-hidden ${
                  i === current
                    ? "w-16 bg-[var(--brand-secondary)] shadow-lg shadow-[var(--brand-secondary)]/30"
                    : "w-8 bg-gray-300 hover:bg-gray-400 hover:w-12 dark:bg-gray-700"
                }`}
                aria-label={`Go to ${slide.title}`}
              />
            ))}
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
