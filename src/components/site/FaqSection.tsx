import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { useI18n } from "@/lib/i18n";

export function FaqSection() {
  const { lang } = useI18n();
  const faqs = [
    {
      q: { en: "How do I verify my product is authentic?", fr: "Comment vérifier l'authenticité de mon produit ?" },
      a: { en: "Every box ships with a unique scratch-off code. Visit the Verify page, enter your code, and instantly confirm batch, manufacture date and expiry — straight from our database.",
           fr: "Chaque boîte contient un code à gratter unique. Allez sur la page Vérifier, entrez votre code et confirmez instantanément le lot, la date de fabrication et l'expiration." },
    },
    {
      q: { en: "Where are your formulations manufactured?", fr: "Où sont fabriquées vos formulations ?" },
      a: { en: "All Racehorse Meds formulations are produced in Quebec, Canada under pharma-grade standards and third-party tested for purity and potency.",
           fr: "Toutes nos formulations sont produites au Québec, Canada, selon des normes qualité pharma et testées indépendamment pour la pureté et la puissance." },
    },
    {
      q: { en: "How fast is shipping?", fr: "Quels sont les délais d'expédition ?" },
      a: { en: "Orders placed before 2 PM EST ship the same business day via express courier. Free shipping on orders over $150 CAD.",
           fr: "Les commandes passées avant 14h HE sont expédiées le jour même via courrier express. Livraison gratuite dès 150 $ CAD." },
    },
    {
      q: { en: "Can I combine multiple products into a stack?", fr: "Puis-je combiner plusieurs produits en stack ?" },
      a: { en: "Absolutely. Use our Stack Builder to combine formulations engineered to amplify each other — fat loss, performance, conditioning.",
           fr: "Bien sûr. Utilisez notre Stack Builder pour combiner des formulations conçues pour s'amplifier mutuellement." },
    },
    {
      q: { en: "What is your return policy?", fr: "Quelle est votre politique de retour ?" },
      a: { en: "We offer a 30-day satisfaction guarantee on all unopened products. Contact our team and we'll take care of it.",
           fr: "Garantie satisfaction de 30 jours sur tous les produits non ouverts. Contactez notre équipe et on s'en occupe." },
    },
  ];
  return (
    <section className="mx-auto max-w-4xl px-4 lg:px-8 pb-24">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] text-gradient-gold font-semibold mb-3">
          <span className="h-px w-8 bg-gold/60" />
          FAQ
          <span className="h-px w-8 bg-gold/60" />
        </div>
        <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-gradient-ink">
          {lang === "en" ? "Questions, answered." : "Vos questions, nos réponses."}
        </h2>
      </div>
      <Accordion type="single" collapsible className="w-full">
        {faqs.map((f, i) => (
          <AccordionItem key={i} value={`item-${i}`} className="border-b border-foreground/8">
            <AccordionTrigger className="text-left font-display text-base sm:text-lg font-semibold hover:text-brand transition py-5">
              {f.q[lang]}
            </AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-5">
              {f.a[lang]}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
