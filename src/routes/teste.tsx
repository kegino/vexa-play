import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Sparkles } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Teste Grátis Vexa Play — Experimente 35.000+ canais em 4K no WhatsApp";
const DESCRIPTION =
  "Solicite agora seu teste grátis do Vexa Play pelo WhatsApp. Valide a qualidade 4K HDR, filmes, séries e esportes ao vivo no seu aparelho sem cartão de crédito.";

const INCLUDES = [
  "Acesso liberado em poucos minutos pelo WhatsApp oficial",
  "Mais de 35.000 canais ao vivo em 4K, Full HD, HD e SD",
  "Filmes recém-lançados e séries completas dubladas e legendadas",
  "Futebol ao vivo, esportes internacionais e pay-per-view",
  "Compatível com Smart TV, TV Box Android, Fire Stick, iPhone e PC",
  "Orientação humana para instalar e testar na sua internet",
];

export const Route = createFileRoute("/teste")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/teste" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Teste Grátis", item: `${SITE_URL}/teste` },
          ],
        }),
      },
    ],
  }),
  component: TestePage,
});

function TestePage() {
  return (
    <div className="pt-28">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Teste Grátis" }]} />
      </div>

      <section className="container-page pb-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Teste Grátis Vexa Play"
              title={
                <>
                  Comprove o Vexa Play em 4K{" "}
                  <span className="vexa-gradient-text">antes de assinar</span>
                </>
              }
              description="Nada melhor do que testar na sua própria televisão e internet. Solicite seu acesso de avaliação sem custo, sem cartão e com suporte passo a passo."
              center={false}
            />

            <ul className="mt-8 space-y-3.5">
              {INCLUDES.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[#B8A8CF]">
                  <CheckCircle2
                    className="mt-0.5 size-5 shrink-0 text-[#EC4899]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-9 flex flex-col gap-3.5 sm:flex-row">
              <WhatsAppButton
                keyword="Teste Grátis Vexa Play"
                label="Solicitar Teste Grátis"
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
          </div>

          <aside className="relative overflow-hidden rounded-3xl vexa-card-halo p-8 sm:p-10">
            <div className="relative">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-400/35 bg-purple-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#E9D5FF]">
                <Sparkles className="size-3.5 text-[#EC4899]" aria-hidden="true" />
                Roteiro do Teste
              </span>
              <h2 className="mt-4 font-display text-2xl font-bold text-[#FAF5FF] sm:text-3xl">
                Em 3 passos sua tela já ganha vida em 4K
              </h2>
              <ol className="mt-6 space-y-5 text-sm leading-relaxed text-[#B8A8CF]">
                <li className="flex gap-3.5">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full vexa-gradient-btn font-display text-xs font-bold text-[#FAF5FF]">
                    1
                  </span>
                  <span>
                    Clique em <strong className="text-[#FAF5FF]">Solicitar Teste Grátis</strong>{" "}
                    para abrir o WhatsApp oficial do Vexa Play com a mensagem pronta.
                  </span>
                </li>
                <li className="flex gap-3.5">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full vexa-gradient-btn font-display text-xs font-bold text-[#FAF5FF]">
                    2
                  </span>
                  <span>
                    Informe qual dispositivo você usa (Smart TV, TV Box, Fire Stick ou celular) e
                    receba o app ideal + suas credenciais de teste.
                  </span>
                </li>
                <li className="flex gap-3.5">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full vexa-gradient-btn font-display text-xs font-bold text-[#FAF5FF]">
                    3
                  </span>
                  <span>
                    Explore a troca instantânea de canais, filmes 4K e esportes ao vivo antes de
                    escolher seu plano definitivo.
                  </span>
                </li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
