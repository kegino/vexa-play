import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Sparkles,
  Tv,
  Film,
  Smartphone,
  Cpu,
  Trophy,
  Headphones,
  ArrowRight,
  Clock,
  Play,
} from "lucide-react";
import { canonicalUrl, pageMeta, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { POSTS } from "@/content/posts";
import heroBg from "@/assets/hero-bg.webp";

const TITLE = "Vexa Play — Streaming 4K moderno com 35.000+ canais, filmes e séries";
const DESCRIPTION =
  "Conheça o Vexa Play: streaming em 4K HDR sem travamentos com mais de 35.000 canais ao vivo, filmes, séries e futebol. Ativação rápida em Smart TV, TV Box e celular. Teste grátis no WhatsApp.";

const BENTO_TOP = [
  {
    icon: Tv,
    badge: "Cinema 4K HDR + H265",
    title: "Interface moderna e reprodução 4K fluida",
    desc: "Navegue por categorias limpas com troca instantânea de canais, guia EPG completo e transmissão em 4K, Full HD, HD e SD calibrada para telas grandes e pequenas.",
    pills: ["4K HDR", "Codec H265", "Troca Rápida"],
  },
  {
    icon: Film,
    badge: "35.000+ Canais & VOD Diário",
    title: "Biblioteca completa de filmes, séries e lançamentos",
    desc: "Estreias do cinema, temporadas completas dubladas e legendadas, programação infantil e canais 24h atualizados todos os dias sem custo extra na assinatura.",
    pills: ["Dublado & Legendado", "Kids & Desenhos", "Adulto (+18) com PIN"],
  },
];

const BENTO_BOTTOM = [
  {
    icon: Smartphone,
    title: "Multi-dispositivos sem burocracia",
    desc: "Roda em Smart TV Samsung, LG, Android TV, TV Box, Fire Stick, iPhone, Android, PC e receptores MAG.",
  },
  {
    icon: Cpu,
    title: "Estabilidade H265 sem travar",
    desc: "Rotas dedicadas no Brasil e compressão moderna mantêm o sinal firme nos horários de maior pico.",
  },
  {
    icon: Trophy,
    title: "Futebol e esportes ao vivo",
    desc: "Brasileirão, Libertadores, Champions League, UFC, Fórmula 1, NBA e eventos PPV em canais dedicados.",
  },
  {
    icon: Headphones,
    title: "Onboarding humano no WhatsApp",
    desc: "Nossa equipe acompanha sua instalação do zero e responde 7 dias por semana com pessoas reais.",
  },
];

const STEPS = [
  {
    n: "01",
    title: "Instale o Vexa Play no seu aparelho",
    desc: "Baixe o aplicativo compatível na sua Smart TV, TV Box Android, Fire Stick ou celular com a indicação da nossa equipe.",
  },
  {
    n: "02",
    title: "Solicite seu acesso ou teste no WhatsApp",
    desc: "Peça seu teste grátis ou escolha seu plano (Mensal a Anual) e receba seus dados de ativação em poucos minutos.",
  },
  {
    n: "03",
    title: "Desbloqueie 35.000+ canais e filmes em 4K",
    desc: "Insira o login ou lista M3U enviada, salve seus favoritos e curta cinema, séries e futebol ao vivo sem travar.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      image: "/og-image.webp",
    }),
    links: [
      { rel: "canonical", href: canonicalUrl("/") },
      { rel: "preload", as: "image", href: heroBg, fetchpriority: "high" } as any,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "Vexa Play — Assinatura Streaming 4K",
          category: "Streaming IPTV",
          brand: { "@type": "Brand", name: "Vexa Play" },
          description: DESCRIPTION,
          image: `${SITE_URL}/og-image.webp`,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            bestRating: "5",
            reviewCount: "6530",
          },
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "BRL",
            lowPrice: "35",
            highPrice: "280",
            offerCount: PLANS.length,
            url: `${SITE_URL}/planos`,
            availability: "https://schema.org/InStock",
            offers: PLANS.map((p) => ({
              "@type": "Offer",
              name: `Vexa Play ${p.name}`,
              price: p.price.replace(/[^\d]/g, ""),
              priceCurrency: "BRL",
              url: `${SITE_URL}/planos`,
              availability: "https://schema.org/InStock",
            })),
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQ.map((f) => ({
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
          "@type": "ItemList",
          name: "Guias oficiais do Blog Vexa Play",
          itemListElement: POSTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title,
          })),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />

      {/* Asymmetric 2+4 Violet Bento Capabilities Grid */}
      <section className="py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Tecnologia Vexa Play"
            title={
              <>
                Uma nova geração de <span className="vexa-gradient-text">streaming 4K</span> na sua casa
              </>
            }
            description="Combinamos infraestrutura H265 de alta disponibilidade, biblioteca cinematográfica e atendimento humano para você assistir sem dor de cabeça."
          />

          {/* Top row: 2 wide feature bento cards */}
          <div className="mt-14 grid gap-5 lg:grid-cols-2">
            {BENTO_TOP.map(({ icon: Icon, badge, title, desc, pills }) => (
              <article
                key={title}
                className="group relative overflow-hidden rounded-3xl vexa-card p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-pink-500/40"
              >
                <div
                  className="pointer-events-none absolute -right-14 -top-14 size-44 rounded-full bg-gradient-to-br from-[#A855F7]/25 to-[#EC4899]/20 blur-3xl transition-transform duration-500 group-hover:scale-125"
                  aria-hidden="true"
                />
                <div className="relative">
                  <div className="flex items-center justify-between gap-4">
                    <div className="grid size-12 place-items-center rounded-2xl border border-purple-400/35 bg-gradient-to-br from-[#A855F7]/25 to-[#EC4899]/20 text-[#FAF5FF]">
                      <Icon className="size-6 text-[#D8B4FE]" aria-hidden="true" />
                    </div>
                    <span className="rounded-full border border-purple-400/25 bg-purple-500/10 px-3 py-1 text-xs font-medium text-[#E9D5FF]">
                      {badge}
                    </span>
                  </div>
                  <h3 className="mt-6 font-display text-2xl font-bold text-[#FAF5FF]">{title}</h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#B8A8CF]">{desc}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {pills.map((pill) => (
                      <span
                        key={pill}
                        className="rounded-full border border-pink-500/25 bg-[#1D1233] px-3 py-1 text-xs font-medium text-[#FAF5FF]/90"
                      >
                        {pill}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Bottom row: 4 velvet-violet capability cards */}
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {BENTO_BOTTOM.map(({ icon: Icon, title, desc }) => (
              <article
                key={title}
                className="group rounded-2xl vexa-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-purple-400/45"
              >
                <div className="grid size-11 place-items-center rounded-xl border border-purple-500/30 bg-purple-500/15 text-[#C084FC] transition-colors group-hover:border-pink-500/45 group-hover:text-[#F472B6]">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-[#FAF5FF]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#B8A8CF]">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Plans section with magenta-violet halo on Anual R$280 */}
      <section id="planos" className="border-t border-purple-500/15 py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Planos Vexa Play"
            title={
              <>
                Escolha seu período e <span className="vexa-gradient-text">libere tudo em 4K</span>
              </>
            }
            description="Todos os planos incluem os mesmos 35.000+ canais, filmes, séries, esportes e suporte humano. Quanto maior o período, maior a sua economia."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((p) => (
              <PlanCard key={p.id} plan={p} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/planos"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C084FC] transition-colors hover:text-[#EC4899]"
            >
              Comparar todos os detalhes dos planos <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3-Step Neon Numbered Cards */}
      <section className="border-t border-purple-500/15 py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Ativação Descomplicada"
            title={
              <>
                Comece a assistir no Vexa Play em{" "}
                <span className="vexa-gradient-text">3 passos</span>
              </>
            }
            description="Sem fidelidade, sem visitas técnicas e com orientação direta no WhatsApp para qualquer Smart TV, TV Box ou celular."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {STEPS.map((s) => (
              <div
                key={s.n}
                className="relative overflow-hidden rounded-3xl vexa-card p-7 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-pink-500/40"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl vexa-gradient-btn font-display text-lg font-bold text-[#FAF5FF]">
                    {s.n}
                  </span>
                  <Play className="size-4 text-purple-400/50" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-display text-xl font-bold text-[#FAF5FF]">{s.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#B8A8CF]">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Electric Violet-to-Magenta Gradient CTA Panel */}
      <section className="py-10 sm:py-16">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-[2rem] border border-pink-400/35 bg-gradient-to-br from-[#6D28D9] via-[#9333EA] to-[#DB2777] p-9 sm:p-14 lg:p-16 text-center shadow-[0_24px_80px_-20px_rgba(168,85,247,0.65)]">
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.20),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(11,7,20,0.45),transparent_55%)]"
              aria-hidden="true"
            />
            <div className="relative mx-auto max-w-2xl">
              <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0B0714]/35 px-4 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF5FF] backdrop-blur-md">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Teste sem compromisso
              </div>
              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-[#FAF5FF] sm:text-5xl">
                Pronto para testar o Vexa Play na sua tela hoje?
              </h2>
              <p className="mt-4 text-base text-[#FAF5FF]/90 sm:text-lg">
                Solicite seu teste grátis pelo WhatsApp e comprove ao vivo a velocidade de troca de
                canais, o catálogo 4K HDR e a estabilidade dos nossos servidores.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3.5 sm:flex-row">
                <WhatsAppButton
                  keyword="Teste Grátis Vexa Play"
                  label="Quero Meu Teste Grátis"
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
        </div>
      </section>

      {/* Latest Guides from Vexa Play Blog */}
      <section className="py-20 sm:py-24">
        <div className="container-page">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Central de Guias"
              title={
                <>
                  Tutoriais oficiais do <span className="vexa-gradient-text">Vexa Play</span>
                </>
              }
              center={false}
            />
            <Link
              to="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C084FC] hover:text-[#EC4899]"
            >
              Ver todos os artigos <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {POSTS.slice(0, 3).map((post) => (
              <Link
                key={post.slug}
                to="/blog/$slug"
                params={{ slug: post.slug }}
                className="group vexa-card flex flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-1 hover:border-pink-500/40"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[#1D0E36]">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    title={post.title}
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={675}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#EC4899]">
                    {post.category}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#FAF5FF] transition-colors group-hover:text-[#C084FC]">
                    {post.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 flex-1 text-sm text-[#B8A8CF]">
                    {post.description}
                  </p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-[#B8A8CF]/80">
                    <Clock className="size-3.5" aria-hidden="true" />
                    <span>{post.readTime} de leitura</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion with Violet Glow Active Styling */}
      <section className="border-t border-purple-500/15 py-20 sm:py-28">
        <div className="container-page">
          <SectionHeading
            eyebrow="Dúvidas Frequentes"
            title={
              <>
                Perguntas sobre o <span className="vexa-gradient-text">Vexa Play</span>
              </>
            }
            description="Respostas diretas sobre instalação, aparelhos compatíveis, qualidade 4K e teste grátis."
          />
          <div className="mt-14">
            <FaqAccordion items={HOME_FAQ} />
            <p className="mt-8 text-center text-sm text-[#B8A8CF]">
              Quer conferir mais respostas?{" "}
              <Link to="/faq" className="font-medium text-[#C084FC] hover:text-[#EC4899] underline">
                Acesse o FAQ completo
              </Link>{" "}
              ou{" "}
              <Link to="/contato" className="font-medium text-[#C084FC] hover:text-[#EC4899] underline">
                fale com nosso suporte
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
