import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { navLinks } from "../constants";
import { NavLink, Link } from "react-router";

gsap.registerPlugin(ScrollToPlugin);

const Header = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileNavRef = useRef(null);

  useEffect(() => {
    if (mobileNavRef.current) {
      gsap.to(mobileNavRef.current, {
        duration: 0.5,
        height: mobileOpen ? "auto" : 0,
        opacity: mobileOpen ? 1 : 0,
        ease: "power2.inOut",
        pointerEvents: mobileOpen ? "auto" : "none",
      });
    }
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 bg-white shadow-md">
      <div className="hidden md:flex px-6 md:px-8 bg-black items-center border-2 relative overflow-hidden">
        <div className="flex items-center justify-between gap-20 p-2 w-full max-w-7xl mx-auto text-white text-sm">
          <h2>TRENDING TITLE</h2>
          <p>+880166 253 232</p>
        </div>
      </div>

      <nav className="px-4 sm:px-6 md:px-8 py-4 bg-red-500 relative">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* left: logo */}
          <div className="flex items-center">
            {/* mobile logo (visible on small screens) */}
            <Link
              to="/"
              onClick={() => {
                gsap.to(window, {
                  scrollTo: 0,
                  duration: 0.8,
                  ease: "power2.inOut",
                });
              }}
              className="block focus:outline-none cursor-pointer"
            >
              <img
                className="w-28 md:hidden hover:opacity-80 transition-opacity"
                src="https://preview.colorlib.com/theme/news/assets/img/logo/logo.png"
                alt="Site logo"
              />
            </Link>
            {/* desktop logo */}
            <Link
              to="/"
              onClick={() => {
                gsap.to(window, {
                  scrollTo: 0,
                  duration: 0.8,
                  ease: "power2.inOut",
                });
              }}
              className="block focus:outline-none cursor-pointer"
            >
              <img
                className="hidden md:block w-32 hover:opacity-80 transition-opacity"
                src="https://preview.colorlib.com/theme/news/assets/img/logo/logo.png"
                alt="Site logo"
              />
            </Link>
          </div>

          {/* right: desktop nav + mobile toggle */}
          <div className="flex items-center">
            {/* Desktop nav shown on md+ (aligned right) */}
            <div className="hidden md:flex md:items-center md:ml-6">
              <ul className="flex space-x-8">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <NavLink
                      to={link.href}
                      className={(isActive) =>
                        isActive
                          ? "text-white font-bold cursor-pointer"
                          : "text-sm text-black hover:text-red-500 cursor-pointer"
                      }
                    >
                      {link.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>

            {/* Mobile toggle button */}
            <button
              className="md:hidden ml-4 p-2 rounded focus:outline-none cursor-pointer"
              aria-label="Toggle navigation"
              onClick={() => setMobileOpen((s) => !s)}
            >
              <svg
                className="w-6 h-6 text-black"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={
                    mobileOpen
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16M4 18h16"
                  }
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile nav panel (GSAP slide animation - overlays on top with dark blur bg) */}
        <div
          ref={mobileNavRef}
          className="md:hidden fixed top-20 left-0 right-0 bg-black/70 backdrop-blur-md shadow-2xl z-50 overflow-hidden"
          style={{ height: 0, opacity: 0 }}
          aria-hidden={!mobileOpen}
        >
          <ul className="flex flex-col p-4 space-y-2">
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={(isActive) =>
                    isActive
                      ? "block text-red-500 font-bold py-2 cursor-pointer transition-colors duration-300 hover:text-white"
                      : "block text-red-500 py-2"
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;
