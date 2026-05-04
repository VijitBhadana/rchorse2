import { createFileRoute } from "@tanstack/react-router";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Racehorse Meds" },
      { name: "description", content: "Get in touch with Racehorse Meds." },
      { property: "og:title", content: "Contact — Racehorse Meds" },
      { property: "og:description", content: "Get in touch with the Racehorse Meds team." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const { lang } = useI18n();
  return (
    <div className="mx-auto max-w-xl px-4 lg:px-8 py-20">
      <h1 className="font-display text-4xl font-bold tracking-tight">{lang === "en" ? "Contact" : "Contact"}</h1>
      <p className="mt-3 text-muted-foreground">
        {lang === "en" ? "Questions? Reach out and the team will respond." : "Des questions ? Écrivez-nous, l'équipe répondra."}
      </p>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          alert(lang === "en" ? "Message sent." : "Message envoyé.");
        }}
        className="mt-8 space-y-4"
      >
        <input required placeholder={lang === "en" ? "Your name" : "Votre nom"} className="w-full h-11 rounded-md border border-border bg-background px-3 text-sm focus:ring-2 focus:ring-ring/40 outline-none" />
        <input required type="email" placeholder={lang === "en" ? "Email" : "Courriel"} className="w-full h-11 rounded-md border border-border bg-background px-3 text-sm focus:ring-2 focus:ring-ring/40 outline-none" />
        <textarea required rows={5} placeholder={lang === "en" ? "Message" : "Message"} className="w-full rounded-md border border-border bg-background p-3 text-sm focus:ring-2 focus:ring-ring/40 outline-none" />
        <button className="h-11 px-6 rounded-full bg-foreground text-background text-sm font-semibold hover:opacity-90">
          {lang === "en" ? "Send" : "Envoyer"}
        </button>
      </form>
    </div>
  );
}
