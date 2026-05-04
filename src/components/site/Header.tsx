import { Link } from "@tanstack/react-router";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { useI18n } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { cn } from "@/lib/utils";
import logo from "@/assets/logo.png";

export function Header() {
  const { lang, setLang, currency, setCurrency, t } = useI18n();
  const { count, setOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navItems = [
    { to: "/shop", label: t("nav_shop") },
    { to: "/stacks", label: t("nav_stacks") },
    { to: "/elite", label: t("nav_elite") },
    { to: "/verify", label: t("nav_verify") },
    { to: "/about", label: t("nav_about") },
  ] as const;

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled ? "bg-background/85 backdrop-blur-xl border-b border-border" : "bg-background/40 backdrop-blur-sm",
      )}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 lg:px-8">
        <Link to="/" className="flex items-center gap-3 group" aria-label="Racehorse Meds">
          <img src={logo} alt="Racehorse Meds" className="h-12 w-auto md:h-14 object-contain" />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-foreground after:transition-all hover:after:w-full"
              activeProps={{ className: "text-foreground after:w-full" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center text-xs rounded-full border border-border overflow-hidden">
            <button
              onClick={() => setCurrency("CAD")}
              className={cn("px-2.5 py-1 transition-colors", currency === "CAD" ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground")}
            >
              CAD
            </button>
            <button
              onClick={() => setCurrency("USD")}
              className={cn("px-2.5 py-1 transition-colors", currency === "USD" ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground")}
            >
              USD
            </button>
          </div>
          <div className="flex items-center text-xs rounded-full border border-border overflow-hidden">
            <button
              onClick={() => setLang("en")}
              aria-label="English"
              className={cn("px-2.5 py-1 transition-colors", lang === "en" ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground")}
            >
              🇬🇧 EN
            </button>
            <button
              onClick={() => setLang("fr")}
              aria-label="Français"
              className={cn("px-2.5 py-1 transition-colors", lang === "fr" ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground")}
            >
              🇫🇷 FR
            </button>
          </div>
          <button
            onClick={() => setOpen(true)}
            className="relative ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border hover:bg-accent transition-colors"
            aria-label={t("cart")}
          >
            <ShoppingBag className="h-4 w-4" />
            {count > 0 && (
              <span className="absolute -top-1 -right-1 h-4 min-w-4 px-1 rounded-full bg-foreground text-background text-[10px] font-semibold grid place-items-center">
                {count}
              </span>
            )}
          </button>
          <button
            onClick={() => setMenu((m) => !m)}
            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-border"
            aria-label="Menu"
          >
            {menu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menu && (
        <div className="md:hidden border-t border-border bg-background">
          <nav className="flex flex-col px-4 py-3">
            {navItems.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setMenu(false)} className="py-2 text-sm font-medium">
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
