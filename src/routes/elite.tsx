import { createFileRoute } from "@tanstack/react-router";
import { Crown } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";

export const Route = createFileRoute("/elite")({
  head: () => ({
    meta: [
      { title: "Elite Series — Racehorse Meds" },
      { name: "description", content: "The Elite Series. Premium Canadian formulations for elite athletes." },
      { property: "og:title", content: "Elite Series — Racehorse Meds" },
      { property: "og:description", content: "Série Élite. Formulations canadiennes pour athlètes d'élite." },
    ],
  }),
  component: Elite,
});

function Elite() {
  const { lang } = useI18n();
  const elite = products.filter((p) => p.accent === "pump" || p.accent === "fat");

  return (
    <div>
      <section className="relative overflow-hidden bg-foreground text-background">
        <div className="absolute inset-0 hex-pattern-soft opacity-20" />
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-pump/40 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-fat/30 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 lg:px-8 py-24 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-background/20 bg-background/10 px-3 py-1 text-xs">
            <Crown className="h-3 w-3" /> {lang === "en" ? "Limited release" : "Édition limitée"}
          </div>
          <h1 className="mt-4 font-display text-5xl sm:text-7xl font-bold tracking-tight">
            {lang === "en" ? "ELITE SERIES" : "SÉRIE ÉLITE"}
          </h1>
          <p className="mt-4 text-background/70 max-w-xl mx-auto">
            {lang === "en"
              ? "Reserved for athletes pushing past every previous limit. Premium formulations, premium positioning."
              : "Réservée aux athlètes qui dépassent toutes leurs limites. Formulations et positionnement premium."}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 lg:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {elite.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>
    </div>
  );
}
