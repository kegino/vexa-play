import { Star, Zap, Film, Headphones } from "lucide-react";
import heroBg from "@/assets/hero-bg.webp";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const HIGHLIGHTS = [
  {
    icon: Zap,
    title: "Troca Instantânea de Canais",
    desc: "Zapping ágil em H265 com rotas de baixa latência para jogos e canais ao vivo.",
  },
  {
    icon: Film,
    title: "Catálogo 4K + VOD Diário",
    desc: "Mais de 35.000 canais, filmes recém-lançados e séries completas atualizados todo dia.",
  },
  {
    icon: Headphones,
    title: "Suporte Humano 7 Dias",
    desc: "Atendimento real no WhatsApp para instalar, ativar e ajustar seu Vexa Play em minutos.",
  },
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24">
      <img
        src={heroBg}
        alt="Vexa Play — sala de cinema moderna em 4K HDR com interface violeta neon"
        title="Vexa Play Streaming 4K HDR"
        width={1920}
        height={1080}
        decoding="async"
        fetchPriority="high"
        className="absolute inset-0 -z-20 h-full w-full object-cover object-center scale-[1.02]"
      />
      {/* Rich ultraviolet & magenta cinema vignette */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-b from-[#0B0714]/88 via-[#0B0714]/70 to-[#0B0714]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_55%_at_50%_20%,rgba(168,85,247,0.30),transparent_68%),radial-gradient(ellipse_55%_45%_at_80%_40%,rgba(236,72,153,0.22),transparent_65%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0B0714]/75 via-transparent to-[#0B0714]/75"
        aria-hidden="true"
      />

      <div className="container-page relative flex min-h-[calc(100vh-8rem)] flex-col items-center justify-center text-center">
        {/* Glowing violet status pill */}
        <div className="inline-flex items-center gap-2.5 rounded-full border border-purple-400/35 bg-[#150E24]/80 px-4 py-1.5 text-xs sm:text-sm font-medium text-[#FAF5FF] shadow-[0_0_28px_-4px_rgba(168,85,247,0.55)] backdrop-blur-md">
          <span className="size-2 rounded-full bg-[#EC4899] shadow-[0_0_10px_#EC4899] animate-pulse" aria-hidden="true" />
          <span>Streaming moderno no Vexa Play • 4K HDR &amp; H265</span>
        </div>

        {/* Centered AIDA Headline */}
        <h1 className="mt-7 max-w-4xl font-display text-4xl font-bold leading-[1.04] tracking-tight text-[#FAF5FF] sm:text-6xl lg:text-7xl">
          <span className="vexa-gradient-text">Vexa Play</span>: cinema 4K e{" "}
          <span className="block sm:inline">35.000+ canais</span>{" "}
          <span className="block text-[#FAF5FF]">sem travar na sua tela</span>
        </h1>

        <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#B8A8CF] sm:text-xl">
          Transforme sua Smart TV, TV Box ou celular em uma central completa de entretenimento.
          Filmes, séries, futebol ao vivo e canais em 4K HDR com ativação rápida pelo WhatsApp e
          planos a partir de <strong className="text-[#FAF5FF]">R$35/mês</strong>.
        </p>

        {/* Dual conversion CTAs */}
        <div className="mt-9 flex w-full flex-col justify-center gap-3.5 sm:w-auto sm:flex-row sm:gap-4">
          <WhatsAppButton
            keyword="Teste Grátis Vexa Play"
            label="Fazer Teste Grátis"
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

        {/* 4.9/5 Social Proof */}
        <div className="mt-8 flex flex-col items-center gap-2">
          <div className="flex items-center gap-1" aria-label="Avaliação 4,9 de 5 estrelas">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-4 sm:size-5 fill-[#F5B942] text-[#F5B942]" aria-hidden="true" />
            ))}
            <span className="ml-2 font-display text-base font-bold text-[#FAF5FF]">4,9/5</span>
          </div>
          <p className="text-sm text-[#B8A8CF]">
            Mais de <strong className="text-[#FAF5FF]">6.500 clientes</strong> assistindo no Vexa Play
          </p>
        </div>

        {/* 3-Card Translucent Floating Highlight Strip */}
        <div className="mt-14 grid w-full max-w-5xl gap-4 text-left md:grid-cols-3">
          {HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group relative overflow-hidden rounded-2xl border border-purple-500/25 bg-[#150E24]/75 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-pink-500/45"
            >
              <div
                className="pointer-events-none absolute -right-10 -top-10 size-24 rounded-full bg-purple-500/15 blur-2xl transition-opacity group-hover:bg-pink-500/20"
                aria-hidden="true"
              />
              <div className="flex items-start gap-3.5">
                <div className="grid size-10 shrink-0 place-items-center rounded-xl border border-purple-400/30 bg-gradient-to-br from-[#A855F7]/25 to-[#EC4899]/20 text-[#FAF5FF]">
                  <Icon className="size-5 text-[#C084FC]" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-base font-semibold text-[#FAF5FF]">{title}</h2>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#B8A8CF]">{desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
