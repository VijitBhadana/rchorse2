import { createFileRoute, Link } from "@tanstack/react-router";
import { Flame, Zap, ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { products, accentClasses } from "@/lib/products";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/stacks")({
  head: () => ({
    meta: [
      { title: "Stacks — Racehorse Meds" },
      { name: "description", content: "Pre-built performance stacks. Fat Loss Stack, Performance Stack." },
      { property: "og:title", content: "Stacks — Racehorse Meds" },
      { property: "og:description", content: "Engineered combinations to amplify your training." },
    ],
  }),
  component: Stacks,
});

function Stacks() {
  const { lang, t, formatPrice } = useI18n();
  const { add } = useCart();

  const stacks = [
    {
      key: "fat-loss",
      icon: Flame,
      accent: "fat" as const,
      title: { en: "Fat Loss Stack", fr: "Stack Perte de Gras" },
      desc: { en: "Helios + L-Carnitine for targeted conditioning.", fr: "Helios + L-Carnitine pour un conditionnement ciblé." },
      slugs: ["fat-blast-extreme-helios", "maximum-shredded-l-carnitine"],
    },
    {
      key: "performance",
      icon: Zap,
      accent: "pump" as const,
      title: { en: "Performance Stack", fr: "Stack Performance" },
      desc: { en: "AMP + Super Pump 450 for maximum output.", fr: "AMP + Super Pump 450 pour une puissance maximale." },
      slugs: ["amp-adenosine-monophosphate", "super-pump-450"],
    },
  ];

  return (
    <div className="hex-pattern-soft">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-16">
        <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-semibold">STACKS</div>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight">STACK YOUR RESULTS</h1>
        <p className="mt-3 text-muted-foreground max-w-xl">
          {lang === "en"
            ? "Engineered combinations that amplify each other. Pick your goal and ship."
            : "Combinaisons conçues pour s'amplifier mutuellement. Choisissez votre objectif."}
        </p>

        <div className="mt-10 grid lg:grid-cols-2 gap-6">
          {stacks.map((s) => {
            const a = accentClasses[s.accent];
            const items = s.slugs.map((sl) => products.find((p) => p.slug === sl)!).filter(Boolean);
            const total = items.reduce((sum, p) => sum + p.price, 0);
            const Icon = s.icon;
            return (
              <div key={s.key} className={cn("relative rounded-3xl border border-border bg-card p-8 shadow-elegant overflow-hidden", a.glow)}>
                <div className={cn("absolute -top-10 -right-10 h-40 w-40 rounded-full blur-3xl opacity-30", a.bg)} />
                <div className={cn("h-11 w-11 rounded-xl grid place-items-center text-white", a.bg)}>
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-display text-2xl font-bold">{s.title[lang]}</h2>
                <p className="mt-1 text-muted-foreground text-sm">{s.desc[lang]}</p>
                <div className="mt-6 grid grid-cols-2 gap-3">
                  {items.map((p) => (
                    <Link key={p.slug} to="/product/$slug" params={{ slug: p.slug }} className="group rounded-2xl border border-border bg-background p-3 hover-lift">
                      <div className="aspect-square overflow-hidden rounded-xl bg-secondary">
                        <img src={p.image} alt={p.name} className="h-full w-full object-cover product-img" loading="lazy" />
                      </div>
                      <div className="mt-2 text-xs font-semibold line-clamp-1">{p.name}</div>
                      <div className="text-[11px] text-muted-foreground">{formatPrice(p.price)}</div>
                    </Link>
                  ))}
                </div>
                <div className="mt-6 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-muted-foreground">{lang === "en" ? "Stack total" : "Total du stack"}</div>
                    <div className="font-display text-2xl font-bold">{formatPrice(total)}</div>
                  </div>
                  <button
                    onClick={() => s.slugs.forEach((sl) => add(sl))}
                    className={cn("inline-flex h-11 items-center gap-2 rounded-full px-5 text-sm font-semibold text-white", a.bg)}
                  >
                    {t("add_to_cart")} <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
