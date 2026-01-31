import news1 from "../assets/video/news1.mp4";
import news2 from "../assets/video/news2.mp4";
import news3 from "../assets/video/news3.mp4";
import NewsVideos from "../components/NewsVideos";
import React, { useRef, useEffect } from "react";
import { animateFadeInUp } from "../utils/gsapAnimations";

const Video = () => {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) animateFadeInUp(ref.current);
  }, []);

  return (
    <div ref={ref}>
      <div className="mt-15 px-10">
        <video src={news2} controls className="w-full h-auto" />
      </div>

      <div className="flex mt-2 gap-4 px-10">
        <NewsVideos video={news1} />
        <NewsVideos video={news2} />
        <NewsVideos video={news3} />
      </div>
    </div>
  );
};

export default Video;
