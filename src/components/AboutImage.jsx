import React, { useRef, useEffect } from "react";
import { animateFadeInUp } from "../utils/gsapAnimations";

function AboutImage({ image, textName }) {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) animateFadeInUp(ref.current);
  }, []);

  return (
    <div ref={ref} className="w-full h-[300px] md:h-[455px] border-2">
      <div className="h-full">
        <img
          src={image}
          alt="image1"
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>
      <div className="h-[20%] bg-white p-2 md:p-4 flex flex-col justify-center">
        <h3 className="text-[16px] md:text-[20px] font-bold">{textName}</h3>
        <p className="text-[12px] md:text-[14px] font-light text-[#ff2143]">
          UX Designer
        </p>
      </div>
    </div>
  );
}

export default AboutImage;
