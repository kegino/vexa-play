import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/planos", label: "Planos" },
  { to: "/beneficios", label: "Benefícios" },
  { to: "/como-funciona", label: "Como Funciona" },
  { to: "/teste", label: "Teste Grátis" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 sm:px-5">
      <div
        className={cn(
          "mt-3 mx-auto max-w-6xl rounded-2xl border border-purple-500/20 bg-[#120B1F]/85 backdrop-blur-xl px-5 transition-all duration-300",
          scrolled
            ? "border-purple-400/35 shadow-[0_14px_45px_-16px_rgba(168,85,247,0.45)]"
            : "shadow-[0_10px_30px_-18px_rgba(0,0,0,0.75)]",
        )}
      >
        <div className="flex h-16 items-center justify-between gap-4">
          <Link
            to="/"
            className="flex items-center gap-2.5 font-display text-xl font-bold tracking-tight text-[#FAF5FF]"
            aria-label="Vexa Play — Página inicial"
          >
            <img
              src="/logo.webp"
              alt="Logo Vexa Play"
              title="Vexa Play"
              width={36}
              height={36}
              decoding="async"
              className="size-9 rounded-lg drop-shadow-[0_0_14px_rgba(168,85,247,0.65)] transition-transform duration-200 hover:scale-105"
            />
            <span className="flex items-center gap-1">
              <span>Vexa</span>
              <span className="vexa-gradient-text">Play</span>
            </span>
          </Link>

          <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-0.5">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="rounded-full px-3 py-1.5 text-sm font-medium text-[#B8A8CF] transition-colors hover:bg-purple-500/10 hover:text-[#FAF5FF]"
                activeProps={{
                  className:
                    "text-[#FAF5FF] bg-purple-500/15 ring-1 ring-purple-400/30",
                }}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden lg:block">
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinatura Vexa Play 4K"
              label="Assinar Agora"
              variant="primary"
              size="sm"
            />
          </div>

          <button
            type="button"
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            className="lg:hidden inline-flex size-10 items-center justify-center rounded-xl border border-purple-500/25 bg-purple-500/10 text-[#FAF5FF] hover:bg-purple-500/20"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden border-t border-purple-500/20 pb-5 pt-3">
            <nav aria-label="Menu móvel" className="flex flex-col gap-1">
              {NAV.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-3.5 py-2.5 text-base font-medium text-[#B8A8CF] transition-colors hover:bg-purple-500/10 hover:text-[#FAF5FF]"
                  activeProps={{
                    className: "text-[#FAF5FF] bg-purple-500/20",
                  }}
                >
                  {item.label}
                </Link>
              ))}
              <WhatsAppButton
                href={CHECKOUT_URL}
                keyword="Assinatura Vexa Play 4K"
                label="Assinar Agora"
                variant="primary"
                className="mt-3 w-full"
              />
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
