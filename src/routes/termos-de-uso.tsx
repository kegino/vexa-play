import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";

const TITLE = "Termos de Uso — Vexa Play";
const DESCRIPTION =
  "Termos de Uso do Vexa Play: regras de contratação, vigência dos planos, suporte técnico e uso responsável do acesso.";

export const Route = createFileRoute("/termos-de-uso")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/termos-de-uso" }),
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
              name: "Termos de Uso",
              item: `${SITE_URL}/termos-de-uso`,
            },
          ],
        }),
      },
    ],
  }),
  component: TermosPage,
});

function TermosPage() {
  return (
    <div className="pt-28">
      <div className="container-page py-8">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Termos de Uso" }]} />
      </div>

      <article className="container-page pb-20 mx-auto max-w-3xl">
        <div className="vexa-card rounded-3xl p-8 sm:p-10">
          <h1 className="font-display text-3xl font-bold text-[#FAF5FF] sm:text-5xl">
            Termos de Uso
          </h1>
          <p className="mt-3 text-sm text-[#B8A8CF]">Última atualização: 19 de abril de 2026</p>

          <div className="mt-8 space-y-6 text-[#B8A8CF] leading-relaxed">
            <section>
              <h2 className="font-display text-xl font-bold text-[#FAF5FF]">1. Aceitação</h2>
              <p className="mt-2">
                Ao solicitar um teste grátis ou contratar qualquer plano do Vexa Play, você
                concorda integralmente com estes Termos de Uso e com a nossa Política de
                Privacidade.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#FAF5FF]">
                2. Descrição do serviço
              </h2>
              <p className="mt-2">
                O Vexa Play disponibiliza credenciais e listas de acesso para reprodução de canais
                ao vivo e conteúdos sob demanda via internet, com validade correspondente ao plano
                contratado (Mensal, Trimestral, Semestral ou Anual).
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#FAF5FF]">
                3. Uso pessoal e conexões
              </h2>
              <p className="mt-2">
                O login fornecido é de uso pessoal e respeita o limite de telas simultâneas
                contratado. O compartilhamento não autorizado de credenciais pode ocasionar
                instabilidade ou suspensão temporária para proteção da conta.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#FAF5FF]">
                4. Pagamento, teste prévio e renovação
              </h2>
              <p className="mt-2">
                Oferecemos teste grátis antes da contratação para que o cliente valide a qualidade
                no próprio aparelho e conexão. Os planos não possuem renovação automática no
                cartão; ao final do período, o cliente decide livremente pela renovação.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#FAF5FF]">
                5. Suporte técnico
              </h2>
              <p className="mt-2">
                O atendimento humano do Vexa Play funciona todos os dias pelo WhatsApp oficial,
                auxiliando na instalação de aplicativos compatíveis, configuração de lista e
                ajustes de reprodução.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#FAF5FF]">
                6. Atualizações dos termos
              </h2>
              <p className="mt-2">
                Estes Termos de Uso podem ser atualizados periodicamente para refletir melhorias no
                serviço, passando a vigorar imediatamente após publicação nesta página.
              </p>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
