import { useEffect, useRef, useState } from "react";

interface StatItem {
  target: number;
  suffix: string;
  label: string;
  delay: string;
}

const statsData: StatItem[] = [
  { target: 30, suffix: "+", label: "Coffee Varieties", delay: "0.1s" },
  { target: 2500, suffix: "+", label: "Happy Customers", delay: "0.2s" },
  { target: 12, suffix: "", label: "Partner Farms", delay: "0.3s" },
  { target: 98, suffix: "%", label: "Satisfaction Rate", delay: "0.4s" },
];

export default function Statistics() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState<number[]>([0, 0, 0, 0]);
  const animatedRef = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          
          const start = performance.now();
          const duration = 2000;

          const animate = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            
            // Cubic ease-out curve
            const eased = 1 - Math.pow(1 - progress, 3);

            const newCounts = statsData.map((stat) => 
              Math.round(eased * stat.target)
            );

            setCounts(newCounts);

            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };

          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section id="stats" ref={containerRef} className="py-24 md:py-32 bg-charcoal-950 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(rgba(196,129,61,0.4) 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      ></div>
      <div className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 text-center">
          {statsData.map((stat, idx) => (
            <div key={idx} className="reveal text-center" style={{ transitionDelay: stat.delay }}>
              <p className="stat-number font-serif text-5xl md:text-6xl font-semibold">
                {counts[idx].toLocaleString()}
                {stat.suffix}
              </p>
              <p className="text-xs text-charcoal-400 mt-3 tracking-[0.15em] uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
