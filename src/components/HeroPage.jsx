import React, { useEffect, useState, useRef } from "react";
import gsap from "gsap";
import Highlight from "../components/Highlight";

// trending images (used for rotation in the main highlight)
import trendingTop2 from "../assets/images/trending/trending_top2.jpg";
import trendingTop03 from "../assets/images/trending/trending_top03.jpg";
import trendingTop1 from "../assets/images/trending/trending_top.jpg";

// highlight images for the two smaller highlight components
import highlightImg1 from "../assets/images/trending/highlight-1.jpg";
import highlightImg2 from "../assets/images/trending/highlight-2.jpg";

const HeroPage = () => {
  const trendingImages = [trendingTop2, trendingTop03, trendingTop1];
  const [currentTrendingIndex, setCurrentTrendingIndex] = useState(0);
  const mainHighlightRef = useRef(null);
  const smallHighlightsRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => {
      setCurrentTrendingIndex((i) => (i + 1) % trendingImages.length);
    }, 4000);
    return () => clearInterval(id);
  });

  // GSAP animations on mount
  useEffect(() => {
    const tl = gsap.timeline();

    // Fade in main highlight with smooth cubic easing
    tl.fromTo(
      mainHighlightRef.current,
      { opacity: 0, y: 50, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 1.0, ease: "cubic.out" },
      0
    );

    // Stagger fade in small highlights with smooth easing
    tl.fromTo(
      smallHighlightsRef.current?.children || [],
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 0.9, ease: "cubic.out", stagger: 0.25 },
      0.3
    );
  }, []);

  return (
    <section className="py-10 px-6 md:px-8 min-h-screen">
      <div className="grid grid-cols-1 md:grid-cols-3 max-screen gap-x-8 space-y-8 md:space-y-0">
        <div
          ref={mainHighlightRef}
          className="h-[400px] md:h-[500px] col-span-1 md:col-span-2"
        >
          <Highlight
            image={trendingImages[currentTrendingIndex]}
            className="h-full rounded-2xl"
            titleClassName="text-sm md:text-[clamp(1.2rem,5vw,2.5rem)] md:pr-20"
          />
        </div>
        <div
          ref={smallHighlightsRef}
          className="min-h-[200px] md:min-h-[500px] flex flex-row md:flex-col gap-4 md:gap-8"
        >
          <Highlight
            image={highlightImg1}
            className="w-1/2 md:w-full h-[200px] md:h-1/2 rounded-xl"
            titleClassName="text-sm md:text-xl"
            textSpacing="mt-2"
            paragraphSpacing="mt-1"
            tagColor="bg-blue-500"
          />
          <Highlight
            image={highlightImg2}
            className="w-1/2 md:w-full h-[200px] md:h-1/2 rounded-xl"
            titleClassName="text-sm md:text-xl"
            textSpacing="mt-2"
            paragraphSpacing="mt-1"
            tagColor="bg-green-500"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroPage;
