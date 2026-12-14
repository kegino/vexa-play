import { Link } from "@tanstack/react-router";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL, WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 border-t border-purple-500/20 bg-[#080510]">
      <div className="container-page py-16 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 font-display text-xl font-bold text-[#FAF5FF]"
          >
            <img
              src="/logo.webp"
              alt="Logo Vexa Play"
              title="Vexa Play"
              width={36}
              height={36}
              loading="lazy"
              decoding="async"
              className="size-9 rounded-lg drop-shadow-[0_0_12px_rgba(168,85,247,0.5)] transition-transform duration-200 hover:scale-105"
            />
            <span>
              Vexa <span className="vexa-gradient-text">Play</span>
            </span>
          </Link>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#B8A8CF]">
            Vexa Play reúne mais de 35.000 canais ao vivo, filmes, séries e esportes em 4K HDR com
            tecnologia H265 sem travamentos. Ativação em minutos e atendimento humano pelo WhatsApp
            todos os dias.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <WhatsAppButton
              keyword="Atendimento Vexa Play"
              label="Falar no WhatsApp"
              variant="whatsapp"
              size="sm"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinatura Vexa Play 4K"
              label="Assinar Agora"
              variant="primary"
              size="sm"
            />
          </div>
        </div>

        <div>
          <h2 className="font-display text-xs font-semibold tracking-[0.2em] text-[#C084FC] uppercase">
            Navegação
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#B8A8CF]">
            <li>
              <Link to="/planos" className="transition-colors hover:text-[#FAF5FF]">
                Planos Vexa Play
              </Link>
            </li>
            <li>
              <Link to="/beneficios" className="transition-colors hover:text-[#FAF5FF]">
                Benefícios 4K
              </Link>
            </li>
            <li>
              <Link to="/como-funciona" className="transition-colors hover:text-[#FAF5FF]">
                Como Ativar
              </Link>
            </li>
            <li>
              <Link to="/teste" className="transition-colors hover:text-[#FAF5FF]">
                Teste Grátis
              </Link>
            </li>
            <li>
              <Link to="/blog" className="transition-colors hover:text-[#FAF5FF]">
                Blog Vexa Play
              </Link>
            </li>
            <li>
              <Link to="/faq" className="transition-colors hover:text-[#FAF5FF]">
                Perguntas Frequentes
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-xs font-semibold tracking-[0.2em] text-[#C084FC] uppercase">
            Institucional
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#B8A8CF]">
            <li>
              <Link to="/contato" className="transition-colors hover:text-[#FAF5FF]">
                Central de Contato
              </Link>
            </li>
            <li>
              <Link
                to="/politica-de-privacidade"
                className="transition-colors hover:text-[#FAF5FF]"
              >
                Política de Privacidade
              </Link>
            </li>
            <li>
              <Link to="/termos-de-uso" className="transition-colors hover:text-[#FAF5FF]">
                Termos de Uso
              </Link>
            </li>
          </ul>
          <p className="mt-5 text-xs text-[#B8A8CF]/80">
            WhatsApp oficial: <span className="text-[#FAF5FF]">{WHATSAPP_DISPLAY}</span>
          </p>
        </div>
      </div>

      <div className="border-t border-purple-500/15">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-6 text-xs text-[#B8A8CF]/80 sm:flex-row">
          <span>© {year} Vexa Play. Todos os direitos reservados.</span>
          <span>Streaming 4K moderno • Compatível com M3U, MAG, HLS, MPEGTS e RTMP</span>
        </div>
      </div>
    </footer>
  );
}
