import React, { useRef, useEffect } from "react";
import { animateFadeInUp } from "../utils/gsapAnimations";

const FooterPost = ({ image }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) animateFadeInUp(ref.current, { duration: 0.7 });
  }, []);

  return (
    <div ref={ref} className="flex gap-3 mb-4 items-center">
      <img
        src={image}
        alt=""
        className="w-20 h-16 object-cover rounded shrink-0"
      />

      <div className="flex-1 flex flex-col justify-center">
        <p className="text-white mb-1 font-bold text-[14px]">
          Scarlett's disappointment at latest accolade.
        </p>
        <p className="text-gray-500 text-[12px]">Steven | 2 hours ago</p>
      </div>
    </div>
  );
};

export default FooterPost;
