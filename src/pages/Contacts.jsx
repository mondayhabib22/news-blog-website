import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaHouse, FaTablet } from "react-icons/fa6";
import Header from "../components/Header";
import ContactInfo from "../components/ContactInfo";
import { FaMailBulk } from "react-icons/fa";
import Footer from "../components/Footer";

gsap.registerPlugin(ScrollTrigger);

const Contacts = () => {
  const titleRef = useRef(null);
  const formRef = useRef(null);
  const contactInfoRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // Animate title with smooth entrance
    if (titleRef.current) {
      tl.fromTo(
        titleRef.current,
        { opacity: 0, y: -50 },
        { opacity: 1, y: 0, duration: 0.8, ease: "cubic.out" },
        0
      );
    }

    // Animate form on scroll with smooth slide
    if (formRef.current) {
      gsap.fromTo(
        formRef.current,
        { opacity: 0, x: -100 },
        {
          opacity: 1,
          x: 0,
          duration: 1.0,
          ease: "cubic.out",
          scrollTrigger: {
            trigger: formRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    // Animate contact info on scroll with smooth slide
    if (contactInfoRef.current) {
      gsap.fromTo(
        contactInfoRef.current,
        { opacity: 0, x: 100 },
        {
          opacity: 1,
          x: 0,
          duration: 1.0,
          ease: "cubic.out",
          scrollTrigger: {
            trigger: contactInfoRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <>
      <Header />
      <div className="p-[0_80px] md:p-[0_35px]">
        <h3
          ref={titleRef}
          className="text-[#051441] text-[27px] font-sans m-[0_0_20px_0] font-bold mt-6"
        >
          Get in Touch
        </h3>
        <div className="md:flex justify-between">
          <form ref={formRef} className="max-w-[799px] w-full" action="">
            <div className="mb-12">
              <textarea
                className="w-full h-48 p-3 resize-none bg-transparent outline-none border border-rose-200"
                placeholder="Enter Message"
                required
              ></textarea>
            </div>

            <div className="flex gap-6 mb-12">
              <input
                className="flex-1 p-3 border border-rose-200 bg-transparent outline-none"
                type="text"
                placeholder="Enter your name"
                required
              />
              <input
                className="flex-1 p-3 border border-rose-200 bg-transparent outline-none"
                type="email"
                placeholder="Enter email address"
                required
              />
            </div>

            <div className="mb-12">
              <input
                className="w-full p-3 border border-rose-200 bg-transparent outline-none"
                type="text"
                placeholder="Enter Subject"
                required
              />
            </div>

            <button className="w-full text-sm font-medium text-[#ff2143] border hover:text-white hover:bg-[#ff2143] py-4 cursor-pointer transition-all duration-300">
              SEND
            </button>
          </form>

          <div ref={contactInfoRef} className="max-w-[280px]">
            <h4 className="text-[] text-[20px] font-sans m-[40px_0_20px_0] font-bold">
              Contact Info
            </h4>
            <ContactInfo
              icon={<FaHouse className="inline-block mr-2 size-8" />}
              paragName={
                <p className="text-[#2a2a2a] font-medium">
                  Buttonwood, California.
                  <span className="block text-[#8a8a8a] font-light">
                    Rosemead, CA 91770
                  </span>
                </p>
              }
            />
            <ContactInfo
              icon={<FaTablet className="inline-block mr-2 size-8" />}
              paragName={
                <p className="text-[#2a2a2a] font-medium">
                  +123 456 7890
                  <span className="block text-[#8a8a8a] font-light">
                    Mon to Fri 9am to 6pm
                  </span>
                </p>
              }
            />
            <ContactInfo
              icon={<FaMailBulk className="inline-block mr-2 size-8" />}
              paragName={
                <p className="text-[#2a2a2a] font-medium">
                  support@colorlib.com
                  <span className="block text-[#8a8a8a] font-light">
                    Send us your query anytime!
                  </span>
                </p>
              }
            />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Contacts;
