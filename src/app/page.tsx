import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { About } from "@/components/sections/About";
import { Programs } from "@/components/sections/Programs";
import { Features } from "@/components/sections/Features";
import { VideoSlider } from "@/components/sections/VideoSlider";
import { ImageCarousel } from "@/components/sections/ImageCarousel";
import { Gallery } from "@/components/sections/Gallery";
import { NewsSection } from "@/components/sections/NewsSection";
import { CTA } from "@/components/sections/CTA";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        {/* 1. Hero — dark navy, full screen, stats bar */}
        <Hero />
        {/* 2. Marquee ticker — pink strip */}
        <Marquee />
        {/* 3. About — split layout */}
        <About />
        {/* 4. Programs — accordion */}
        <Programs />
        {/* 5. Features — icon cards */}
        <Features />
        {/* 6. Science & School Events — video slider */}
        <VideoSlider />
        {/* 7. Events at Baraem — image carousel */}
        <ImageCarousel />
        {/* 8. Life at Baraem — gallery grid */}
        <Gallery />
        {/* 9. News */}
        <NewsSection />
        {/* 10. CTA */}
        <CTA />
      </main>
      <Footer />
    </>
  );
}
