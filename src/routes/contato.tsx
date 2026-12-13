import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Clock, Shield } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WHATSAPP_DISPLAY, WHATSAPP_PHONE } from "@/lib/whatsapp";

const TITLE = "Contato Vexa Play — Suporte humano 7 dias pelo WhatsApp";
const DESCRIPTION =
  "Fale com o atendimento oficial do Vexa Play no WhatsApp. Suporte humano todos os dias para teste grátis, ativação, configuração em Smart TV e renovação.";

export const Route = createFileRoute("/contato")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/contato" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          url: `${SITE_URL}/contato`,
          mainEntity: {
            "@type": "Organization",
            name: "Vexa Play",
            contactPoint: {
              "@type": "ContactPoint",
              telephone: `+${WHATSAPP_PHONE}`,
              contactType: "customer support",
              availableLanguage: ["Portuguese"],
              areaServed: "BR",
            },
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Contato", item: `${SITE_URL}/contato` },
          ],
        }),
      },
    ],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <div className="pt-28">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Contato" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Atendimento Vexa Play"
          title={
            <>
              Fale direto com a{" "}
              <span className="vexa-gradient-text">equipe Vexa Play</span>
            </>
          }
          description="Atendimento humano real pelo WhatsApp oficial, 7 dias por semana. Selecione o assunto abaixo para iniciar sua conversa agora mesmo."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[
            {
              icon: MessageCircle,
              t: "Assinatura e Teste Grátis",
              d: "Quer experimentar o catálogo 4K antes de assinar ou liberar um plano novo em minutos?",
              k: "Assinatura e Teste Vexa Play",
            },
            {
              icon: Clock,
              t: "Renovação de Plano",
              d: "Seu acesso está perto de vencer? Renove sem interrupção e preserve todos os seus favoritos.",
              k: "Renovação Vexa Play",
            },
            {
              icon: Shield,
              t: "Suporte Técnico",
              d: "Precisa configurar Smart TV, TV Box, Fire Stick ou ajustar codec H265? Resolvemos com você.",
              k: "Suporte Técnico Vexa Play",
            },
          ].map(({ icon: Icon, t, d, k }) => (
            <article
              key={t}
              className="vexa-card flex flex-col rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-pink-500/40"
            >
              <div className="grid size-12 place-items-center rounded-2xl border border-purple-400/30 bg-gradient-to-br from-[#A855F7]/20 to-[#EC4899]/15 text-[#D8B4FE]">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-display text-xl font-bold text-[#FAF5FF]">{t}</h2>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#B8A8CF]">{d}</p>
              <div className="mt-6">
                <WhatsAppButton keyword={k} label="Abrir WhatsApp" variant="whatsapp" size="sm" />
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 vexa-card-halo rounded-3xl p-10 text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C084FC]">
            Atendimento humano • 7 dias por semana
          </p>
          <p className="mt-3 font-display text-2xl font-bold text-[#FAF5FF] sm:text-3xl">
            WhatsApp oficial: {WHATSAPP_DISPLAY}
          </p>
          <div className="mt-6">
            <WhatsAppButton
              keyword="Atendimento Geral Vexa Play"
              label="Iniciar conversa agora"
              variant="whatsapp"
              size="md"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
