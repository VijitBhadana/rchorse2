import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Eye, Check, ShoppingBag, Zap } from "lucide-react";
import { type Product, accentClasses } from "@/lib/products";
import { useI18n } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

export function ProductCard({ product }: { product: Product }) {
  const { lang, t, formatPrice } = useI18n();
  const { add, setOpen: setCartOpen } = useCart();
  const a = accentClasses[product.accent];
  const [quickOpen, setQuickOpen] = useState(false);

  const buyNow = () => {
    add(product.slug, 1);
    setCartOpen(false);
    if (typeof window !== "undefined") window.location.href = "/checkout";
  };

  return (
    <>
      <div className="group relative flex flex-col rounded-2xl border border-border bg-card overflow-hidden hover-lift shadow-elegant">
        {product.badge && (
          <span className={cn("absolute top-3 left-3 z-10 rounded-full px-2.5 py-1 text-[10px] uppercase tracking-wider font-semibold", a.chip)}>
            {product.badge[lang]}
          </span>
        )}
        <Link to="/product/$slug" params={{ slug: product.slug }} className="block relative aspect-[3/4] overflow-hidden bg-secondary/40 hex-pattern-soft">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="product-img absolute inset-0 h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); setQuickOpen(true); }}
            className="absolute inset-x-3 bottom-3 inline-flex items-center justify-center gap-1.5 h-10 rounded-full bg-background/95 backdrop-blur text-foreground text-xs font-semibold opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition shadow-elegant border border-border"
            aria-label={lang === "en" ? "Quick view" : "Aperçu rapide"}
          >
            <Eye className="h-3.5 w-3.5" /> {lang === "en" ? "Quick View" : "Aperçu rapide"}
          </button>
        </Link>
        <div className="p-5 flex flex-col flex-1">
          <div className={cn("text-[11px] uppercase tracking-[0.18em] font-semibold", a.text)}>{product.category[lang]}</div>
          <h3 className="mt-1 font-display text-lg font-semibold leading-tight">{product.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{product.tagline[lang]}</p>
          <div className="mt-4 flex items-center justify-between">
            <span className="font-display text-xl font-bold">{formatPrice(product.price)}</span>
            <button
              onClick={() => add(product.slug)}
              className={cn(
                "rounded-full px-4 py-2 text-xs font-semibold text-white transition-all hover:scale-[1.03]",
                a.bg,
              )}
            >
              {t("add_to_cart")}
            </button>
          </div>
        </div>
      </div>

      <Dialog open={quickOpen} onOpenChange={setQuickOpen}>
        <DialogContent className="max-w-3xl p-0 overflow-hidden">
          <div className="grid sm:grid-cols-2">
            <div className={cn("relative aspect-square sm:aspect-auto bg-secondary/40 hex-pattern-soft", a.glow)}>
              <img src={product.image} alt={product.name} className="absolute inset-0 h-full w-full object-cover" />
              {product.badge && (
                <span className={cn("absolute top-3 left-3 rounded-full px-2.5 py-1 text-[10px] uppercase tracking-wider font-semibold", a.chip)}>
                  {product.badge[lang]}
                </span>
              )}
            </div>
            <div className="p-6 flex flex-col">
              <div className={cn("text-[11px] uppercase tracking-[0.2em] font-semibold", a.text)}>{product.category[lang]}</div>
              <DialogTitle className="mt-1 font-display text-2xl font-bold leading-tight">{product.name}</DialogTitle>
              <DialogDescription className="mt-1 text-sm text-muted-foreground">{product.tagline[lang]}</DialogDescription>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-display text-3xl font-bold">{formatPrice(product.price)}</span>
                <span className="text-xs text-muted-foreground line-through">{formatPrice(Math.round(product.price * 1.25))}</span>
                <span className={cn("text-[10px] font-semibold rounded-full px-2 py-0.5", a.chip)}>−20%</span>
              </div>

              <ul className="mt-4 space-y-1.5">
                {product.benefits[lang].slice(0, 4).map((b, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <Check className={cn("h-4 w-4 mt-0.5 shrink-0", a.text)} /> {b}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-5 flex flex-col gap-2">
                <button
                  onClick={buyNow}
                  className={cn(
                    "inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold text-white shadow-elegant transition hover:scale-[1.01]",
                    a.bg,
                  )}
                >
                  <Zap className="h-4 w-4" /> {t("buy_now")}
                </button>
                <div className="flex gap-2">
                  <button
                    onClick={() => { add(product.slug); setQuickOpen(false); }}
                    className="flex-1 inline-flex h-11 items-center justify-center gap-2 rounded-full border border-foreground text-sm font-semibold hover:bg-foreground hover:text-background transition"
                  >
                    <ShoppingBag className="h-4 w-4" /> {t("add_to_cart")}
                  </button>
                  <Link
                    to="/product/$slug"
                    params={{ slug: product.slug }}
                    onClick={() => setQuickOpen(false)}
                    className="flex-1 inline-flex h-11 items-center justify-center rounded-full border border-border text-sm font-semibold hover:bg-accent transition"
                  >
                    {lang === "en" ? "Full details" : "Détails"}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
