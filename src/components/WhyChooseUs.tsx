import { Sprout, Flame, HeartHandshake, Leaf } from "lucide-react";

export default function WhyChooseUs() {
  return (
    <section id="why" className="py-28 md:py-36 bg-charcoal-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <p className="text-xs font-medium tracking-[0.25em] uppercase text-amber-500 mb-4">The Difference</p>
          <h2 className="font-serif text-4xl md:text-5xl font-normal text-cream leading-tight tracking-tight mb-4">
            Why Coffee Haven
          </h2>
          <div className="warm-divider mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-2 gap-x-16 gap-y-14 max-w-4xl mx-auto">
          {/* Sourcing */}
          <div className="reveal-left" style={{ transitionDelay: "0.1s" }}>
            <div className="w-12 h-12 rounded-full bg-amber-400/10 flex items-center justify-center mb-5">
              <Sprout className="text-amber-400 h-6 w-6" />
            </div>
            <h3 className="font-serif text-xl text-cream mb-3">Direct-Trade Sourcing</h3>
            <p className="text-sm font-light text-charcoal-400 leading-relaxed">
              We work directly with farmers, cutting out middlemen. Fair prices, better beans, transparent supply chain.
            </p>
          </div>
          {/* Roasting */}
          <div className="reveal-right" style={{ transitionDelay: "0.15s" }}>
            <div className="w-12 h-12 rounded-full bg-amber-400/10 flex items-center justify-center mb-5">
              <Flame className="text-amber-400 h-6 w-6" />
            </div>
            <h3 className="font-serif text-xl text-cream mb-3">Small-Batch Roasting</h3>
            <p className="text-sm font-light text-charcoal-400 leading-relaxed">
              Every roast is done in batches of 15kg or less. This ensures consistency, freshness, and flavor depth you can taste.
            </p>
          </div>
          {/* Baristas */}
          <div className="reveal-left" style={{ transitionDelay: "0.2s" }}>
            <div className="w-12 h-12 rounded-full bg-amber-400/10 flex items-center justify-center mb-5">
              <HeartHandshake className="text-amber-400 h-6 w-6" />
            </div>
            <h3 className="font-serif text-xl text-cream mb-3">Barista Craftsmanship</h3>
            <p className="text-sm font-light text-charcoal-400 leading-relaxed">
              Our baristas train for months before serving. Precision in every pour, every temperature, every presentation.
            </p>
          </div>
          {/* Sustainability */}
          <div className="reveal-right" style={{ transitionDelay: "0.25s" }}>
            <div className="w-12 h-12 rounded-full bg-amber-400/10 flex items-center justify-center mb-5">
              <Leaf className="text-amber-400 h-6 w-6" />
            </div>
            <h3 className="font-serif text-xl text-cream mb-3">Sustainable Practice</h3>
            <p className="text-sm font-light text-charcoal-400 leading-relaxed">
              Compostable cups, zero-waste grounds program, and carbon-offset shipping. Good coffee shouldn't cost the earth.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
