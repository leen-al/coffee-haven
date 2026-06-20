/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Products from "./components/Products";
import WhyChooseUs from "./components/WhyChooseUs";
import Testimonials from "./components/Testimonials";
import Statistics from "./components/Statistics";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function App() {
  useEffect(() => {
    // Scroll reveal observer
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    return () => {
      revealObserver.disconnect();
    };
  }, []);

  return (
    <div className="min-h-screen bg-charcoal-950 font-sans antialiased text-charcoal-100">
      {/* Texture overlay */}
      <div className="texture-overlay"></div>

      {/* Landing Page Sections */}
      <Navbar />
      <Hero />
      <About />
      <Products />
      <WhyChooseUs />
      <Testimonials />
      <Statistics />
      <FAQ />
      <Footer />
    </div>
  );
}
