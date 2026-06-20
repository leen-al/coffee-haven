import { ArrowRight } from "lucide-react";

export default function Products() {
  return (
    <section id="products" className="py-28 md:py-36 bg-charcoal-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <p className="text-xs font-medium tracking-[0.25em] uppercase text-amber-500 mb-4">The Menu</p>
          <h2 className="font-serif text-4xl md:text-5xl font-normal text-cream leading-tight tracking-tight mb-4">
            Crafted with Intention
          </h2>
          <div className="warm-divider mx-auto mb-6"></div>
          <p className="text-base font-light text-charcoal-300 max-w-lg mx-auto">
            Each drink is a careful balance of flavor, texture, and warmth — designed to make your moment better.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {/* Product 1 */}
          <div className="product-item reveal bg-charcoal-800/50 border border-charcoal-700/50 rounded-2xl overflow-hidden" style={{ transitionDelay: "0.1s" }}>
            <div className="aspect-[4/3] overflow-hidden bg-charcoal-800">
              <img
                src="https://z-cdn-media.chatglm.cn/files/2457d750-e1f3-4f7e-80c6-702047258b60.png?auth_key=1881975788-49ee5aa68b424aa19885b0245586b6f1-0-2ea6545bb753697b90de7cda35e8cebd"
                alt="Signature Heart Latte"
                className="product-img w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-serif text-xl text-cream">Heart Latte</h3>
                <span className="text-amber-400 font-medium text-lg">$5.50</span>
              </div>
              <p className="text-sm font-light text-charcoal-400 leading-relaxed">
                Our signature latte with hand-poured heart art. Smooth, velvety, and made with double-shot espresso.
              </p>
              <div className="flex items-center gap-2 mt-4">
                <span className="px-3 py-1 text-[10px] tracking-wider uppercase font-medium text-amber-400/80 bg-amber-400/10 rounded-full">Bestseller</span>
                <span className="px-3 py-1 text-[10px] tracking-wider uppercase font-medium text-charcoal-400 bg-charcoal-700/50 rounded-full">Hot / Iced</span>
              </div>
            </div>
          </div>
          {/* Product 2 */}
          <div className="product-item reveal bg-charcoal-800/50 border border-charcoal-700/50 rounded-2xl overflow-hidden" style={{ transitionDelay: "0.2s" }}>
            <div className="aspect-[4/3] overflow-hidden bg-charcoal-800">
              <img
                src="https://z-cdn-media.chatglm.cn/files/2457d750-e1f3-4f7e-80c6-702047258b60.png?auth_key=1881975788-49ee5aa68b424aa19885b0245586b6f1-0-2ea6545bb753697b90de7cda35e8cebd"
                alt="Caramel Macchiato"
                className="product-img w-full h-full object-cover object-left"
                loading="lazy"
              />
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-serif text-xl text-cream">Caramel Macchiato</h3>
                <span className="text-amber-400 font-medium text-lg">$6.00</span>
              </div>
              <p className="text-sm font-light text-charcoal-400 leading-relaxed">
                Layers of steamed milk, vanilla, and espresso crowned with house-made caramel drizzle.
              </p>
              <div className="flex items-center gap-2 mt-4">
                <span className="px-3 py-1 text-[10px] tracking-wider uppercase font-medium text-charcoal-400 bg-charcoal-700/50 rounded-full">Sweet</span>
                <span className="px-3 py-1 text-[10px] tracking-wider uppercase font-medium text-charcoal-400 bg-charcoal-700/50 rounded-full">Hot</span>
              </div>
            </div>
          </div>
          {/* Product 3 */}
          <div className="product-item reveal bg-charcoal-800/50 border border-charcoal-700/50 rounded-2xl overflow-hidden" style={{ transitionDelay: "0.3s" }}>
            <div className="aspect-[4/3] overflow-hidden bg-charcoal-800">
              <img
                src="https://z-cdn-media.chatglm.cn/files/2457d750-e1f3-4f7e-80c6-702047258b60.png?auth_key=1881975788-49ee5aa68b424aa19885b0245586b6f1-0-2ea6545bb753697b90de7cda35e8cebd"
                alt="Cold Brew Reserve"
                className="product-img w-full h-full object-cover object-right"
                loading="lazy"
              />
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-serif text-xl text-cream">Cold Brew Reserve</h3>
                <span className="text-amber-400 font-medium text-lg">$5.80</span>
              </div>
              <p className="text-sm font-light text-charcoal-400 leading-relaxed">
                18-hour slow-steeped cold brew with notes of dark chocolate and toasted almond.
              </p>
              <div className="flex items-center gap-2 mt-4">
                <span className="px-3 py-1 text-[10px] tracking-wider uppercase font-medium text-amber-400/80 bg-amber-400/10 rounded-full">New</span>
                <span className="px-3 py-1 text-[10px] tracking-wider uppercase font-medium text-charcoal-400 bg-charcoal-700/50 rounded-full">Iced Only</span>
              </div>
            </div>
          </div>
        </div>
        <div className="text-center mt-12 reveal">
          <a href="#" className="inline-flex items-center gap-2 text-sm font-medium text-amber-400 hover:text-amber-300 transition-colors duration-300 tracking-wide group">
            View Full Menu
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        </div>
      </div>
    </section>
  );
}
