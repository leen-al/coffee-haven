import { Star, StarHalf } from "lucide-react";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-28 md:py-36 bg-charcoal-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <p className="text-xs font-medium tracking-[0.25em] uppercase text-amber-500 mb-4">Testimonials</p>
          <h2 className="font-serif text-4xl md:text-5xl font-normal text-cream leading-tight tracking-tight mb-4">
            What People Say
          </h2>
          <div className="warm-divider mx-auto"></div>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Card 1 */}
          <div className="reveal bg-charcoal-800/40 border border-charcoal-700/40 rounded-2xl p-8" style={{ transitionDelay: "0.1s" }}>
            <div className="flex gap-1 mb-5">
              <Star className="text-amber-400 h-5 w-5 fill-amber-400" />
              <Star className="text-amber-400 h-5 w-5 fill-amber-400" />
              <Star className="text-amber-400 h-5 w-5 fill-amber-400" />
              <Star className="text-amber-400 h-5 w-5 fill-amber-400" />
              <Star className="text-amber-400 h-5 w-5 fill-amber-400" />
            </div>
            <p className="text-sm font-light text-charcoal-200 leading-relaxed mb-6 italic">
              "The Heart Latte is genuinely the best I've had. There's a smoothness here that other places just can't replicate. It's become my morning ritual."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-caramel flex items-center justify-center text-charcoal-950 font-medium text-sm">
                SR
              </div>
              <div>
                <p className="text-sm font-medium text-cream">Sophie R.</p>
                <p className="text-xs text-charcoal-500">Regular since 2021</p>
              </div>
            </div>
          </div>
          {/* Card 2 */}
          <div className="reveal bg-charcoal-800/40 border border-charcoal-700/40 rounded-2xl p-8" style={{ transitionDelay: "0.2s" }}>
            <div className="flex gap-1 mb-5">
              <Star className="text-amber-400 h-5 w-5 fill-amber-400" />
              <Star className="text-amber-400 h-5 w-5 fill-amber-400" />
              <Star className="text-amber-400 h-5 w-5 fill-amber-400" />
              <Star className="text-amber-400 h-5 w-5 fill-amber-400" />
              <Star className="text-amber-400 h-5 w-5 fill-amber-400" />
            </div>
            <p className="text-sm font-light text-charcoal-200 leading-relaxed mb-6 italic">
              "I drove 40 minutes just to try their cold brew. It was worth every minute. The depth of flavor is unreal — you can actually taste the origin."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center text-cream font-medium text-sm">
                MK
              </div>
              <div>
                <p className="text-sm font-medium text-cream">Marcus K.</p>
                <p className="text-xs text-charcoal-500">Coffee enthusiast</p>
              </div>
            </div>
          </div>
          {/* Card 3 */}
          <div className="reveal bg-charcoal-800/40 border border-charcoal-700/40 rounded-2xl p-8" style={{ transitionDelay: "0.3s" }}>
            <div className="flex gap-1 mb-5">
              <Star className="text-amber-400 h-5 w-5 fill-amber-400" />
              <Star className="text-amber-400 h-5 w-5 fill-amber-400" />
              <Star className="text-amber-400 h-5 w-5 fill-amber-400" />
              <Star className="text-amber-400 h-5 w-5 fill-amber-400" />
              <div className="relative">
                <Star className="text-charcoal-700 h-5 w-5 fill-charcoal-800" />
                <div className="absolute top-0 left-0 w-1/2 overflow-hidden pointer-events-none">
                  <Star className="text-amber-400 h-5 w-5 fill-amber-400" />
                </div>
              </div>
            </div>
            <p className="text-sm font-light text-charcoal-200 leading-relaxed mb-6 italic">
              "The atmosphere, the attention to detail, the pastries — everything is curated. Coffee Haven feels like stepping into someone's beautifully crafted living room."
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-charcoal-500 to-charcoal-600 flex items-center justify-center text-cream font-medium text-sm">
                AL
              </div>
              <div>
                <p className="text-sm font-medium text-cream">Aisha L.</p>
                <p className="text-xs text-charcoal-500">Food blogger</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
