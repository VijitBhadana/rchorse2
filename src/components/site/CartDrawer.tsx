import { X, Plus, Minus } from "lucide-react";
import { useEffect } from "react";
import { Link } from "@tanstack/react-router";
import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function CartDrawer() {
  const { open, setOpen, detailed, subtotal, setQty, remove } = useCart();
  const { t, lang, formatPrice } = useI18n();

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <div
        onClick={() => setOpen(false)}
        className={cn(
          "fixed inset-0 z-50 bg-foreground/40 backdrop-blur-sm transition-opacity",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      />
      <aside
        className={cn(
          "fixed right-0 top-0 z-50 h-full w-full sm:w-[420px] bg-background border-l border-border shadow-elegant transition-transform duration-300",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between p-5 border-b border-border">
          <h3 className="font-display text-lg font-semibold">{t("cart")} {detailed.length > 0 && <span className="text-muted-foreground font-normal">({detailed.length})</span>}</h3>
          <button onClick={() => setOpen(false)} className="h-8 w-8 grid place-items-center rounded-full hover:bg-accent" aria-label="Close">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-col h-[calc(100%-64px)]">
          <div className="flex-1 overflow-y-auto p-5 space-y-4">
            {detailed.length === 0 ? (
              <div className="text-center py-16 text-muted-foreground text-sm">
                {t("cart_empty")}
              </div>
            ) : (
              detailed.map(({ product, qty }) => (
                <div key={product.slug} className="flex gap-3 group">
                  <div className="h-20 w-20 rounded-lg border border-border bg-secondary overflow-hidden shrink-0">
                    <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold truncate">{product.name}</div>
                    <div className="text-xs text-muted-foreground">{product.category[lang]}</div>
                    <div className="mt-2 flex items-center justify-between">
                      <div className="inline-flex items-center border border-border rounded-full">
                        <button onClick={() => setQty(product.slug, qty - 1)} className="h-7 w-7 grid place-items-center hover:bg-accent rounded-l-full"><Minus className="h-3 w-3" /></button>
                        <span className="w-7 text-center text-xs">{qty}</span>
                        <button onClick={() => setQty(product.slug, qty + 1)} className="h-7 w-7 grid place-items-center hover:bg-accent rounded-r-full"><Plus className="h-3 w-3" /></button>
                      </div>
                      <div className="text-sm font-semibold">{formatPrice(product.price * qty)}</div>
                    </div>
                    <button onClick={() => remove(product.slug)} className="mt-1 text-[11px] text-muted-foreground hover:text-destructive">{t("remove")}</button>
                  </div>
                </div>
              ))
            )}
          </div>

          {detailed.length > 0 && (
            <div className="border-t border-border p-5 space-y-3 bg-secondary/30">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{t("subtotal")}</span>
                <span className="font-semibold">{formatPrice(subtotal)}</span>
              </div>
              <Link
                to="/checkout"
                onClick={() => setOpen(false)}
                className="block w-full text-center h-12 rounded-full bg-foreground text-background font-medium leading-[3rem] hover:opacity-90 transition"
              >
                {t("checkout")}
              </Link>
              <button onClick={() => setOpen(false)} className="block w-full text-center text-xs text-muted-foreground hover:text-foreground">
                {t("continue_shopping")}
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
