import React, { useRef, useEffect } from "react";
import { animateFadeInUp } from "../utils/gsapAnimations";

const ContactInfo = ({ icon, paragName }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) animateFadeInUp(ref.current);
  }, []);

  return (
    <div
      ref={ref}
      className="text-[#8a8a8a] text-[16px] font-sans m-0 mb-10 flex items-center"
    >
      {icon}
      <div>{paragName}</div>
    </div>
  );
};

export default ContactInfo;
