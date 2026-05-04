import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ShieldCheck, ShieldAlert, ShieldX, Loader2, Sparkles } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { supabase } from "@/integrations/supabase/client";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/verify")({
  head: () => ({
    meta: [
      { title: "Verify Authenticity — Racehorse Meds" },
      { name: "description", content: "Verify your Racehorse Meds product is genuine. Scratch the code on your bottle and check it on our official site." },
      { property: "og:title", content: "Verify Authenticity — Racehorse Meds" },
      { property: "og:description", content: "Confirm your product is a genuine Racehorse Meds item. Each code can be verified once." },
    ],
  }),
  component: VerifyPage,
});

type Status = "verified" | "already_used" | "invalid";
type Result = {
  status: Status;
  product_name: string | null;
  product_slug: string | null;
  batch: string | null;
  manufactured_at: string | null;
  expires_at: string | null;
  verified_at: string | null;
};

function VerifyPage() {
  const { t, lang } = useI18n();
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim() || loading) return;
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const { data, error } = await supabase.rpc("verify_product_code", {
        _code: code,
      });
      if (error) throw error;
      const row = Array.isArray(data) ? data[0] : (data as any);
      if (!row) {
        setResult({
          status: "invalid",
          product_name: null,
          product_slug: null,
          batch: null,
          manufactured_at: null,
          expires_at: null,
          verified_at: null,
        });
      } else {
        setResult(row as Result);
      }
    } catch (err: any) {
      setError(err?.message ?? "Unable to verify right now. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const fmtDate = (d: string | null) => {
    if (!d) return "—";
    try {
      return new Date(d).toLocaleDateString(lang === "fr" ? "fr-CA" : "en-CA", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return d;
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-4 lg:px-8 py-16">
      <div className="text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-3 py-1 text-[11px] uppercase tracking-[0.2em] font-semibold text-muted-foreground">
          <Sparkles className="h-3 w-3" /> Authenticity Check
        </div>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl font-bold tracking-tight">
          {t("verify_title")}
        </h1>
        <p className="mt-4 text-muted-foreground max-w-xl mx-auto">{t("verify_subtitle")}</p>
      </div>

      <form
        onSubmit={submit}
        className="mt-10 rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-elegant"
      >
        <label htmlFor="code" className="text-xs uppercase tracking-[0.18em] font-semibold text-muted-foreground">
          Code
        </label>
        <div className="mt-3 flex flex-col sm:flex-row gap-3">
          <input
            id="code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={t("verify_placeholder")}
            autoComplete="off"
            spellCheck={false}
            className="flex-1 h-12 rounded-full border border-border bg-background px-5 text-sm font-mono tracking-wider uppercase outline-none focus:ring-2 focus:ring-foreground/20"
          />
          <button
            type="submit"
            disabled={loading || !code.trim()}
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-6 text-sm font-semibold text-background hover:opacity-90 disabled:opacity-50 transition"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> {t("verify_checking")}
              </>
            ) : (
              <>
                <ShieldCheck className="h-4 w-4" /> {t("verify_cta")}
              </>
            )}
          </button>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">{t("verify_help")}</p>

        {error && (
          <div className="mt-6 rounded-2xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
            {error}
          </div>
        )}

        {result && <ResultCard result={result} fmtDate={fmtDate} />}
      </form>

      <div className="mt-8 text-center text-sm text-muted-foreground">
        <Link to="/shop" className="underline-offset-4 hover:underline">
          ← Back to shop
        </Link>
      </div>
    </div>
  );
}

function ResultCard({
  result,
  fmtDate,
}: {
  result: Result;
  fmtDate: (d: string | null) => string;
}) {
  const { t } = useI18n();

  const config = {
    verified: {
      icon: ShieldCheck,
      title: t("verify_success"),
      msg: t("verify_success_msg"),
      classes: "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
      iconClasses: "bg-emerald-500 text-white",
    },
    already_used: {
      icon: ShieldAlert,
      title: t("verify_used"),
      msg: t("verify_used_msg"),
      classes: "border-amber-500/40 bg-amber-500/10 text-amber-700 dark:text-amber-400",
      iconClasses: "bg-amber-500 text-white",
    },
    invalid: {
      icon: ShieldX,
      title: t("verify_invalid"),
      msg: t("verify_invalid_msg"),
      classes: "border-destructive/40 bg-destructive/10 text-destructive",
      iconClasses: "bg-destructive text-destructive-foreground",
    },
  } as const;

  const c = config[result.status];
  const Icon = c.icon;
  const showDetails = result.status !== "invalid" && result.product_name;

  return (
    <div className={cn("mt-6 rounded-2xl border p-5 sm:p-6", c.classes)}>
      <div className="flex items-start gap-4">
        <div className={cn("h-12 w-12 shrink-0 rounded-full grid place-items-center", c.iconClasses)}>
          <Icon className="h-6 w-6" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="font-display text-xl font-bold">{c.title}</div>
          <p className="mt-1 text-sm opacity-90">{c.msg}</p>

          {showDetails && (
            <dl className="mt-5 grid sm:grid-cols-2 gap-x-6 gap-y-3 text-sm text-foreground">
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">Product</dt>
                <dd className="font-medium">{result.product_name}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">{t("verify_batch")}</dt>
                <dd className="font-medium font-mono">{result.batch ?? "—"}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">{t("verify_mfg")}</dt>
                <dd className="font-medium">{fmtDate(result.manufactured_at)}</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">{t("verify_exp")}</dt>
                <dd className="font-medium">{fmtDate(result.expires_at)}</dd>
              </div>
              {result.verified_at && (
                <div className="sm:col-span-2">
                  <dt className="text-[11px] uppercase tracking-wider text-muted-foreground">{t("verify_when")}</dt>
                  <dd className="font-medium">{fmtDate(result.verified_at)}</dd>
                </div>
              )}
            </dl>
          )}
        </div>
      </div>
    </div>
  );
}
