import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { products, accentClasses, type Accent } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop — Racehorse Meds" },
      { name: "description", content: "All Racehorse Meds premium products. Performance, pump, fat loss, conditioning." },
      { property: "og:title", content: "Shop — Racehorse Meds" },
      { property: "og:description", content: "Browse our premium Canadian performance lineup." },
    ],
  }),
  component: Shop,
});

type FilterKey = Accent | "all" | "best";
const FILTERS: { key: FilterKey; en: string; fr: string }[] = [
  { key: "all", en: "All", fr: "Tous" },
  { key: "best", en: "Bestsellers", fr: "Best-sellers" },
  { key: "shred", en: "Shredded", fr: "Sec" },
  { key: "fat", en: "Fat Loss", fr: "Perte de gras" },
  { key: "energy", en: "Energy", fr: "Énergie" },
  { key: "pump", en: "Pump", fr: "Pump" },
  { key: "ice", en: "Ice", fr: "Ice" },
];

function Shop() {
  const { lang, t } = useI18n();
  const [filter, setFilter] = useState<FilterKey>("all");
  const list =
    filter === "all" ? products :
    filter === "best" ? products.filter((p) => p.bestseller) :
    products.filter((p) => p.accent === filter);

  return (
    <div className="hex-pattern-soft">
      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-16">
        <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-semibold">
          {lang === "en" ? "Premium Series" : "Série premium"}
        </div>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight">
          {t("all_products")}
        </h1>
        <p className="mt-2 text-muted-foreground max-w-xl">
          {lang === "en"
            ? "Engineered Canadian formulations for serious athletes."
            : "Formulations canadiennes conçues pour les athlètes sérieux."}
        </p>

        <div className="mt-8 flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = filter === f.key;
            const a = f.key !== "all" && f.key !== "best" ? accentClasses[f.key] : null;
            return (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={cn(
                  "rounded-full border px-4 h-9 text-xs font-semibold transition",
                  active
                    ? a ? cn(a.bg, "text-white border-transparent") : "bg-foreground text-background border-transparent"
                    : "border-border bg-background hover:bg-accent",
                )}
              >
                {f[lang]}
              </button>
            );
          })}
        </div>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {list.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </div>
    </div>
  );
}
