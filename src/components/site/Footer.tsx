import { Link } from "@tanstack/react-router";
import { Instagram, Facebook, Youtube, ShieldCheck, Truck, Lock } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import logo from "@/assets/logo.png";

export function Footer() {
  const { lang } = useI18n();
  return (
    <footer className="mt-24 relative bg-cream/40 border-t border-foreground/8">
      <div className="gold-line" />

      {/* Trust strip */}
      <div className="border-b border-foreground/8">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 py-6 grid grid-cols-1 sm:grid-cols-3 gap-4 text-center sm:text-left">
          {[
            { Icon: Truck, en: "Free shipping over $150 CAD", fr: "Livraison gratuite dès 150 $ CAD" },
            { Icon: ShieldCheck, en: "Lab-verified, batch-traceable", fr: "Vérifié en labo, lot traçable" },
            { Icon: Lock, en: "256-bit encrypted checkout", fr: "Paiement chiffré 256 bits" },
          ].map(({ Icon, en, fr }, i) => (
            <div key={i} className="flex items-center gap-3 justify-center sm:justify-start">
              <div className="h-9 w-9 rounded-full bg-background border border-foreground/10 grid place-items-center">
                <Icon className="h-4 w-4 text-foreground/70" />
              </div>
              <span className="text-xs font-medium text-foreground/80">{lang === "en" ? en : fr}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 lg:px-8 py-14 grid gap-10 md:grid-cols-4">
        <div>
          <Link to="/" className="inline-flex items-center gap-2">
            <img src={logo} alt="Racehorse Meds" className="h-12 w-auto object-contain" />
          </Link>
          <p className="mt-4 text-sm text-muted-foreground max-w-xs leading-relaxed">
            {lang === "en"
              ? "Premium Canadian formulations engineered for serious athletes. Pharma-grade. Batch-verified."
              : "Formulations canadiennes premium conçues pour les athlètes sérieux. Qualité pharma. Lot vérifié."}
          </p>
          <div className="mt-5 flex gap-2">
            {[Instagram, Facebook, Youtube].map((Icon, i) => (
              <a key={i} href="#" aria-label="social" className="h-9 w-9 grid place-items-center rounded-full border border-foreground/10 bg-background hover:border-gold/60 hover:text-brand transition">
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-[10px] uppercase tracking-[0.3em] font-semibold mb-4 text-gradient-gold">{lang === "en" ? "Shop" : "Boutique"}</h4>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            <li><Link to="/shop" className="hover:text-brand transition">{lang === "en" ? "All products" : "Tous les produits"}</Link></li>
            <li><Link to="/stacks" className="hover:text-brand transition">Stacks</Link></li>
            <li><Link to="/elite" className="hover:text-brand transition">{lang === "en" ? "Elite Series" : "Série Élite"}</Link></li>
            <li><Link to="/verify" className="hover:text-brand transition">{lang === "en" ? "Verify Authenticity" : "Vérifier l'authenticité"}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-[10px] uppercase tracking-[0.3em] font-semibold mb-4 text-gradient-gold">{lang === "en" ? "Brand" : "Marque"}</h4>
          <ul className="space-y-2.5 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-brand transition">{lang === "en" ? "About" : "À propos"}</Link></li>
            <li><Link to="/contact" className="hover:text-brand transition">{lang === "en" ? "Contact" : "Contact"}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-[10px] uppercase tracking-[0.3em] font-semibold mb-4 text-gradient-gold">{lang === "en" ? "Newsletter" : "Infolettre"}</h4>
          <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
            {lang === "en" ? "Be the first to know about elite drops & exclusive releases." : "Soyez les premiers informés des sorties Élite et exclusives."}
          </p>
          <form className="flex gap-2">
            <input
              type="email"
              required
              placeholder={lang === "en" ? "your@email.com" : "votre@courriel.com"}
              className="flex-1 h-11 rounded-full border border-foreground/15 bg-background px-4 text-sm outline-none focus:ring-2 focus:ring-gold/40 focus:border-gold/50 transition"
            />
            <button className="h-11 px-5 rounded-full bg-foreground text-background text-sm font-semibold hover:bg-brand transition shadow-elegant">
              {lang === "en" ? "Join" : "Rejoindre"}
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-foreground/8">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 py-5 text-xs text-muted-foreground flex flex-col sm:flex-row gap-3 justify-between items-center">
          <div>© {new Date().getFullYear()} Racehorse Meds. {lang === "en" ? "All rights reserved." : "Tous droits réservés."}</div>
          <div className="flex items-center gap-3">
            <span className="opacity-70">VISA</span>
            <span className="opacity-70">MASTERCARD</span>
            <span className="opacity-70">AMEX</span>
            <span className="opacity-70">INTERAC</span>
            <span className="ml-2">🇨🇦 {lang === "en" ? "Proudly Canadian" : "Fièrement canadien"}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
