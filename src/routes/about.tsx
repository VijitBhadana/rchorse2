import { createFileRoute } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Racehorse Meds" },
      { name: "description", content: "Premium Canadian performance brand engineered for serious athletes." },
      { property: "og:title", content: "About — Racehorse Meds" },
      { property: "og:description", content: "Premium Canadian performance brand." },
    ],
  }),
  component: About,
});

function About() {
  const { lang } = useI18n();
  return (
    <div className="mx-auto max-w-3xl px-4 lg:px-8 py-20">
      <div className="text-xs uppercase tracking-[0.2em] text-muted-foreground font-semibold">
        {lang === "en" ? "Our Story" : "Notre histoire"}
      </div>
      <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight">
        {lang === "en" ? "Engineered in Canada. Built for athletes." : "Conçu au Canada. Pour les athlètes."}
      </h1>
      <p className="mt-6 text-muted-foreground">
        {lang === "en"
          ? "Racehorse Meds is a premium Canadian performance brand. Every formulation is engineered for serious athletes who refuse to compromise on quality, conditioning, or output."
          : "Racehorse Meds est une marque de performance canadienne premium. Chaque formulation est conçue pour les athlètes sérieux qui ne font aucun compromis sur la qualité, le conditionnement ou la puissance."}
      </p>
      <p className="mt-4 text-muted-foreground">
        {lang === "en"
          ? "We focus on the fundamentals: clean ingredients, precise dosing, and a positioning that reflects the level of athletes we serve."
          : "Nous nous concentrons sur l'essentiel : des ingrédients propres, un dosage précis et un positionnement à la hauteur des athlètes que nous servons."}
      </p>
    </div>
  );
}
