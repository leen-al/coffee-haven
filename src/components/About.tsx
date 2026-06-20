export default function About() {
  return (
    <section id="about" className="py-28 md:py-36 bg-charcoal-950">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-12 md:gap-8 items-center">
          <div className="md:col-span-5 reveal-left">
            <p className="text-xs font-medium tracking-[0.25em] uppercase text-amber-500 mb-4">
              Our Story
            </p>
            <h2 className="font-serif text-4xl md:text-5xl font-normal text-cream leading-tight tracking-tight mb-6">
              Born from a love of the <em className="text-caramel not-italic">perfect cup</em>
            </h2>
            <div className="warm-divider mb-8"></div>
            <p className="text-base font-light text-charcoal-300 leading-relaxed mb-5">
              Coffee Haven started in a small roastery in 2019 with a simple belief: great coffee should be an experience, not just a beverage. We source our beans directly from farms in Ethiopia, Colombia, and Guatemala.
            </p>
            <p className="text-base font-light text-charcoal-300 leading-relaxed mb-8">
              Every batch is roasted in small quantities, hand-inspected, and brewed with precision. No shortcuts, no compromises — just the quiet art of making something worth savoring.
            </p>
            <div className="flex items-center gap-6">
              <div>
                <p className="font-serif text-3xl font-semibold text-amber-400">5+</p>
                <p className="text-xs text-charcoal-400 mt-1 tracking-wide">Years of Craft</p>
              </div>
              <div className="w-px h-12 bg-charcoal-700"></div>
              <div>
                <p className="font-serif text-3xl font-semibold text-amber-400">12</p>
                <p className="text-xs text-charcoal-400 mt-1 tracking-wide">Origin Farms</p>
              </div>
              <div className="w-px h-12 bg-charcoal-700"></div>
              <div>
                <p className="font-serif text-3xl font-semibold text-amber-400">3</p>
                <p className="text-xs text-charcoal-400 mt-1 tracking-wide">Locations</p>
              </div>
            </div>
          </div>
          <div className="md:col-span-7 reveal-right">
            <div className="relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-charcoal-800">
                <img
                  src="https://z-cdn-media.chatglm.cn/files/2457d750-e1f3-4f7e-80c6-702047258b60.png?auth_key=1881975788-49ee5aa68b424aa19885b0245586b6f1-0-2ea6545bb753697b90de7cda35e8cebd"
                  alt="Coffee Haven artisan latte with heart latte art"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-charcoal-900 border border-charcoal-700 rounded-xl px-6 py-4">
                <p className="text-xs text-charcoal-400 tracking-wide">Roasted Fresh</p>
                <p className="font-serif text-lg text-cream mt-0.5">Every Single Morning</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
