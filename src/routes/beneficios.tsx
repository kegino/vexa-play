import { createFileRoute } from "@tanstack/react-router";
import {
  Zap,
  ShieldCheck,
  Tv,
  Film,
  Trophy,
  Headphones,
  Wifi,
  MonitorPlay,
  Globe,
  Sparkles,
} from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Benefícios do Vexa Play — Streaming 4K HDR sem travamentos";
const DESCRIPTION =
  "Descubra por que milhares de clientes escolhem o Vexa Play: 35.000+ canais em 4K, codec H265 sem travar, filmes, séries, esportes ao vivo e suporte humano 7 dias.";

const BENEFITS = [
  {
    icon: Zap,
    t: "Troca instantânea e zero travamento",
    d: "Infraestrutura em codec H265 (HEVC) com rotas brasileiras reduz o peso da transmissão e evita congelamentos.",
  },
  {
    icon: Tv,
    t: "Mais de 35.000 canais ao vivo",
    d: "Grade nacional, regional e internacional organizada por categorias em 4K, Full HD, HD e SD.",
  },
  {
    icon: Film,
    t: "Biblioteca VOD atualizada diariamente",
    d: "Filmes em lançamento, sagas completas, séries premiadas e animações infantis dubladas e legendadas.",
  },
  {
    icon: Trophy,
    t: "Futebol, lutas e esportes ao vivo",
    d: "Brasileirão, Libertadores, Champions League, UFC, F1, NBA e pay-per-view inclusos sem custo extra.",
  },
  {
    icon: MonitorPlay,
    t: "Compatibilidade multi-telas",
    d: "Funciona em Smart TV Samsung, LG, Android TV, Roku, TV Box, Fire Stick, iPhone, Android, PC e MAG.",
  },
  {
    icon: Globe,
    t: "M3U, MAG, HLS, MPEGTS e RTMP",
    d: "Total liberdade para usar seu player favorito com os principais protocolos de streaming modernos.",
  },
  {
    icon: Wifi,
    t: "Desempenho estável em horários de pico",
    d: "Servidores balanceados para suportar clássicos de futebol e estreias sem queda de bitrate.",
  },
  {
    icon: ShieldCheck,
    t: "Pagamento protegido e controle parental",
    d: "Pix, cartão ou boleto em checkout oficial e proteção por senha para a categoria Adulto (+18).",
  },
  {
    icon: Headphones,
    t: "Suporte humano 7 dias no WhatsApp",
    d: "Equipe real pronta para orientar instalação, ajustes de player e renovação sem respostas robóticas.",
  },
];

export const Route = createFileRoute("/beneficios")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/beneficios" }),
    scripts: [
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
              name: "Benefícios",
              item: `${SITE_URL}/beneficios`,
            },
          ],
        }),
      },
    ],
  }),
  component: BeneficiosPage,
});

function BeneficiosPage() {
  return (
    <div className="pt-28">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Benefícios" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Diferenciais Vexa Play"
          title={
            <>
              Por que o Vexa Play entrega uma{" "}
              <span className="vexa-gradient-text">experiência superior</span>
            </>
          }
          description="Cada detalhe da plataforma foi projetado para quem busca qualidade cinematográfica em 4K, catálogo sempre vivo e atendimento de verdade."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, t, d }) => (
            <article
              key={t}
              className="group vexa-card rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-pink-500/40"
            >
              <div className="grid size-12 place-items-center rounded-xl border border-purple-400/30 bg-gradient-to-br from-[#A855F7]/20 to-[#EC4899]/15 text-[#D8B4FE] transition-colors group-hover:text-[#F472B6]">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#FAF5FF]">{t}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#B8A8CF]">{d}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 relative overflow-hidden rounded-3xl border border-pink-400/35 bg-gradient-to-br from-[#6D28D9] via-[#9333EA] to-[#DB2777] p-10 text-center shadow-[0_24px_75px_-20px_rgba(168,85,247,0.6)]">
          <div className="relative mx-auto max-w-2xl">
            <Sparkles className="mx-auto size-8 text-[#FAF5FF]" aria-hidden="true" />
            <h2 className="mt-4 font-display text-3xl font-bold text-[#FAF5FF] sm:text-4xl">
              Valide todos esses benefícios ao vivo no seu aparelho
            </h2>
            <p className="mt-3 text-[#FAF5FF]/90">
              Peça agora seu teste grátis pelo WhatsApp sem informar cartão de crédito e descubra a
              fluidez do Vexa Play em 4K.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3.5 sm:flex-row">
              <WhatsAppButton
                keyword="Teste Grátis Benefícios Vexa Play"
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
          </div>
        </div>
      </section>
    </div>
  );
}
