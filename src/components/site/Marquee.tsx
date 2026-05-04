import { useI18n } from "@/lib/i18n";

export function Marquee() {
  const { lang } = useI18n();
  const items = lang === "en"
    ? ["Pharma Grade", "Lab Verified", "Batch Traceable", "Made in Canada", "Platinum Series", "Elite Formulations", "Third-Party Tested", "Engineered for Athletes"]
    : ["Qualité Pharma", "Vérifié en labo", "Lot traçable", "Fait au Canada", "Série Platinum", "Formulations Élite", "Testé indépendamment", "Conçu pour l'élite"];
  const loop = [...items, ...items];
  return (
    <div className="relative w-full overflow-hidden border-y border-foreground/8 bg-background py-5">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
      <div className="flex gap-12 animate-marquee whitespace-nowrap">
        {loop.map((it, i) => (
          <div key={i} className="flex items-center gap-12 text-[11px] uppercase tracking-[0.4em]">
            <span className="text-gradient-gold font-semibold">{it}</span>
            <span className="h-1 w-1 rounded-full bg-gold/60" />
          </div>
        ))}
      </div>
    </div>
  );
}
