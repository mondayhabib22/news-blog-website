import React, { useEffect, useState, useRef } from "react";
import { animateFadeInUp } from "../utils/gsapAnimations";
import { newsCards } from "../constants";

const NewsSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % newsCards.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + newsCards.length) % newsCards.length);
  };

  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const getVisibleCards = () => {
    const visible = [];
    const cardsToShow = isMobile ? 1 : 3;
    for (let i = 0; i < cardsToShow; i++) {
      visible.push(newsCards[(currentSlide + i) % newsCards.length]);
    }
    return visible;
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % newsCards.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [newsCards.length]);

  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) animateFadeInUp(ref.current);
  }, []);
  return (
    <div ref={ref} className="relative">
      <div className="flex gap-6 overflow-hidden">
        {getVisibleCards().map((card) => (
          <div
            key={card.id}
            className={`${
              isMobile ? "w-full" : "w-1/3"
            } shrink-0 flex flex-col`}
          >
            <div className="w-full h-48 border rounded-lg overflow-hidden mb-4">
              <img
                className="w-full h-full object-cover"
                src={card.image}
                alt={card.title}
              />
            </div>
            <div className="flex-1 flex flex-col">
              <h3 className="font-bold text-gray-800 text-sm line-clamp-3">
                {card.title}
              </h3>
              <p className="text-gray-500 text-xs mt-3">
                by {card.author} {card.time}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={handlePrevSlide}
        className={`absolute top-1/3 -translate-y-1/2 bg-red-500 hover:bg-red-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-lg ${
          isMobile ? "left-0" : "left-0 -translate-x-12"
        }`}
      >
        &#10094;
      </button>
      <button
        onClick={handleNextSlide}
        className={`absolute top-1/3 -translate-y-1/2 bg-red-500 hover:bg-red-600 text-white rounded-full w-10 h-10 flex items-center justify-center font-bold text-lg ${
          isMobile ? "right-0" : "right-0 translate-x-12"
        }`}
      >
        &#10095;
      </button>

      {/* Dot Indicators */}
      <div className="flex justify-center gap-2 mt-6">
        {newsCards.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all ${
              index === currentSlide
                ? "bg-red-500 w-8"
                : "bg-gray-300 hover:bg-gray-400"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default NewsSlider;
