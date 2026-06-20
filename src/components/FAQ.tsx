import { useState } from "react";
import { Plus } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: "Where do you source your coffee beans?",
    answer: "We source directly from farms in Ethiopia, Colombia, Guatemala, and Brazil. Every origin is selected for its unique flavor profile, and we maintain long-term relationships with each farming partner to ensure quality and fair compensation.",
  },
  {
    question: "Do you offer dairy-free or alternative milk options?",
    answer: "Absolutely. We offer oat milk, almond milk, coconut milk, and soy milk at no extra charge. Our baristas are trained to texture each alternative perfectly — because great coffee should be accessible to everyone.",
  },
  {
    question: "Can I buy whole beans to brew at home?",
    answer: "Yes. We sell all our single-origin and blend beans in 250g and 500g bags, roasted to order. We also offer grinding to your preferred brew method — pour-over, espresso, French press, or Aeropress.",
  },
  {
    question: "Do you have Wi-Fi and power outlets?",
    answer: "Of course. All three locations offer fast Wi-Fi, plenty of power outlets, and a workspace-friendly atmosphere. We designed our spaces to be a second home for remote workers, students, and anyone who needs a quiet corner.",
  },
  {
    question: "Are your cups and packaging sustainable?",
    answer: "Yes. All our takeaway cups are compostable, lids are plant-based, and bags are recyclable. We also run a 'bring your own cup' program that gives you 10% off your order and has saved over 50,000 disposable cups to date.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-28 md:py-36 bg-charcoal-900">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 reveal">
          <p className="text-xs font-medium tracking-[0.25em] uppercase text-amber-500 mb-4 font-sans">Questions</p>
          <h2 className="font-serif text-4xl md:text-5xl font-normal text-cream leading-tight tracking-tight mb-4">
            Frequently Asked
          </h2>
          <div className="warm-divider mx-auto"></div>
        </div>
        <div className="space-y-0 reveal">
          {faqData.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className={`faq-item border-b border-charcoal-700/60 ${isOpen ? "open" : ""}`}>
                <button
                  onClick={() => handleToggle(idx)}
                  className="faq-toggle w-full flex items-center justify-between py-6 text-left group focus:outline-none"
                >
                  <span className="text-base font-medium text-cream pr-8 group-hover:text-amber-400 transition-colors duration-300">
                    {faq.question}
                  </span>
                  <Plus className="faq-icon h-5 w-5 text-charcoal-400 flex-shrink-0 transition-transform duration-300" />
                </button>
                <div className="faq-answer">
                  <p className="text-sm font-light text-charcoal-400 leading-relaxed pb-2">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
