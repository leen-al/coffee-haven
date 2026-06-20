import { useState, useEffect } from "react";
import { Coffee, Menu, X } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? "nav-scrolled" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <a href="#hero" className="flex items-center gap-3 group">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-caramel flex items-center justify-center">
                <Coffee className="text-charcoal-950 h-5 w-5" />
              </div>
              <span className="font-serif text-xl font-semibold text-cream tracking-tight">
                Coffee Haven
              </span>
            </a>
            <div className="hidden md:flex items-center gap-10">
              <a
                href="#about"
                className="text-sm font-light text-charcoal-300 hover:text-amber-400 transition-colors duration-300 tracking-wide"
              >
                About
              </a>
              <a
                href="#products"
                className="text-sm font-light text-charcoal-300 hover:text-amber-400 transition-colors duration-300 tracking-wide"
              >
                Menu
              </a>
              <a
                href="#why"
                className="text-sm font-light text-charcoal-300 hover:text-amber-400 transition-colors duration-300 tracking-wide"
              >
                Why Us
              </a>
              <a
                href="#testimonials"
                className="text-sm font-light text-charcoal-300 hover:text-amber-400 transition-colors duration-300 tracking-wide"
              >
                Reviews
              </a>
              <a
                href="#faq"
                className="text-sm font-light text-charcoal-300 hover:text-amber-400 transition-colors duration-300 tracking-wide"
              >
                FAQ
              </a>
            </div>
            <div className="hidden md:flex items-center gap-4">
              <a
                href="#products"
                className="px-6 py-2.5 text-sm font-medium text-charcoal-950 bg-gradient-to-r from-amber-400 to-caramel rounded-full hover:from-amber-300 hover:to-amber-500 transition-all duration-300 tracking-wide"
              >
                Order Now
              </a>
            </div>
            <button
              onClick={toggleMobileMenu}
              className="md:hidden text-cream p-2 focus:outline-none"
              aria-label="Toggle mobile menu"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        id="mobileMenu"
        className={`mobile-menu fixed inset-0 z-[60] bg-charcoal-950/98 flex flex-col ${
          isMobileMenuOpen ? "open" : ""
        }`}
      >
        <div className="flex items-center justify-between px-6 h-20">
          <span className="font-serif text-xl font-semibold text-cream">
            Coffee Haven
          </span>
          <button
            onClick={closeMobileMenu}
            className="text-cream p-2 focus:outline-none"
            aria-label="Close mobile menu"
          >
            <X className="h-6 w-6" />
          </button>
        </div>
        <div className="flex flex-col items-center justify-center flex-1 gap-8">
          <a
            href="#about"
            onClick={closeMobileMenu}
            className="mobile-link text-2xl font-serif text-cream hover:text-amber-400 transition-colors"
          >
            About
          </a>
          <a
            href="#products"
            onClick={closeMobileMenu}
            className="mobile-link text-2xl font-serif text-cream hover:text-amber-400 transition-colors"
          >
            Menu
          </a>
          <a
            href="#why"
            onClick={closeMobileMenu}
            className="mobile-link text-2xl font-serif text-cream hover:text-amber-400 transition-colors"
          >
            Why Us
          </a>
          <a
            href="#testimonials"
            onClick={closeMobileMenu}
            className="mobile-link text-2xl font-serif text-cream hover:text-amber-400 transition-colors"
          >
            Reviews
          </a>
          <a
            href="#faq"
            onClick={closeMobileMenu}
            className="mobile-link text-2xl font-serif text-cream hover:text-amber-400 transition-colors"
          >
            FAQ
          </a>
          <a
            href="#products"
            onClick={closeMobileMenu}
            className="mobile-link mt-4 px-8 py-3 text-sm font-medium text-charcoal-950 bg-gradient-to-r from-amber-400 to-caramel rounded-full"
          >
            Order Now
          </a>
        </div>
      </div>
    </>
  );
}
