import FooterPost from "./FooterPost";
import bodyCard2 from "../assets/images/gallery/body_card2.png";
import footerPost2 from "../assets/images/footer/footer_post2.png";
import footerPost3 from "../assets/images/footer/footer_post3.png";
import trending1 from "../assets/images/footer/tranding1.png";

import React, { useRef, useEffect } from "react";
import { animateFadeInUp } from "../utils/gsapAnimations";

const Footer = () => {
  const ref = useRef(null);

  useEffect(() => {
    if (ref.current) animateFadeInUp(ref.current);
  }, []);

  return (
    <>
      <div
        ref={ref}
        className="md:flex justify-between mt-20 p-[120px_80px] bg-slate-950 space-y-8 md:space-y-0"
      >
        <div>
          <div>
            <h1 className="p-4">
              <span className="text-red-500 font-bold">ALLURE</span>
              <span className="font-bold text-white"> NEWS</span>
            </h1>

            <p className="text-gray-500">
              Lorem ipsum dolor sit amet consectetur <br />
              adipisicing elit. Vitae, quae
            </p>
          </div>

          <div className="mt-20">
            <p className="text-gray-500 w-[280px]">
              198 West 21th Street, Suite 721 Lagos State. Lorem ipsum dolor sit
              amet, consectetur adipisicing
            </p>

            <p className="text-gray-500">Phone: +234 8070810755</p>
          </div>
        </div>

        <div className="flex flex-col justify-between space-y-6">
          <p className="text-white font-bold text-2xl">Popular post</p>

          <FooterPost image={footerPost2} />
          <FooterPost image={footerPost3} />
          <FooterPost image={trending1} />
        </div>

        <div>
          <img src={bodyCard2} alt="" />
        </div>
      </div>

      <div className="bg-black text-center py-6 font-bold">
        <p className="text-white">Copyright ©2025 All rights reserved</p>
      </div>
    </>
  );
};

export default Footer;
