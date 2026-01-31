import React, { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaArrowAltCircleUp } from "react-icons/fa";
import Footer from "../components/Footer";
import Header from "../components/Header";
import aboutImg from "../assets/images/gallery/about.png";
import team1 from "../assets/images/gallery/team1.png";
import team2 from "../assets/images/gallery/team2.png";
import team3 from "../assets/images/gallery/team3.png";
import bodyCard3 from "../assets/images/gallery/body_card3.png";
import AboutImage from "../components/AboutImage";
import Mission from "../components/Mission";

gsap.registerPlugin(ScrollTrigger);

const About = () => {
  const missionSectionRef = useRef(null);
  const servicesImageRef = useRef(null);
  const servicesContentRef = useRef(null);
  const teamSectionRef = useRef(null);
  const ctaBannerRef = useRef(null);

  useEffect(() => {
    // Animate mission section on scroll
    if (missionSectionRef.current) {
      gsap.fromTo(
        missionSectionRef.current,
        { opacity: 0, y: 80 },
        {
          opacity: 1,
          y: 0,
          duration: 1.0,
          ease: "cubic.out",
          scrollTrigger: {
            trigger: missionSectionRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    // Animate services image slide in from left with smooth easing
    if (servicesImageRef.current) {
      gsap.fromTo(
        servicesImageRef.current,
        { opacity: 0, x: -100 },
        {
          opacity: 1,
          x: 0,
          duration: 1.0,
          ease: "cubic.out",
          scrollTrigger: {
            trigger: servicesImageRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    // Animate services content slide in from right with smooth easing
    if (servicesContentRef.current) {
      gsap.fromTo(
        servicesContentRef.current,
        { opacity: 0, x: 100 },
        {
          opacity: 1,
          x: 0,
          duration: 1.0,
          ease: "cubic.out",
          scrollTrigger: {
            trigger: servicesContentRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    // Animate team section with smooth stagger
    if (teamSectionRef.current) {
      gsap.fromTo(
        teamSectionRef.current.querySelectorAll(".team-member"),
        { opacity: 0, y: 80 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: "cubic.out",
          stagger: 0.2,
          scrollTrigger: {
            trigger: teamSectionRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    }

    // Animate CTA banner with smooth scale and fade
    if (ctaBannerRef.current) {
      gsap.fromTo(
        ctaBannerRef.current,
        { opacity: 0, scale: 0.9, y: 50 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 1.0,
          ease: "back.out",
          scrollTrigger: {
            trigger: ctaBannerRef.current,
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
      <main className="w-full bg-white">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-smooth">
          <section>
            {/* FIRST SECTION: Mission & Vision */}
            <div
              ref={missionSectionRef}
              className="py-12 sm:py-16 md:py-20 lg:py-24"
            >
              <div className="max-w-5xl mx-auto space-y-12 md:space-y-20">
                {/* Mission */}
                <Mission
                  headName={
                    <h4 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#464d65] relative pl-18">
                      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-12 md:w-14 h-1 bg-[#EB566C]"></span>
                      OUR MISSION
                    </h4>
                  }
                />

                {/* Vision */}
                <Mission
                  headName={
                    <div>
                      <h4 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-[#464d65] relative pl-18">
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-12 md:w-14 h-1 bg-[#EB566C]"></span>
                        OUR VISION
                      </h4>
                    </div>
                  }
                />
              </div>
            </div>

            {/* SECOND SECTION: Image + Services */}
            <div className="py-12 sm:py-16 md:py-20 lg:py-24 border-t border-gray-100">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
                {/* Image */}
                <div
                  ref={servicesImageRef}
                  className="rounded-lg overflow-hidden shadow-md order-2 md:order-1"
                >
                  <img
                    src={aboutImg}
                    alt="About us"
                    className="w-full h-auto object-cover"
                    loading="lazy"
                  />
                </div>

                {/* Services Content */}
                <div
                  ref={servicesContentRef}
                  className="bg-black text-white rounded-lg p-6 sm:p-8 md:p-10 lg:p-12 space-y-4 md:space-y-6 order-1 md:order-2"
                >
                  <div>
                    <p className="text-xs sm:text-sm uppercase tracking-widest font-semibold text-[#EB566C]">
                      Our Top Services
                    </p>
                  </div>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white">
                    Our Best Services
                  </h2>
                  <div className="space-y-4 text-sm sm:text-base md:text-lg text-gray-300">
                    <p>
                      Mollit anim laborum duis adseu dolor iuyn voluptate velit
                      ess cillum dolore eu fugiat nulla pariatur. Excepteur sint
                      occaecat cupidatat non proident.
                    </p>
                    <p>
                      Mollit anim laborum. Duis aute irure dolor in
                      reprehenderit in voluptate velit esse cillum dolore eu
                      fugiat nulla pariatur.
                    </p>
                  </div>
                  <div className="pt-2">
                    <button className="inline-block bg-[#ff2143] hover:bg-[#e01a35] text-white font-semibold rounded px-6 py-2.5 transition-colors duration-300 text-sm sm:text-base">
                      More About Us
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* THIRD SECTION: Team */}
            <div
              ref={teamSectionRef}
              className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gray-50 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8"
            >
              <div className="max-w-6xl mx-auto">
                <div className="mb-8 sm:mb-12">
                  <h3 className="text-[#EB566C] text-xs sm:text-sm uppercase tracking-widest font-semibold relative inline-block pl-4 sm:pl-6">
                    <span className="absolute left-0 top-1/2 -translate-y-1/2 w-3 h-0.5 bg-[#EB566C]"></span>
                    OUR PROFESSIONAL MEMBERS
                  </h3>
                  <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#051441] mt-4">
                    Our Team Members
                  </h2>
                </div>

                <div className="grid grid-cols-1 border sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                  <div className="team-member">
                    <AboutImage
                      image={team3}
                      textName={<a href="#">Ethan Welch</a>}
                    />
                  </div>
                  <div className="team-member">
                    <AboutImage
                      image={team2}
                      textName={<a href="#">Udeh Cosmas</a>}
                    />
                  </div>
                  <div className="team-member">
                    <AboutImage
                      image={team1}
                      textName={<a href="#">David Nnamdi</a>}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* CTA / Banner */}
            <div className="py-12 sm:py-16 md:py-20 lg:py-24">
              <div className="max-w-5xl mx-auto">
                <div
                  ref={ctaBannerRef}
                  className="rounded-lg overflow-hidden shadow-lg"
                >
                  <img
                    src={bodyCard3}
                    alt="Banner"
                    className="w-full h-auto object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <Footer />

          {/* Scroll to Top Button */}
          <a
            href="#top"
            className="fixed right-4 md:right-6 bottom-4 md:bottom-6 bg-[#ff3b3b] hover:bg-[#e02626] text-white p-3 text-xl md:text-2xl rounded-full transition-all duration-300 shadow-lg hover:shadow-xl z-40"
            aria-label="Scroll to top"
          >
            <FaArrowAltCircleUp />
          </a>
        </div>
      </main>
    </>
  );
};

export default About;
