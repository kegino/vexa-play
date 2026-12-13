import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FULL_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const TITLE = "FAQ Vexa Play — Perguntas frequentes sobre planos, 4K e ativação";
const DESCRIPTION =
  "Tire todas as dúvidas sobre o Vexa Play: aparelhos compatíveis, internet ideal para 4K H265, controle parental, telas simultâneas, teste grátis e renovação.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/faq" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FULL_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "FAQ", item: `${SITE_URL}/faq` },
          ],
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <div className="pt-28">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "FAQ" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="FAQ Vexa Play"
          title={
            <>
              Perguntas <span className="vexa-gradient-text">frequentes</span>
            </>
          }
          description="Tudo o que você precisa saber antes de pedir seu teste grátis ou ativar um plano no Vexa Play."
        />

        <div className="mt-14">
          <FaqAccordion items={FULL_FAQ} />
        </div>

        <div className="mt-14 text-center">
          <WhatsAppButton
            keyword="Dúvidas Vexa Play"
            label="Falar com a equipe Vexa Play"
            variant="whatsapp"
            size="lg"
          />
        </div>
      </section>
    </div>
  );
}
