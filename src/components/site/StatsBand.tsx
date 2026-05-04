import { useEffect, useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";

function useCountUp(target: number, durationMs = 1400) {
  const [val, setVal] = useState(0);
  const ref = useRef<HTMLDivElement | null>(null);
  const started = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / durationMs);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(target * eased));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      });
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, [target, durationMs]);
  return { val, ref };
}

function Stat({ value, suffix, label }: { value: number; suffix?: string; label: string }) {
  const { val, ref } = useCountUp(value);
  return (
    <div ref={ref} className="text-center">
      <div className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gradient-luxury">
        {val.toLocaleString()}{suffix}
      </div>
      <div className="mt-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground font-semibold">{label}</div>
    </div>
  );
}

export function StatsBand() {
  const { lang } = useI18n();
  return (
    <section className="border-y border-foreground/8 bg-cream/40">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-14 grid grid-cols-2 lg:grid-cols-4 gap-10">
        <Stat value={20000} suffix="+" label={lang === "en" ? "Authenticity codes" : "Codes d'authenticité"} />
        <Stat value={99} suffix="%" label={lang === "en" ? "Customer satisfaction" : "Satisfaction client"} />
        <Stat value={24} suffix="h" label={lang === "en" ? "Express dispatch" : "Expédition express"} />
        <Stat value={8} label={lang === "en" ? "Elite formulations" : "Formulations élite"} />
      </div>
    </section>
  );
}
