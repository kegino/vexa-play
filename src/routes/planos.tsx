import { createFileRoute } from "@tanstack/react-router";
import { ShieldCheck, Sparkles, CheckCircle2 } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Planos Vexa Play — Assinatura 4K a partir de R$35/mês";
const DESCRIPTION =
  "Confira os planos oficiais do Vexa Play: Mensal R$35, Trimestral R$90, Semestral R$170 e Anual R$280. Mais de 35.000 canais em 4K, filmes, séries e futebol sem travar.";

const GUARANTEES = [
  "Liberação rápida após confirmação via Pix, cartão ou boleto",
  "Mesmo catálogo completo de 35.000+ canais em todos os períodos",
  "Sem fidelidade e sem cobrança automática no cartão",
  "Suporte humano 7 dias por semana pelo WhatsApp",
];

export const Route = createFileRoute("/planos")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/planos" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: "Planos Vexa Play",
          url: `${SITE_URL}/planos`,
          itemListElement: PLANS.map((p, i) => ({
            "@type": "Offer",
            position: i + 1,
            name: `Vexa Play ${p.name}`,
            price: p.price.replace(/[^\d]/g, ""),
            priceCurrency: "BRL",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/planos`,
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
            { "@type": "ListItem", position: 2, name: "Planos", item: `${SITE_URL}/planos` },
          ],
        }),
      },
    ],
  }),
  component: PlanosPage,
});

function PlanosPage() {
  return (
    <div className="pt-28">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Planos" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Planos Vexa Play"
          title={
            <>
              Assinatura transparente com{" "}
              <span className="vexa-gradient-text">catálogo completo em 4K</span>
            </>
          }
          description="Escolha a duração que melhor cabe na sua rotina. Todos os planos liberam mais de 35.000 canais ao vivo, filmes, séries, esportes e suporte humano."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {GUARANTEES.map((item) => (
            <div
              key={item}
              className="vexa-card flex items-start gap-3 rounded-2xl p-4 text-sm text-[#B8A8CF]"
            >
              <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[#EC4899]" aria-hidden="true" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        <div className="mt-16 relative overflow-hidden rounded-3xl border border-pink-400/30 bg-gradient-to-br from-[#6D28D9]/85 via-[#9333EA]/80 to-[#DB2777]/80 p-8 sm:p-12 text-center shadow-[0_24px_70px_-20px_rgba(168,85,247,0.55)]">
          <div className="relative mx-auto max-w-2xl">
            <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0B0714]/40 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF5FF]">
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              Compra segura e ativação imediata
            </div>
            <h2 className="mt-4 font-display text-2xl font-bold text-[#FAF5FF] sm:text-4xl">
              Quer experimentar antes de fechar o plano anual?
            </h2>
            <p className="mt-3 text-[#FAF5FF]/90">
              Solicite seu teste grátis do Vexa Play no WhatsApp ou conclua sua assinatura agora
              pelo link oficial com atendimento imediato.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3.5 sm:flex-row">
              <WhatsAppButton
                keyword="Teste Grátis Planos Vexa Play"
                label="Solicitar Teste Grátis"
                variant="whatsapp"
                size="lg"
              />
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinatura Vexa Play 4K"
                label="Assinar Agora"
                variant="secondary"
                size="lg"
                className="bg-[#0B0714]/80 border-white/30 hover:bg-[#0B0714]"
              />
            </div>
            <p className="mt-4 inline-flex items-center gap-1.5 text-xs text-[#FAF5FF]/80">
              <Sparkles className="size-3.5" aria-hidden="true" />
              Economize até R$140 por ano escolhendo o Plano Anual Vexa Play
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
