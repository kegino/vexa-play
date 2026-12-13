import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

const TITLE = "Política de Privacidade — Vexa Play";
const DESCRIPTION =
  "Política de Privacidade do Vexa Play: saiba como protegemos e tratamos seus dados pessoais em conformidade com a LGPD.";

export const Route = createFileRoute("/politica-de-privacidade")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/politica-de-privacidade" }),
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
              name: "Política de Privacidade",
              item: `${SITE_URL}/politica-de-privacidade`,
            },
          ],
        }),
      },
    ],
  }),
  component: PoliticaPage,
});

function PoliticaPage() {
  return (
    <div className="pt-28">
      <div className="container-page py-8">
        <Breadcrumb
          items={[{ label: "Início", to: "/" }, { label: "Política de Privacidade" }]}
        />
      </div>

      <article className="container-page pb-20 mx-auto max-w-3xl">
        <div className="vexa-card rounded-3xl p-8 sm:p-10">
          <h1 className="font-display text-3xl font-bold text-[#FAF5FF] sm:text-5xl">
            Política de Privacidade
          </h1>
          <p className="mt-3 text-sm text-[#B8A8CF]">Última atualização: 19 de abril de 2026</p>

          <div className="mt-8 space-y-6 text-[#B8A8CF] leading-relaxed">
            <section>
              <h2 className="font-display text-xl font-bold text-[#FAF5FF]">
                1. Dados coletados
              </h2>
              <p className="mt-2">
                O Vexa Play coleta apenas as informações estritamente necessárias para ativar e
                prestar suporte à sua assinatura: nome, número de WhatsApp, e-mail (quando
                informado) e comprovante de confirmação emitido pelo gateway de pagamento. Dados de
                cartão de crédito nunca são armazenados em nossos servidores.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#FAF5FF]">
                2. Finalidade do tratamento
              </h2>
              <p className="mt-2">
                Os dados são usados exclusivamente para geração de acesso, renovação de período,
                suporte técnico personalizado e comunicados operacionais do Vexa Play. Não vendemos
                nem compartilhamos seus dados com terceiros para fins publicitários.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#FAF5FF]">
                3. Cookies e métricas
              </h2>
              <p className="mt-2">
                Utilizamos cookies essenciais ao funcionamento da navegação e indicadores anônimos
                de desempenho para manter o site rápido e estável em computadores e celulares.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#FAF5FF]">
                4. Direitos do titular (LGPD)
              </h2>
              <p className="mt-2">
                Em conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você
                pode solicitar acesso, correção ou exclusão de seus dados cadastrais a qualquer
                momento pelo nosso atendimento oficial.
              </p>
            </section>
            <section>
              <h2 className="font-display text-xl font-bold text-[#FAF5FF]">
                5. Canal de privacidade
              </h2>
              <p className="mt-2">
                Para dúvidas sobre esta Política de Privacidade, entre em contato com a equipe Vexa
                Play pelo WhatsApp oficial {WHATSAPP_DISPLAY}.
              </p>
            </section>
          </div>
        </div>
      </article>
    </div>
  );
}
