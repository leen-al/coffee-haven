import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="hero" className="hero-section flex items-end">
      <div className="hero-overlay"></div>
      <div className="hero-overlay-bottom"></div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pb-24 md:pb-32 w-full">
        <div className="max-w-xl">
          <div className="reveal animate-delay-100" style={{ transitionDelay: "0.1s" }}>
            <p className="text-xs font-medium tracking-[0.25em] uppercase text-amber-400 mb-5">
              Est. 2019 · Artisan Coffee
            </p>
          </div>
          <h1
            className="reveal font-serif text-5xl md:text-7xl lg:text-8xl font-normal text-cream leading-[0.95] tracking-tight mb-6"
            style={{ transitionDelay: "0.25s" }}
          >
            Our Coffee,
            <br />
            <em className="text-amber-400/90 not-italic">Your Moment.</em>
          </h1>
          <div className="reveal" style={{ transitionDelay: "0.4s" }}>
            <p className="text-base md:text-lg font-light text-charcoal-300 leading-relaxed max-w-md mb-10">
              Hand-picked beans, slow-roasted to perfection. Every cup tells a story of craft, warmth, and quiet luxury.
            </p>
          </div>
          <div className="reveal flex flex-wrap gap-4" style={{ transitionDelay: "0.55s" }}>
            <a
              href="#products"
              className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-medium text-charcoal-950 bg-gradient-to-r from-amber-400 to-caramel rounded-full hover:from-amber-300 hover:to-amber-500 transition-all duration-300 tracking-wide"
            >
              Explore Menu
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#about"
              className="inline-flex items-center gap-2 px-8 py-3.5 text-sm font-medium text-cream border border-charcoal-600 rounded-full hover:border-amber-400/50 hover:text-amber-400 transition-all duration-300 tracking-wide"
            >
              Our Story
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
