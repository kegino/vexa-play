import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Como Ativar o Vexa Play — Guia passo a passo em minutos";
const DESCRIPTION =
  "Veja como instalar, configurar e ativar o Vexa Play na Smart TV, TV Box Android, Fire Stick ou celular em poucos minutos com suporte humano no WhatsApp.";

const STEPS = [
  {
    n: "01",
    t: "Escolha seu plano ou peça um teste grátis",
    d: "Você pode validar o catálogo primeiro sem custo ou escolher diretamente entre os planos Mensal, Trimestral, Semestral ou Anual.",
  },
  {
    n: "02",
    t: "Informe o aparelho no WhatsApp",
    d: "Diga à nossa equipe se você vai assistir em Smart TV Samsung, LG, Android TV, TV Box, Fire Stick, celular ou computador.",
  },
  {
    n: "03",
    t: "Instale o aplicativo recomendado",
    d: "Enviamos o nome exato do player compatível disponível na loja oficial do seu dispositivo — leve, rápido e em português.",
  },
  {
    n: "04",
    t: "Receba suas credenciais Vexa Play",
    d: "Após a confirmação do teste ou pagamento via Pix/cartão, você recebe seu login e lista M3U/HLS em poucos minutos.",
  },
  {
    n: "05",
    t: "Carregue a grade 4K e salve favoritos",
    d: "Insira os dados no player e aguarde alguns segundos para desbloquear mais de 35.000 canais, filmes, séries e esportes.",
  },
  {
    n: "06",
    t: "Conte com suporte humano sempre que precisar",
    d: "Precisou ajustar H265, trocar de televisão ou renovar? Nossa equipe atende 7 dias por semana no WhatsApp oficial.",
  },
];

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/como-funciona" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "Como ativar o Vexa Play",
          description: DESCRIPTION,
          step: STEPS.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.t,
            text: s.d,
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
            {
              "@type": "ListItem",
              position: 2,
              name: "Como Funciona",
              item: `${SITE_URL}/como-funciona`,
            },
          ],
        }),
      },
    ],
  }),
  component: ComoFunciona,
});

function ComoFunciona() {
  return (
    <div className="pt-28">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Como Funciona" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Passo a Passo"
          title={
            <>
              Como ativar o Vexa Play em{" "}
              <span className="vexa-gradient-text">poucos minutos</span>
            </>
          }
          description="Sem técnicos em casa, sem cabos extras e sem complicação. Acompanhe o fluxo completo do primeiro contato até a sua tela em 4K."
        />

        <ol className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s) => (
            <li
              key={s.n}
              className="vexa-card rounded-3xl p-7 transition-all duration-300 hover:-translate-y-1 hover:border-pink-500/40"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-2xl vexa-gradient-btn font-display text-base font-bold text-[#FAF5FF]">
                {s.n}
              </span>
              <h2 className="mt-5 font-display text-xl font-bold text-[#FAF5FF]">{s.t}</h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#B8A8CF]">{s.d}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 flex flex-col justify-center gap-3.5 sm:flex-row">
          <WhatsAppButton
            keyword="Como Ativar Vexa Play"
            label="Falar no WhatsApp e Ativar"
            variant="whatsapp"
            size="lg"
          />
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword="Assinatura Vexa Play 4K"
            label="Assinar Agora"
            variant="primary"
            size="lg"
          />
        </div>
      </section>
    </div>
  );
}
