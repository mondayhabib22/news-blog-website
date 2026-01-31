import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Media from "../components/Media";
import Article from "../components/Article";
import fbLogo from "../assets/icon-fb.png";
import insLogo from "../assets/icon-ins.png";
import twLogo from "../assets/icon-tw.png";
import yoLogo from "../assets/icon-yo.png";
import newsCard from "../assets/news_card.jpg";

gsap.registerPlugin(ScrollTrigger);

const Category = () => {
  const contentRef = useRef(null);

  useEffect(() => {
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 100 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          ease: "cubic.out",
          scrollTrigger: {
            trigger: contentRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        },
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <>
      <Header />
      <div
        ref={contentRef}
        className="min-h-full w-full p-8 md:p-16 bg-gray-100"
      >
        <div className="md:h-full w-full md:flex gap-6">
          {/* Left content (75% width) */}
          {/* Left container */}
          <div className="md:w-[799px] rounded-lg overflow-hidden bg-white px-4 py-5 md:px-6 md:py-6">
            {/* Navigation */}
            <div className="mb-4">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-semibold">Whats New</h2>
                {/* Optional placeholder for tabs/actions */}
              </div>
            </div>
            <div className="mb-6">
              <nav className="flex flex-wrap gap-3">
                {["Lifestyle", "Travel", "Fashion", "Sporty", "Technology"].map(
                  (t) => (
                    <a
                      key={t}
                      href="#"
                      className="px-3 py-1.5 rounded-full bg-gray-100 text-sm text-gray-700 hover:bg-gray-200"
                    >
                      {t}
                    </a>
                  ),
                )}
              </nav>
            </div>
            {/* Tab content: cards */}
            <div className="space-y-6">
              {/* Card row 1: two cards side by side on md+, stacked on small screens */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <Article />

                {/* Card 1 Right */}
              </div>
            </div>
            {/* end tab-content cards */}
          </div>
          {/* Right sidebar (25%) */}
          <div className="md:w-[369px] ">
            <div className="grid grid-cols-2 gap-2 bg-white p-6 rounded-[10px]">
              {/* social blocks */}

              <Media mediaLogo={fbLogo} />
              <Media mediaLogo={insLogo} />
              <Media mediaLogo={twLogo} />
              <Media mediaLogo={yoLogo} />
            </div>
            <div className="md:mt-12 w-[250px] m-auto">
              <img src={newsCard} alt="" className="hidden md:block" />
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Category;
