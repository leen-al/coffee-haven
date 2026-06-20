import { Coffee, Instagram, Twitter, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-20 bg-charcoal-950 border-t border-charcoal-800/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-12 mb-16">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-caramel flex items-center justify-center">
                <Coffee className="text-charcoal-950 h-5 w-5" />
              </div>
              <span className="font-serif text-xl font-semibold text-cream tracking-tight">Coffee Haven</span>
            </div>
            <p className="text-sm font-light text-charcoal-400 leading-relaxed max-w-sm mb-6">
              Handcrafted coffee for people who care about what they drink. Visit us or order online — your perfect cup is waiting.
            </p>
            <div className="flex gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-charcoal-800 border border-charcoal-700 flex items-center justify-center text-charcoal-400 hover:text-amber-400 hover:border-amber-400/30 transition-all duration-300"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-charcoal-800 border border-charcoal-700 flex items-center justify-center text-charcoal-400 hover:text-amber-400 hover:border-amber-400/30 transition-all duration-300"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-charcoal-800 border border-charcoal-700 flex items-center justify-center text-charcoal-400 hover:text-amber-400 hover:border-amber-400/30 transition-all duration-300"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>
          <div className="md:col-span-2 md:col-start-7">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-charcoal-500 mb-5">Visit</p>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-sm font-light text-charcoal-300 hover:text-amber-400 transition-colors duration-300">
                  Downtown
                </a>
              </li>
              <li>
                <a href="#" className="text-sm font-light text-charcoal-300 hover:text-amber-400 transition-colors duration-300">
                  Midtown
                </a>
              </li>
              <li>
                <a href="#" className="text-sm font-light text-charcoal-300 hover:text-amber-400 transition-colors duration-300">
                  Eastside
                </a>
              </li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-charcoal-500 mb-5">Company</p>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-sm font-light text-charcoal-300 hover:text-amber-400 transition-colors duration-300">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#" className="text-sm font-light text-charcoal-300 hover:text-amber-400 transition-colors duration-300">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="text-sm font-light text-charcoal-300 hover:text-amber-400 transition-colors duration-300">
                  Sustainability
                </a>
              </li>
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="text-xs font-medium tracking-[0.2em] uppercase text-charcoal-500 mb-5">Support</p>
            <ul className="space-y-3">
              <li>
                <a href="#faq" className="text-sm font-light text-charcoal-300 hover:text-amber-400 transition-colors duration-300">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-sm font-light text-charcoal-300 hover:text-amber-400 transition-colors duration-300">
                  Contact
                </a>
              </li>
              <li>
                <a href="#" className="text-sm font-light text-charcoal-300 hover:text-amber-400 transition-colors duration-300">
                  Privacy
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-charcoal-800/50 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-charcoal-500">&copy; 2025 Coffee Haven. All rights reserved.</p>
          <p className="text-xs text-charcoal-600">Crafted with warmth and intention.</p>
        </div>
      </div>
    </footer>
  );
}
