import React, { useRef, useEffect } from "react";
import { animateFadeInUp } from "../utils/gsapAnimations";

const Highlight = ({
  className,
  titleClassName,
  textSpacing = "mt-4 md:mt-8",
  paragraphSpacing = "mt-2 md:mt-4",
  tagColor = "bg-red-500",
  image,
}) => {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) animateFadeInUp(ref.current);
  }, []);

  return (
    <div ref={ref} className={`${className}  overflow-hidden relative`}>
      <div className="size-full">
        <img src={image} alt="good boy" className="w-full h-full" />
      </div>

      <div className="absolute bottom-0 left-0 p-3 md:p-6 bg-linear-to-b from-transparent to-black w-full">
        <span
          className={`py-1 font-medium uppercase px-2 rounded-md inline-block text-white text-[10px] ${tagColor}`}
        >
          Business
        </span>

        <div className={textSpacing}>
          <h2
            className={`${titleClassName} font-bold leading-tight text-gray-200 transition-colors duration-300 hover:text-red-500 cursor-pointer`}
          >
            Anna Lora stuns in white at the 2024 Met Gala
          </h2>
          <p className={`${paragraphSpacing} text-gray-300 text-xs`}>
            <em>by alice cloe</em>- 2019, may
          </p>
        </div>
      </div>
    </div>
  );
};

export default Highlight;
