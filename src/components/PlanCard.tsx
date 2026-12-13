import { Check, Sparkles } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  monthlyHint: string;
  keyword: string;
  featured?: boolean;
  badge?: string;
}

export const PLAN_FEATURES = [
  "35.000+ Canais ao vivo",
  "Filmes e Séries atualizados",
  "Qualidade 4K, Full HD, HD e SD",
  "Futebol e Esportes ao vivo",
  "Desenhos e programação infantil",
  "Categoria Adulto (+18) com senha",
  "Conteúdos Legendados e Dublados",
  "Sem Travamentos com codec H265",
  "Compatível M3U, MAG, HLS, MPEGTS e RTMP",
  "Suporte humano 7 dias no WhatsApp",
];

export const PLANS: Plan[] = [
  {
    id: "mensal",
    name: "Mensal",
    price: "R$35",
    period: "1 mês de acesso",
    monthlyHint: "R$35,00 por mês",
    keyword: "Plano Mensal Vexa Play",
  },
  {
    id: "trimestral",
    name: "Trimestral",
    price: "R$90",
    period: "3 meses de acesso",
    monthlyHint: "Equivale a R$30,00/mês",
    keyword: "Plano Trimestral Vexa Play",
  },
  {
    id: "semestral",
    name: "Semestral",
    price: "R$170",
    period: "6 meses de acesso",
    monthlyHint: "Equivale a R$28,33/mês",
    keyword: "Plano Semestral Vexa Play",
  },
  {
    id: "anual",
    name: "Anual",
    price: "R$280",
    period: "12 meses de acesso",
    monthlyHint: "Equivale a R$23,33/mês",
    keyword: "Plano Anual Vexa Play",
    featured: true,
    badge: "Melhor Custo-Benefício",
  },
];

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-3xl p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1.5",
        plan.featured
          ? "vexa-card-halo"
          : "vexa-card hover:border-purple-400/45",
      )}
    >
      {plan.badge && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap inline-flex items-center gap-1.5 rounded-full vexa-gradient-btn px-3.5 py-1 text-xs font-semibold tracking-wide text-[#FAF5FF]">
          <Sparkles className="size-3.5" aria-hidden="true" />
          {plan.badge}
        </span>
      )}

      <header className="text-center pb-6 border-b border-purple-500/20">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C084FC]">
          Vexa Play {plan.name}
        </p>
        <div className="mt-3 flex items-baseline justify-center gap-1">
          <span className="font-display text-5xl font-bold tracking-tight text-[#FAF5FF]">
            {plan.price}
          </span>
        </div>
        <p className="mt-1.5 text-sm font-medium text-[#FAF5FF]/90">{plan.period}</p>
        <p className="mt-1 text-xs text-[#B8A8CF]">{plan.monthlyHint}</p>
      </header>

      <ul className="mt-6 flex-1 space-y-2.5 text-sm">
        {PLAN_FEATURES.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <span
              className={cn(
                "mt-0.5 grid size-4 shrink-0 place-items-center rounded-full",
                plan.featured
                  ? "bg-pink-500/25 text-[#F472B6]"
                  : "bg-purple-500/20 text-[#C084FC]",
              )}
            >
              <Check className="size-3" aria-hidden="true" />
            </span>
            <span className="text-[#B8A8CF] leading-snug">{feature}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-col gap-2.5">
        <WhatsAppButton
          href={CHECKOUT_URL}
          keyword={plan.keyword}
          label="Assinar Agora"
          variant={plan.featured ? "primary" : "whatsapp"}
          className="w-full"
        />
        <WhatsAppButton
          keyword={`Teste Grátis ${plan.name} Vexa Play`}
          label="Fazer Teste Grátis"
          variant="ghost"
          size="sm"
          className="w-full"
        />
      </div>
    </article>
  );
}
