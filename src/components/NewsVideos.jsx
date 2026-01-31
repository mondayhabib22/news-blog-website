import React, { useRef, useEffect } from "react";
import { animateFadeInUp } from "../utils/gsapAnimations";

const NewsVideos = ({ video }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) animateFadeInUp(ref.current);
  }, []);

  return (
    <div ref={ref}>
      <video src={video} controls className="w-full h-auto" />

      <p className="text-blue-400">London NEWS 2025</p>
    </div>
  );
};

export default NewsVideos;
