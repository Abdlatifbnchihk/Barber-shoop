
import { useState, useEffect } from "react";
// icons
import { FaCut } from "react-icons/fa";
import { IoMenu, IoClose } from "react-icons/io5";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Detect active section on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "services", "about", "gallery", "contact"];
      const scrollY = window.scrollY + 100; // adjust offset as needed

      for (let i = 0; i < sections.length; i++) {
        const section = document.getElementById(sections[i]);
        if (section) {
          const top = section.offsetTop;
          const height = section.offsetHeight;
          if (scrollY >= top && scrollY < top + height) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Function to style nav links based on active section
  const navItemClass = (section) =>
    `${activeSection === section
      ? "text-white border-b-2 border-white "
      : "text-foreground"
    } hover:text-white transition-colors pb-1`;

  return (
    <header className="sticky top-0 z-50 shadow-xl backdrop-blur-md bg-[#d6a354]/80">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center space-x-2 cursor-pointer">
            <FaCut className="h-8 w-8 text-gray-700" />
            <span className="text-xl font-bold text-gray-700">Classic Cuts</span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#home" className={navItemClass("home")}>Home</a>
            <a href="#services" className={navItemClass("services")}>Services</a>
            <a href="#about" className={navItemClass("about")}>About</a>
            <a href="#gallery" className={navItemClass("gallery")}>Gallery</a>
            <a href="#contact" className={navItemClass("contact")}>Contact</a>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? (
              <IoClose className="h-8 w-8 text-gray-700 cursor-pointer hover:rotate-90 transition-all" />
            ) : (
              <IoMenu className="h-8 w-8 text-gray-700 cursor-pointer hover:rotate-20 transition-all" />
            )}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 flex flex-col items-center">
              <a href="#home" className={navItemClass("home")} onClick={() => setIsMenuOpen(false)}>Home</a>
              <a href="#services" className={navItemClass("services")} onClick={() => setIsMenuOpen(false)}>Services</a>
              <a href="#about" className={navItemClass("about")} onClick={() => setIsMenuOpen(false)}>About</a>
              <a href="#gallery" className={navItemClass("gallery")} onClick={() => setIsMenuOpen(false)}>Gallery</a>
              <a href="#contact" className={navItemClass("contact")} onClick={() => setIsMenuOpen(false)}>Contact</a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
