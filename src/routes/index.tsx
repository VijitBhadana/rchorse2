import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, Sparkles, FlaskConical, Trophy, ShieldCheck, MapPin, Award, Flame, Zap, Check } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { products, accentClasses } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";
import { Marquee } from "@/components/site/Marquee";
import { StatsBand } from "@/components/site/StatsBand";
import { FaqSection } from "@/components/site/FaqSection";
import heroImg from "@/assets/platinum-series-lineup.png";
import { cn } from "@/lib/utils";

const STACK_DEFS = [
  {
    key: "fat-loss" as const,
    icon: Flame,
    accent: "fat" as const,
    title: { en: "Fat Loss Stack", fr: "Stack Perte de Gras" },
    desc: { en: "Helios + L-Carnitine for targeted conditioning.", fr: "Helios + L-Carnitine pour un conditionnement ciblé." },
    slugs: ["fat-blast-extreme-helios", "maximum-shredded-l-carnitine"],
  },
  {
    key: "performance" as const,
    icon: Zap,
    accent: "pump" as const,
    title: { en: "Performance Stack", fr: "Stack Performance" },
    desc: { en: "AMP + Super Pump 450 for maximum output.", fr: "AMP + Super Pump 450 pour une puissance maximale." },
    slugs: ["amp-adenosine-monophosphate", "super-pump-450"],
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Racehorse Meds — Maximum Performance. Maximum Results." },
      { name: "description", content: "Premium Canadian formulations for serious athletes. Pump, energy, fat loss, conditioning." },
      { property: "og:title", content: "Racehorse Meds — Maximum Performance" },
      { property: "og:description", content: "Premium Canadian formulations engineered for serious athletes." },
    ],
  }),
  component: Index,
});

