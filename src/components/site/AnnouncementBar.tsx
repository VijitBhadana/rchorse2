import { useEffect, useState } from "react";
import { Truck, ShieldCheck, FlaskConical, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n";

export function AnnouncementBar() {
  const { lang } = useI18n();
  const messages = [
    { Icon: Truck, en: "Free express shipping on orders over $150 CAD", fr: "Livraison express gratuite dès 150 $ CAD" },
    { Icon: ShieldCheck, en: "Every batch is third-party lab verified", fr: "Chaque lot est vérifié en laboratoire tiers" },
    { Icon: FlaskConical, en: "Pharma-grade formulations · Made in Canada 🇨🇦", fr: "Formulations qualité pharma · Fait au Canada 🇨🇦" },
    { Icon: Sparkles, en: "Platinum Series · Engineered for elite athletes", fr: "Série Platinum · Conçue pour l'élite" },
  ];
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((p) => (p + 1) % messages.length), 4200);
    return () => clearInterval(id);
  }, [messages.length]);
  const { Icon, en, fr } = messages[i];
  return (
    <div className="relative w-full overflow-hidden bg-foreground text-background">
      <div className="pointer-events-none absolute inset-0 opacity-30" style={{ background: "linear-gradient(90deg, transparent, oklch(0.78 0.1 60 / 0.35), transparent)" }} />
      <div className="relative mx-auto max-w-7xl px-4 lg:px-8 h-9 flex items-center justify-center text-[11px] font-medium tracking-wide">
        <div key={i} className="flex items-center gap-2 animate-fade-up">
          <Icon className="h-3.5 w-3.5 text-gold" />
          <span>{lang === "en" ? en : fr}</span>
        </div>
      </div>
    </div>
  );
}
