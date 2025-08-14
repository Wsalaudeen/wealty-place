import { useState, useRef } from "react";
import { HiMenu, HiX } from "react-icons/hi";
import { Button } from "./button";

const navigationItems = [
  { label: "Home", href: "/" },
  { label: "About", href: "#" },
  { label: "Services", href: "#" },
  { label: "Case Studies", href: "#" },
];

export const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const mobileMenuRef = useRef(null);
  const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
  const closeMobileMenu = () => setMobileMenuOpen(false);
  const handleLinkClick = () => closeMobileMenu();

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[90%] md:w-[85%]">
      <nav className="bg-white/10 backdrop-blur-xl border border-white/20 text-gray-900 font-montserrat rounded-full flex justify-between items-center py-2 px-4 shadow-2xl">
        <a
          href="/"
          className="relative w-[50px] h-[50px] md:w-[60px] md:h-[60px] rounded-full overflow-hidden"
        >
          <div className="w-full h-full bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg group-hover:from-blue-700 group-hover:to-purple-700">
            <span className="text-white font-bold text-xl md:text-2xl font-montserrat">
              W
            </span>
          </div>
        </a>
        <ul className="hidden lg:flex text-lg gap-8">
          {navigationItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="relative px-4 py-2 rounded-full transition-all duration-200 hover:bg-white/20 hover:text-gray-900 hover:scale-105"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden lg:block">
          <Button text="Consultation" href="#" />
        </div>

        <button
          ref={menuButtonRef}
          className="lg:hidden text-gray-800 text-3xl p-2 rounded-full transition-all duration-200 hover:bg-white/20"
          onClick={toggleMobileMenu}
          aria-label={mobileMenuOpen ? "Close mobile menu" : "Open mobile menu"}
        >
          <span className="block transition-transform duration-200">
            {mobileMenuOpen ? <HiX /> : <HiMenu />}
          </span>
        </button>
      </nav>

      <div
        className={`lg:hidden absolute top-full left-0 right-0 mt-2 bg-white/10 backdrop-blur-xl border border-white/20 text-gray-800 rounded-2xl py-10 px-6 transition-all duration-300 transform origin-top shadow-2xl ${
          mobileMenuOpen
            ? "opacity-100 scale-y-100 translate-y-0 pointer-events-auto"
            : "opacity-0 scale-y-95 -translate-y-2 pointer-events-none"
        }`}
        id="mobile-menu"
        ref={mobileMenuRef}
      >
        <ul className="flex flex-col gap-3 text-base text-center">
          {navigationItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="block px-4 py-3 font-montserrat text-gray-900 rounded-xl text-center transition-all duration-200 hover:bg-white/20 hover:text-gray-900 hover:scale-[1.02]"
                onClick={handleLinkClick}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="pt-5 border-t border-white/20 text-center">
          <Button text="Consultation" href="#" />
        </div>
      </div>
    </header>
  );
};