function Index() {
  const { lang, t, formatPrice } = useI18n();
  const { add } = useCart();
  const [selectedStack, setSelectedStack] = useState<"fat-loss" | "performance">("fat-loss");
  const active = STACK_DEFS.find((s) => s.key === selectedStack)!;
  const activeItems = active.slugs.map((sl) => products.find((p) => p.slug === sl)!).filter(Boolean);
  const activeTotal = activeItems.reduce((sum, p) => sum + p.price, 0);
  const activeAccent = accentClasses[active.accent];
  return (
    <div>
      {/* HERO — editorial luxury */}
      <section className="relative overflow-hidden luxe-surface">
        <div className="pointer-events-none absolute top-1/3 -left-32 h-96 w-96 rounded-full bg-gold/15 blur-[120px]" />
        <div className="pointer-events-none absolute bottom-0 -right-32 h-[28rem] w-[28rem] rounded-full bg-brand/10 blur-[140px]" />

        <div className="mx-auto max-w-7xl px-4 lg:px-8 pt-14 pb-28 lg:pt-20 lg:pb-36">
          <div className="flex items-center justify-center gap-4 mb-10 animate-fade-up">
            <div className="h-px w-12 sm:w-16 bg-gradient-to-r from-transparent to-gold/60" />
            <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.35em] text-muted-foreground font-medium">
              <span className="text-gradient-gold font-semibold">Est. Canada</span>
              <span className="opacity-40">·</span>
              <span className="hidden sm:inline">Platinum Series</span>
              <span className="hidden sm:inline opacity-40">·</span>
              <span>Pharma Grade</span>
            </div>
            <div className="h-px w-12 sm:w-16 bg-gradient-to-l from-transparent to-gold/60" />
          </div>

          <div className="text-center max-w-4xl mx-auto animate-fade-up">
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight leading-[0.95]">
              <span className="text-gradient-ink">Maximum Performance.</span>
              <br />
              <span className="italic font-light text-gradient-gold">Engineered to perfection.</span>
            </h1>
            <p className="mt-8 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              {lang === "en"
                ? "A premium Canadian formulary built for athletes who measure progress in millimetres. Each formulation is dosed, tested, and verifiable — engineered for the pump, the cut, the edge."
                : "Une pharmacopée canadienne premium pour les athlètes qui mesurent le progrès au millimètre. Chaque formulation est dosée, testée et vérifiable."}
            </p>
            <div className="mt-10 flex flex-wrap gap-3 justify-center">
              <Link to="/shop" className="group inline-flex items-center gap-2 rounded-full bg-foreground px-8 py-4 text-sm font-semibold text-background hover:bg-foreground/90 transition shadow-luxe">
                {t("shop_now")}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link to="/stacks" className="inline-flex items-center rounded-full border border-foreground/15 bg-background/60 backdrop-blur px-8 py-4 text-sm font-semibold hover:bg-foreground hover:text-background transition">
                {t("explore_stack")}
              </Link>
            </div>
          </div>

          <div className="relative mt-16 lg:mt-20 animate-fade-up">
            <div className="absolute -inset-10 rounded-[3rem] bg-gradient-to-br from-gold/25 via-brand/5 to-brand/20 blur-3xl" />
            <div className="absolute -inset-1 rounded-[1.75rem] lg:rounded-[2rem] bg-gradient-to-br from-gold/40 via-foreground/10 to-brand/30 opacity-70" />
            <div className="relative rounded-2xl lg:rounded-3xl overflow-hidden shadow-luxe ring-1 ring-foreground/10 bg-background">
              <img src={heroImg} alt="Racehorse Meds Platinum Series — full product lineup" className="w-full h-auto block" width={1920} height={1280} />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/10 via-transparent to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
              <div className="absolute top-4 left-4 sm:top-6 sm:left-6 inline-flex items-center gap-2 rounded-full bg-background/85 backdrop-blur-md px-3.5 py-1.5 ring-1 ring-foreground/10 shadow-luxe">
                <span className="h-1.5 w-1.5 rounded-full bg-gold animate-pulse" />
                <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-gradient-gold">Platinum Series</span>
              </div>
              <div className="absolute top-4 right-4 sm:top-6 sm:right-6 inline-flex items-center gap-2 rounded-full bg-brand/95 px-3.5 py-1.5 shadow-luxe">
                <span className="text-[10px] uppercase tracking-[0.25em] font-semibold text-background">Made in Canada 🍁</span>
              </div>
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex items-end justify-between gap-3">
                <div className="rounded-xl bg-background/85 backdrop-blur-md px-3.5 py-2 ring-1 ring-foreground/10 shadow-luxe">
                  <div className="text-[9px] uppercase tracking-[0.25em] text-muted-foreground font-semibold">{lang === "en" ? "Full Lineup" : "Gamme complète"}</div>
                  <div className="font-display font-bold text-sm sm:text-base text-gradient-ink">9 {lang === "en" ? "Formulations" : "Formulations"}</div>
                </div>
                <div className="hidden sm:flex rounded-xl bg-foreground/95 backdrop-blur px-3.5 py-2 shadow-luxe items-center gap-2">
                  <ShieldCheck className="h-3.5 w-3.5 text-gold" />
                  <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-background">Lab Verified</span>
                </div>
              </div>
            </div>

            <div className="hidden lg:flex absolute -bottom-7 left-8 right-8 justify-between gap-4">
              {[
                { k: "01", en: "Pharma-grade",  fr: "Qualité pharma" },
                { k: "02", en: "Batch-verified", fr: "Lot vérifié" },
                { k: "03", en: "Lab-tested",    fr: "Testé en labo" },
                { k: "04", en: "Made in Canada", fr: "Fait au Canada" },
              ].map((c) => (
                <div key={c.k} className="flex-1 rounded-2xl bg-background/95 backdrop-blur-xl border border-foreground/8 px-5 py-3.5 shadow-luxe flex items-center gap-3">
                  <span className="text-gradient-gold font-display text-xl font-bold">{c.k}</span>
                  <span className="text-xs font-medium text-foreground/80">{lang === "en" ? c.en : c.fr}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE — premium credentials */}
      <Marquee />

      {/* TRUST STRIP */}
      <section className="border-y border-foreground/8 bg-cream/30 mt-8 lg:mt-14">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { icon: MapPin,      label: t("canadian_brand"),     sub: lang === "en" ? "Quebec, Canada"  : "Québec, Canada" },
            { icon: Award,       label: t("premium_series"),     sub: lang === "en" ? "Platinum tier"   : "Niveau Platine" },
            { icon: Trophy,      label: t("built_for_athletes"), sub: lang === "en" ? "Elite-only"      : "Élite uniquement" },
            { icon: ShieldCheck, label: t("high_quality"),       sub: lang === "en" ? "Lab-verified"    : "Vérifié en labo" },
          ].map((it, i) => (
            <div key={i} className="flex items-center gap-3.5 group">
              <div className="h-11 w-11 grid place-items-center rounded-full bg-background border border-foreground/10 group-hover:border-gold/50 transition">
                <it.icon className="h-4 w-4 text-foreground/70 group-hover:text-foreground transition" />
              </div>
              <div>
                <div className="font-display font-semibold text-sm">{it.label}</div>
                <div className="text-xs text-muted-foreground mt-0.5">{it.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROBLEM */}
      <section className="mx-auto max-w-4xl px-4 lg:px-8 py-24 text-center">
        <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-muted-foreground font-semibold mb-4">
          <span className="h-px w-8 bg-gold/60" />
          <span className="text-gradient-gold">The Edge</span>
          <span className="h-px w-8 bg-gold/60" />
        </div>
        <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-gradient-ink">
          {lang === "en" ? "Still not getting the results you train for?" : "Toujours pas les résultats que vous méritez ?"}
        </h2>
        <p className="mt-6 text-muted-foreground max-w-2xl mx-auto text-base leading-relaxed">
          {lang === "en"
            ? "You train hard. You eat clean. But the conditioning, the pump, the late-set output — it's still missing. Racehorse Meds is engineered to close that gap."
            : "Vous vous entraînez dur. Vous mangez propre. Mais le conditionnement, le pump, la puissance en fin de série manquent encore. Racehorse Meds comble cet écart."}
        </p>
      </section>

      {/* SOLUTION — refined cards */}
      <section className="mx-auto max-w-7xl px-4 lg:px-8 pb-24">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { k: "shred",  en: "Fat metabolism",      fr: "Métabolisme des graisses" },
            { k: "energy", en: "Energy production",   fr: "Production d'énergie" },
            { k: "pump",   en: "Muscle pump",         fr: "Pump musculaire" },
            { k: "fat",    en: "Strength & endurance", fr: "Force et endurance" },
          ].map((b) => {
            const a = accentClasses[b.k as keyof typeof accentClasses];
            return (
              <div key={b.k} className="group relative rounded-2xl border border-foreground/8 bg-card p-7 hover-lift shadow-elegant overflow-hidden">
                <div className={cn("absolute -top-8 -right-8 h-28 w-28 rounded-full opacity-20 blur-2xl", a.bg)} />
                <div className={cn("h-10 w-10 rounded-xl grid place-items-center text-white shadow-md", a.bg)}>
                  <FlaskConical className="h-4 w-4" />
                </div>
                <div className="mt-5 font-display font-semibold text-base">{lang === "en" ? b.en : b.fr}</div>
                <div className="text-xs text-muted-foreground mt-1">{lang === "en" ? b.fr : b.en}</div>
                <div className="mt-5 h-px bg-gradient-to-r from-foreground/10 to-transparent" />
              </div>
            );
          })}
        </div>
      </section>

      {/* BESTSELLERS */}
      <section className="mx-auto max-w-7xl px-4 lg:px-8 pb-20">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-gradient-gold font-semibold">
              <Sparkles className="h-3 w-3 text-gold" />
              {lang === "en" ? "Bestsellers" : "Best-sellers"}
            </div>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-gradient-ink">
              {lang === "en" ? "Most loved by athletes" : "Les préférés des athlètes"}
            </h2>
          </div>
          <Link to="/shop" className="hidden sm:inline-flex items-center gap-1 text-sm font-medium hover:text-brand transition">
            {lang === "en" ? "View all" : "Voir tout"} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.filter((p) => p.bestseller).map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      {/* STATS BAND */}
      <StatsBand />

      {/* FULL LINEUP */}
      <section className="mx-auto max-w-7xl px-4 lg:px-8 pb-24">
        <div className="flex items-end justify-between mb-10">
          <div>
            <div className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground font-semibold">{lang === "en" ? "Full lineup" : "Gamme complète"}</div>
            <h2 className="mt-3 font-display text-3xl sm:text-5xl font-bold tracking-tight text-gradient-ink">
              {lang === "en" ? "The Performance Lineup" : "La gamme de performance"}
            </h2>
          </div>
          <Link to="/shop" className="hidden sm:inline-flex items-center gap-1 text-sm font-medium hover:text-brand transition">
            {lang === "en" ? "View all" : "Voir tout"} <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.filter((p) => !p.bestseller).map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      {/* STACK BUILDER — interactive */}
      <section className="mx-auto max-w-7xl px-4 lg:px-8 pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-foreground text-background p-8 lg:p-14">
          <div className="absolute inset-0 opacity-30" style={{ background: "radial-gradient(ellipse 600px 300px at 20% 0%, oklch(0.78 0.12 85 / 0.3), transparent 60%), radial-gradient(ellipse 500px 250px at 100% 100%, oklch(0.42 0.16 25 / 0.4), transparent 60%)" }} />
          <div className="relative">
            <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-gold font-semibold">
              <Sparkles className="h-3 w-3" /> {lang === "en" ? "Stack Builder" : "Constructeur de Stack"}
            </div>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-2xl">
              {lang === "en" ? "Build your stack." : "Construisez votre stack."}
            </h2>
            <p className="mt-4 text-background/70 text-base max-w-lg">
              {lang === "en"
                ? "Pick your goal. We'll combine the formulations engineered to amplify each other."
                : "Choisissez votre objectif. Nous combinons les formulations qui s'amplifient mutuellement."}
            </p>

            {/* Selector */}
            <div className="mt-8 inline-flex rounded-full border border-background/20 bg-background/5 p-1.5 backdrop-blur">
              {STACK_DEFS.map((s) => {
                const Icon = s.icon;
                const isActive = s.key === selectedStack;
                return (
                  <button
                    key={s.key}
                    onClick={() => setSelectedStack(s.key)}
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition",
                      isActive ? "bg-background text-foreground shadow-luxe" : "text-background/70 hover:text-background",
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {s.title[lang]}
                  </button>
                );
              })}
            </div>

            {/* Active stack panel */}
            <div className="mt-8 grid lg:grid-cols-[1fr_auto] gap-8 items-end">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className={cn("h-10 w-10 rounded-xl grid place-items-center text-white", activeAccent.bg)}>
                    <active.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-display text-xl font-semibold">{active.title[lang]}</div>
                    <div className="text-xs text-background/70">{active.desc[lang]}</div>
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {activeItems.map((p) => (
                    <div key={p.slug} className="flex items-center gap-3 rounded-2xl bg-background/8 border border-background/15 p-3 backdrop-blur">
                      <div className="h-14 w-14 rounded-xl overflow-hidden bg-background/20 flex-shrink-0">
                        <img src={p.image} alt={p.name} className="h-full w-full object-cover" loading="lazy" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-semibold truncate">{p.name}</div>
                        <div className="text-xs text-background/60">{formatPrice(p.price)}</div>
                      </div>
                      <Check className="h-4 w-4 text-gold flex-shrink-0" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:text-right">
                <div className="text-[10px] uppercase tracking-[0.3em] text-background/60 font-semibold">
                  {lang === "en" ? "Stack total" : "Total du stack"}
                </div>
                <div className="font-display text-4xl lg:text-5xl font-bold mt-1">{formatPrice(activeTotal)}</div>
                <button
                  onClick={() => active.slugs.forEach((sl) => add(sl))}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-background px-7 py-3.5 text-sm font-semibold text-foreground hover:bg-gold transition shadow-luxe"
                >
                  {t("add_to_cart")} <ArrowRight className="h-4 w-4" />
                </button>
                <div className="mt-3">
                  <Link to="/stacks" className="text-xs text-background/60 hover:text-background underline-offset-4 hover:underline">
                    {lang === "en" ? "Explore all stacks →" : "Voir tous les stacks →"}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section className="mx-auto max-w-7xl px-4 lg:px-8 pb-24">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-gradient-gold font-semibold mb-3">
            <span className="h-px w-8 bg-gold/60" />
            {lang === "en" ? "The Difference" : "La différence"}
            <span className="h-px w-8 bg-gold/60" />
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-gradient-ink">
            {lang === "en" ? "Why Choose Racehorse" : "Pourquoi choisir Racehorse"}
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { en: "Canadian Brand", fr: "Marque canadienne", flag: "🇨🇦" },
            { en: "Premium Formulations", fr: "Formulations premium" },
            { en: "Designed for serious athletes", fr: "Conçu pour les athlètes sérieux" },
            { en: "Performance-focused", fr: "Axé sur la performance" },
          ].map((b, i) => (
            <div key={i} className="rounded-2xl border border-foreground/8 p-7 bg-card hover-lift shadow-elegant">
              <div className="text-gradient-gold font-display text-2xl font-bold">0{i + 1}</div>
              <div className="mt-4 font-display font-semibold">{lang === "en" ? b.en : b.fr} {b.flag}</div>
              <div className="mt-1 text-xs text-muted-foreground">{lang === "en" ? b.fr : b.en}</div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="mx-auto max-w-7xl px-4 lg:px-8 pb-24">
        <div className="grid md:grid-cols-3 gap-5">
          {[
            { en: "Better workouts, better results.",        fr: "Meilleurs entraînements, meilleurs résultats.", name: "M. Tremblay" },
            { en: "Improved energy and conditioning.",       fr: "Énergie et conditionnement améliorés.",         name: "A. Singh" },
            { en: "The pump on Super Pump 450 is unreal.",   fr: "Le pump avec Super Pump 450 est irréel.",       name: "L. Bouchard" },
          ].map((q, i) => (
            <div key={i} className="rounded-2xl border border-foreground/8 bg-card p-7 shadow-elegant hover-lift">
              <div className="text-gold tracking-widest text-sm">★★★★★</div>
              <p className="mt-4 font-display text-lg leading-snug">"{q[lang]}"</p>
              <div className="mt-5 pt-5 border-t border-foreground/8 text-xs text-muted-foreground uppercase tracking-wider">— {q.name}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <FaqSection />

      {/* FINAL CTA */}
      <section className="mx-auto max-w-7xl px-4 lg:px-8 pb-28">
        <div className="relative overflow-hidden rounded-3xl border border-foreground/8 luxe-surface p-12 lg:p-24 text-center">
          <div className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-gold/10 blur-[120px]" />
          <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-brand/10 blur-[120px]" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-gradient-gold font-semibold mb-4">
              <Sparkles className="h-3 w-3 text-gold" />
              {lang === "en" ? "Level Up" : "Niveau supérieur"}
            </div>
            <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight">
              <span className="text-gradient-ink">{lang === "en" ? "Ready to level up" : "Prêt à passer"}</span>
              <br />
              <span className="italic font-light text-gradient-gold">{lang === "en" ? "your physique?" : "au niveau supérieur ?"}</span>
            </h2>
            <div className="mt-10 flex flex-wrap gap-3 justify-center">
              <Link to="/shop" className="inline-flex items-center rounded-full bg-foreground px-8 py-4 text-sm font-semibold text-background hover:bg-foreground/90 transition shadow-luxe">
                {t("shop_now")}
              </Link>
              <Link to="/stacks" className="inline-flex items-center rounded-full border border-foreground/15 bg-background px-8 py-4 text-sm font-semibold hover:bg-foreground hover:text-background transition">
                {lang === "en" ? "Start Your Stack" : "Commencer votre stack"}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
