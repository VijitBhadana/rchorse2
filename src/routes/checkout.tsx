import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout — Racehorse Meds" },
      { name: "description", content: "Complete your order." },
    ],
  }),
  component: Checkout,
});

function Checkout() {
  const { detailed, subtotal, clear } = useCart();
  const { t, lang, formatPrice } = useI18n();
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="mx-auto max-w-xl px-4 lg:px-8 py-24 text-center">
        <div className="mx-auto h-14 w-14 rounded-full bg-foreground text-background grid place-items-center">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h1 className="mt-6 font-display text-3xl font-bold tracking-tight">{t("order_confirmed")}</h1>
        <p className="mt-2 text-muted-foreground">{t("order_thanks")}</p>
        <Link to="/" className="mt-8 inline-flex h-11 items-center rounded-full bg-foreground px-5 text-sm font-medium text-background hover:opacity-90">
          {t("back_home")}
        </Link>
      </div>
    );
  }

  if (detailed.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 lg:px-8 py-24 text-center">
        <h1 className="font-display text-3xl font-bold tracking-tight">{t("cart_empty")}</h1>
        <Link to="/shop" className="mt-6 inline-flex h-11 items-center rounded-full bg-foreground px-5 text-sm font-medium text-background hover:opacity-90">
          {lang === "en" ? "Go to shop" : "Aller à la boutique"}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 lg:px-8 py-12 grid lg:grid-cols-[1fr,360px] gap-10">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          clear();
          setDone(true);
        }}
        className="space-y-6"
      >
        <h1 className="font-display text-3xl font-bold tracking-tight">{t("checkout")}</h1>
        <div className="grid sm:grid-cols-2 gap-3">
          <input required placeholder={lang === "en" ? "First name" : "Prénom"} className="h-11 rounded-md border border-border bg-background px-3 text-sm" />
          <input required placeholder={lang === "en" ? "Last name" : "Nom"} className="h-11 rounded-md border border-border bg-background px-3 text-sm" />
        </div>
        <input required type="email" placeholder={lang === "en" ? "Email" : "Courriel"} className="w-full h-11 rounded-md border border-border bg-background px-3 text-sm" />
        <input required placeholder={lang === "en" ? "Address" : "Adresse"} className="w-full h-11 rounded-md border border-border bg-background px-3 text-sm" />
        <div className="grid sm:grid-cols-3 gap-3">
          <input required placeholder={lang === "en" ? "City" : "Ville"} className="h-11 rounded-md border border-border bg-background px-3 text-sm" />
          <input required placeholder={lang === "en" ? "Province" : "Province"} className="h-11 rounded-md border border-border bg-background px-3 text-sm" />
          <input required placeholder={lang === "en" ? "Postal code" : "Code postal"} className="h-11 rounded-md border border-border bg-background px-3 text-sm" />
        </div>
        <h2 className="font-display text-xl font-semibold pt-4">{lang === "en" ? "Payment" : "Paiement"}</h2>
        <input required placeholder={lang === "en" ? "Card number" : "Numéro de carte"} className="w-full h-11 rounded-md border border-border bg-background px-3 text-sm" />
        <div className="grid grid-cols-2 gap-3">
          <input required placeholder="MM / YY" className="h-11 rounded-md border border-border bg-background px-3 text-sm" />
          <input required placeholder="CVC" className="h-11 rounded-md border border-border bg-background px-3 text-sm" />
        </div>
        <button className="w-full h-12 rounded-full bg-foreground text-background text-sm font-semibold hover:opacity-90">
          {t("place_order")} · {formatPrice(subtotal)}
        </button>
        <p className="text-xs text-muted-foreground text-center">
          {lang === "en" ? "Demo checkout. No payment will be processed." : "Paiement de démonstration. Aucun paiement réel."}
        </p>
      </form>

      <aside className="rounded-2xl border border-border bg-card p-5 h-fit shadow-elegant">
        <h3 className="font-display font-semibold mb-4">{lang === "en" ? "Order summary" : "Récapitulatif"}</h3>
        <div className="space-y-3">
          {detailed.map(({ product, qty }) => (
            <div key={product.slug} className="flex gap-3 items-center">
              <div className="h-14 w-14 rounded-md bg-secondary overflow-hidden border border-border">
                <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-semibold truncate">{product.name}</div>
                <div className="text-xs text-muted-foreground">{t("qty")}: {qty}</div>
              </div>
              <div className="text-sm font-semibold">{formatPrice(product.price * qty)}</div>
            </div>
          ))}
        </div>
        <div className="mt-5 pt-5 border-t border-border flex justify-between text-sm">
          <span className="text-muted-foreground">{t("subtotal")}</span>
          <span className="font-semibold">{formatPrice(subtotal)}</span>
        </div>
      </aside>
    </div>
  );
}
