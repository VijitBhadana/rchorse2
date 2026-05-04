import { createContext, useContext, useEffect, useState, ReactNode } from "react";

export type Lang = "en" | "fr";
export type Currency = "CAD" | "USD";

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  t: (key: keyof typeof dict.en) => string;
  formatPrice: (cad: number) => string;
};

const dict = {
  en: {
    nav_shop: "Shop",
    nav_stacks: "Stacks",
    nav_elite: "Elite Series",
    nav_about: "About",
    shop_now: "Shop Now",
    explore_stack: "Explore Stack",
    add_to_cart: "Add to Cart",
    buy_now: "Buy Now",
    build_stack: "Build Your Stack",
    canadian_brand: "Canadian Brand",
    premium_series: "Premium Series",
    built_for_athletes: "Built for Athletes",
    high_quality: "High Quality Standards",
    cart: "Cart",
    cart_empty: "Your cart is empty.",
    subtotal: "Subtotal",
    checkout: "Checkout",
    continue_shopping: "Continue shopping",
    related: "You may also like",
    benefits: "Key Benefits",
    ingredients: "Ingredients",
    usage: "Usage",
    all_products: "All Products",
    filter_all: "All",
    place_order: "Place Order",
    order_confirmed: "Order confirmed",
    order_thanks: "Thank you. A confirmation has been sent to your email.",
    back_home: "Back to home",
    qty: "Qty",
    remove: "Remove",
    nav_verify: "Verify",
    verify_title: "Verify Authenticity",
    verify_subtitle: "Scratch the silver panel on your bottle and enter the unique code to confirm it is a genuine Racehorse Meds product. Each code can only be verified once.",
    verify_placeholder: "Enter your code (e.g. RHM-DEMO-0001)",
    verify_cta: "Verify Product",
    verify_checking: "Checking…",
    verify_success: "Authentic Product",
    verify_success_msg: "This product has been verified as a genuine Racehorse Meds item.",
    verify_used: "Code Already Used",
    verify_used_msg: "This code has already been verified. If you did not perform this verification, the product may be counterfeit. Please contact support.",
    verify_invalid: "Invalid Code",
    verify_invalid_msg: "We could not find this code in our database. Please double-check the code or contact support — your product may be counterfeit.",
    verify_batch: "Batch",
    verify_mfg: "Manufactured",
    verify_exp: "Expires",
    verify_when: "Verified on",
    verify_help: "Try demo codes: RHM-DEMO-0001 to RHM-DEMO-0004",
    free_shipping: "Free shipping over $150",
    fast_dispatch: "Ships within 24h from Canada",
    easy_returns: "30-day satisfaction guarantee",
    secure_checkout: "Secure encrypted checkout",
    value_per_serving: "per serving",
    servings: "servings",
    save_vs: "Save vs. competitors",
    in_stock: "In stock — ready to ship",
    why_choose: "Why athletes choose this",
  },
  fr: {
    nav_shop: "Boutique",
    nav_stacks: "Stacks",
    nav_elite: "Série Élite",
    nav_about: "À propos",
    shop_now: "Acheter Maintenant",
    explore_stack: "Découvrir les Stacks",
    add_to_cart: "Ajouter au panier",
    buy_now: "Acheter",
    build_stack: "Composez votre stack",
    canadian_brand: "Marque canadienne",
    premium_series: "Série premium",
    built_for_athletes: "Conçu pour les athlètes",
    high_quality: "Standards de qualité élevés",
    cart: "Panier",
    cart_empty: "Votre panier est vide.",
    subtotal: "Sous-total",
    checkout: "Paiement",
    continue_shopping: "Continuer les achats",
    related: "Vous pourriez aussi aimer",
    benefits: "Bénéfices clés",
    ingredients: "Ingrédients",
    usage: "Utilisation",
    all_products: "Tous les produits",
    filter_all: "Tous",
    place_order: "Confirmer la commande",
    order_confirmed: "Commande confirmée",
    order_thanks: "Merci. Une confirmation a été envoyée à votre courriel.",
    back_home: "Retour à l'accueil",
    qty: "Qté",
    remove: "Retirer",
    nav_verify: "Vérifier",
    verify_title: "Vérifier l'authenticité",
    verify_subtitle: "Grattez le panneau argenté sur votre bouteille et entrez le code unique pour confirmer qu'il s'agit d'un produit Racehorse Meds authentique. Chaque code ne peut être vérifié qu'une seule fois.",
    verify_placeholder: "Entrez votre code (ex. RHM-DEMO-0001)",
    verify_cta: "Vérifier le produit",
    verify_checking: "Vérification…",
    verify_success: "Produit authentique",
    verify_success_msg: "Ce produit est confirmé comme un article Racehorse Meds authentique.",
    verify_used: "Code déjà utilisé",
    verify_used_msg: "Ce code a déjà été vérifié. Si ce n'est pas vous, le produit pourrait être contrefait. Contactez le support.",
    verify_invalid: "Code invalide",
    verify_invalid_msg: "Nous n'avons pas trouvé ce code. Vérifiez à nouveau ou contactez le support — votre produit pourrait être contrefait.",
    verify_batch: "Lot",
    verify_mfg: "Fabriqué",
    verify_exp: "Expire",
    verify_when: "Vérifié le",
    verify_help: "Codes démo : RHM-DEMO-0001 à RHM-DEMO-0004",
    free_shipping: "Livraison gratuite à partir de 150 $",
    fast_dispatch: "Expédié sous 24 h depuis le Canada",
    easy_returns: "Garantie satisfaction 30 jours",
    secure_checkout: "Paiement sécurisé et chiffré",
    value_per_serving: "par portion",
    servings: "portions",
    save_vs: "Économisez vs concurrents",
    in_stock: "En stock — prêt à expédier",
    why_choose: "Pourquoi les athlètes le choisissent",
  },
} as const;

const I18nCtx = createContext<Ctx | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");
  const [currency, setCurrencyState] = useState<Currency>("CAD");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const l = localStorage.getItem("rh_lang") as Lang | null;
    const c = localStorage.getItem("rh_currency") as Currency | null;
    if (l === "en" || l === "fr") setLangState(l);
    if (c === "CAD" || c === "USD") setCurrencyState(c);
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    if (typeof window !== "undefined") localStorage.setItem("rh_lang", l);
  };
  const setCurrency = (c: Currency) => {
    setCurrencyState(c);
    if (typeof window !== "undefined") localStorage.setItem("rh_currency", c);
  };

  const t = (key: keyof typeof dict.en) => dict[lang][key];

  const formatPrice = (cad: number) => {
    const usdRate = 0.74;
    const value = currency === "CAD" ? cad : cad * usdRate;
    return new Intl.NumberFormat(lang === "fr" ? "fr-CA" : "en-CA", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <I18nCtx.Provider value={{ lang, setLang, currency, setCurrency, t, formatPrice }}>
      {children}
    </I18nCtx.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nCtx);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}
