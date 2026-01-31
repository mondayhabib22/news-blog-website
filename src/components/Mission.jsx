import React, { useRef, useEffect } from "react";
import { animateFadeInUp } from "../utils/gsapAnimations";

function Mission({ headName }) {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) animateFadeInUp(ref.current);
  }, []);

  return (
    <div ref={ref} className="space-y-4">
      {headName}
      <div className="space-y-3 text-sm sm:text-base md:text-lg text-[#464d65] leading-relaxed">
        <p>
          Consectetur adimod tempor ididunt udfgt labore et dolore magna aliqua.
          Quis ipsum suspendisces gravida. Risus commodo viverra sed do eiusmod
          tempor incididunt ut labore et dolore magna aliqua. Maecenas accumsan
          lacus vel facilisis.
        </p>
        <p>
          Risus commodo viverra sed do eiusmod tempor incididunt ut labore et
          dolore magna aliqua. Maecenas accumsan lacus vel facilisis.
        </p>
      </div>
    </div>
  );
}

export default Mission;
