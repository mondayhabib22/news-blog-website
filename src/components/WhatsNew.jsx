import NewsSlider from "../features/NewsSlider";
import React, { useRef, useEffect, useState } from "react";
import { animateFadeInUp } from "../utils/gsapAnimations";

const WhatsNew = () => {
  const [currentNews, setCurrentNews] = useState("World");

  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) animateFadeInUp(ref.current);
  }, []);

  return (
    <section ref={ref} className="py-12 border px-6 md:px-8">
      <h2 className="text-[clamp(1.5rem,5vw,2rem)] font-bold text-red-500 text-center leading-tight">
        What's New
      </h2>

      <div className="w-fit mx-auto mt-4">
        <ul>
          {[
            "World",
            "Politics",
            "Business",
            "Technology",
            "Health",
            "Sports",
            "Entertainment",
            "Science",
          ].map((item) => (
            <li
              className={`inline-block mr-6 cursor-pointer ${
                currentNews === item
                  ? "text-red-500 font-bold"
                  : "text-gray-600"
              }`}
              key={item}
              onClick={() => setCurrentNews(item)}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 bg-white p-6 rounded-2xl shadow-lg border-4 border-gray-300/30 mx-auto">
        <div className="mb-6">
          <p className="text-sm leading-tight font-medium">{currentNews}</p>
        </div>

        {/* NEWS SLIDE */}
        <NewsSlider />
        {/* END OF NEWS SLIDE */}
      </div>
    </section>
  );
};

export default WhatsNew;
