import { createFileRoute, notFound, Link } from "@tanstack/react-router";
import { Check, ShoppingBag, Truck, ShieldCheck, RotateCcw, Lock, Zap, Star } from "lucide-react";
import { getProduct, products, accentClasses, type Product } from "@/lib/products";
import { useI18n } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { ProductCard } from "@/components/site/ProductCard";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

export const Route = createFileRoute("/product/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — Racehorse Meds` },
          { name: "description", content: loaderData.product.description.en },
          { property: "og:title", content: `${loaderData.product.name} — Racehorse Meds` },
          { property: "og:description", content: loaderData.product.description.en },
          { property: "og:image", content: loaderData.product.image },
          { name: "twitter:image", content: loaderData.product.image },
        ]
      : [],
  }),
  notFoundComponent: () => (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-display text-3xl font-bold">Product not found</h1>
      <Link to="/shop" className="mt-6 inline-flex h-11 items-center rounded-full bg-foreground px-5 text-sm font-medium text-background">Back to shop</Link>
    </div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData() as { product: Product };
  const { lang, t, formatPrice } = useI18n();
  const { add, setOpen } = useCart();
  const [qty, setQty] = useState(1);
  const a = accentClasses[product.accent];
  const related = products.filter((p) => p.slug !== product.slug).slice(0, 3);

  // Sticky bar visibility — show once primary CTA scrolls out of view
  const ctaRef = useRef<HTMLDivElement | null>(null);
  const [showSticky, setShowSticky] = useState(false);
  useEffect(() => {
    const el = ctaRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setShowSticky(!entry.isIntersecting),
      { rootMargin: "0px 0px -20% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const buyNow = () => {
    add(product.slug, qty);
    setOpen(false);
    if (typeof window !== "undefined") window.location.href = "/checkout";
  };

  return (
    <div>
      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-12 grid lg:grid-cols-2 gap-10">
        <div className={cn("relative rounded-3xl overflow-hidden border border-border bg-secondary/40 hex-pattern-soft", a.glow)}>
          <img src={product.image} alt={product.name} className="w-full h-auto" />
          {product.badge && (
            <span className={cn("absolute top-4 left-4 rounded-full px-3 py-1 text-[11px] uppercase tracking-wider font-semibold", a.chip)}>
              {product.badge[lang]}
            </span>
          )}
        </div>

        <div>
          <div className={cn("text-xs uppercase tracking-[0.2em] font-semibold", a.text)}>{product.category[lang]}</div>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl font-bold tracking-tight">{product.name}</h1>
          <div className="mt-2 flex items-center gap-2 text-sm">
            <div className="flex items-center text-amber-500">
              {[0,1,2,3,4].map((i) => <Star key={i} className="h-4 w-4 fill-current" />)}
            </div>
            <span className="text-muted-foreground">4.9 · 240+ {lang === "en" ? "verified reviews" : "avis vérifiés"}</span>
          </div>
          <p className="mt-3 text-lg text-muted-foreground">{product.tagline[lang]}</p>

          {/* Price + value callout */}
          <div className={cn("mt-6 rounded-2xl border border-border p-5", "bg-secondary/30")}>
            <div className="flex items-end justify-between gap-4 flex-wrap">
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-4xl font-bold">{formatPrice(product.price)}</span>
                  <span className="text-sm text-muted-foreground line-through">{formatPrice(Math.round(product.price * 1.25))}</span>
                  <span className={cn("text-xs font-semibold rounded-full px-2 py-0.5", a.chip)}>−20%</span>
                </div>
                <div className="mt-1 text-xs text-muted-foreground">
                  {formatPrice(Math.round(product.price / 30))} {t("value_per_serving")} · 30 {t("servings")}
                </div>
              </div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700">
                <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" /> {t("in_stock")}
              </div>
            </div>
          </div>

          {/* Quantity + actions */}
          <div ref={ctaRef} className="mt-5 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-border rounded-full">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="h-12 w-12 grid place-items-center hover:bg-accent rounded-l-full">−</button>
                <span className="w-10 text-center text-sm font-semibold">{qty}</span>
                <button onClick={() => setQty((q) => q + 1)} className="h-12 w-12 grid place-items-center hover:bg-accent rounded-r-full">+</button>
              </div>
              <button
                onClick={() => add(product.slug, qty)}
                className="flex-1 inline-flex h-12 items-center justify-center gap-2 rounded-full border border-foreground px-6 text-sm font-semibold hover:bg-foreground hover:text-background transition"
              >
                <ShoppingBag className="h-4 w-4" /> {t("add_to_cart")}
              </button>
            </div>
            <button
              onClick={buyNow}
              className={cn(
                "group inline-flex h-14 w-full items-center justify-center gap-2 rounded-full px-6 text-base font-bold text-white shadow-elegant hover:scale-[1.01] active:scale-[0.99] transition",
                a.bg,
                a.glow,
              )}
            >
              <Zap className="h-5 w-5" /> {t("buy_now")} — {formatPrice(product.price * qty)}
            </button>
          </div>

          {/* Trust badges */}
          <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
            <div className="flex items-center gap-2 rounded-lg border border-border p-3">
              <Truck className={cn("h-4 w-4 shrink-0", a.text)} />
              <span className="font-medium">{t("free_shipping")}</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-border p-3">
              <RotateCcw className={cn("h-4 w-4 shrink-0", a.text)} />
              <span className="font-medium">{t("easy_returns")}</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-border p-3">
              <ShieldCheck className={cn("h-4 w-4 shrink-0", a.text)} />
              <span className="font-medium">{t("fast_dispatch")}</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-border p-3">
              <Lock className={cn("h-4 w-4 shrink-0", a.text)} />
              <span className="font-medium">{t("secure_checkout")}</span>
            </div>
          </div>

          <div className="mt-10 space-y-6">
            <div>
              <h3 className="font-display font-semibold mb-3">{t("why_choose")}</h3>
              <ul className="space-y-2">
                {product.benefits[lang].map((b, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <Check className={cn("h-4 w-4 mt-0.5 shrink-0", a.text)} /> {b}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-display font-semibold mb-2">{t("ingredients")}</h3>
              <p className="text-sm text-muted-foreground">{product.ingredients[lang]}</p>
            </div>
            <div>
              <h3 className="font-display font-semibold mb-2">{t("usage")}</h3>
              <p className="text-sm text-muted-foreground">{product.usage[lang]}</p>
            </div>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 lg:px-8 py-16">
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">{t("related")}</h2>
        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {related.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      </section>

      {/* STICKY PURCHASE BAR */}
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 transition-all duration-300",
          showSticky ? "translate-y-0 opacity-100" : "translate-y-full opacity-0 pointer-events-none",
        )}
        aria-hidden={!showSticky}
      >
        <div className="mx-auto max-w-7xl px-3 sm:px-4 pb-3 sm:pb-4">
          <div className="glass-luxe shadow-luxe rounded-2xl border border-foreground/10 px-3 sm:px-5 py-3 flex items-center gap-3">
            <div className="hidden sm:block h-14 w-14 rounded-xl overflow-hidden border border-foreground/10 bg-background flex-shrink-0">
              <img src={product.image} alt="" className="h-full w-full object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="font-display text-sm sm:text-base font-bold truncate">{product.name}</span>
                <span className={cn("hidden md:inline text-[10px] uppercase tracking-wider font-semibold rounded-full px-2 py-0.5", a.chip)}>
                  {product.category[lang]}
                </span>
              </div>
              <div className="hidden sm:flex items-center gap-3 mt-0.5 text-[11px] text-muted-foreground">
                {product.benefits[lang].slice(0, 2).map((b, i) => (
                  <span key={i} className="inline-flex items-center gap-1">
                    <Check className={cn("h-3 w-3", a.text)} /> {b}
                  </span>
                ))}
              </div>
              <div className="sm:hidden flex items-baseline gap-2 mt-0.5">
                <span className="font-display text-base font-bold">{formatPrice(product.price * qty)}</span>
                <span className="text-[10px] text-muted-foreground line-through">{formatPrice(Math.round(product.price * 1.25) * qty)}</span>
              </div>
            </div>
            <div className="hidden sm:flex flex-col items-end leading-tight">
              <span className="font-display text-lg font-bold">{formatPrice(product.price * qty)}</span>
              <span className="text-[10px] text-muted-foreground line-through">{formatPrice(Math.round(product.price * 1.25) * qty)}</span>
            </div>
            <div className="hidden md:inline-flex items-center border border-foreground/15 rounded-full">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="decrease" className="h-9 w-9 grid place-items-center hover:bg-accent rounded-l-full text-sm">−</button>
              <span className="w-7 text-center text-xs font-semibold">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} aria-label="increase" className="h-9 w-9 grid place-items-center hover:bg-accent rounded-r-full text-sm">+</button>
            </div>
            <button
              onClick={() => { add(product.slug, qty); setOpen(true); }}
              className={cn(
                "inline-flex items-center justify-center gap-2 rounded-full px-4 sm:px-6 h-11 text-sm font-bold text-white shadow-elegant whitespace-nowrap transition hover:scale-[1.02] active:scale-[0.98]",
                a.bg,
              )}
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden sm:inline">{t("add_to_cart")}</span>
              <span className="sm:hidden">{lang === "en" ? "Add" : "Ajouter"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
