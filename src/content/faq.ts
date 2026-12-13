export interface FaqItem {
  q: string;
  a: string;
}

export const HOME_FAQ: FaqItem[] = [
  {
    q: "O que é o Vexa Play e o que vem incluso na assinatura?",
    a: "O Vexa Play é uma plataforma moderna de entretenimento via streaming que entrega mais de 35.000 canais ao vivo, biblioteca sob demanda de filmes e séries atualizados, futebol, esportes, desenhos e conteúdos legendados ou dublados em 4K, Full HD, HD e SD.",
  },
  {
    q: "Como funciona o teste grátis do Vexa Play?",
    a: "Você chama nossa equipe no WhatsApp oficial, informa o aparelho que utiliza e recebe um acesso temporário sem custo e sem cartão de crédito. Assim você valida a fluidez dos canais ao vivo, o catálogo VOD e a estabilidade na sua própria conexão antes de assinar.",
  },
  {
    q: "O Vexa Play funciona em Smart TV, TV Box e celular?",
    a: "Sim. O acesso do Vexa Play é compatível com Smart TVs Samsung (Tizen), LG (webOS), Android TV, Google TV, Roku, TV Box Android, Amazon Fire Stick, celulares Android, iPhone, iPad, computadores e receptores MAG, com suporte a M3U, HLS, MPEGTS e RTMP.",
  },
  {
    q: "O sinal do Vexa Play trava durante jogos importantes?",
    a: "Nossa infraestrutura utiliza compressão H265 (HEVC) e rotas otimizadas para o Brasil, diminuindo o peso do vídeo sem perder definição. Com internet estável de 15 Mbps para Full HD ou 30 Mbps para 4K, a transmissão segue contínua mesmo em clássicos e finais.",
  },
  {
    q: "Quanto tempo leva para ativar depois do pagamento?",
    a: "A ativação é feita em poucos minutos. Após escolher seu plano — Mensal (R$35), Trimestral (R$90), Semestral (R$170) ou Anual (R$280) — e concluir o pagamento via Pix, cartão ou boleto no link oficial, nossa equipe libera suas credenciais pelo WhatsApp com guia de configuração.",
  },
  {
    q: "Existe suporte humano caso eu tenha dificuldade para configurar?",
    a: "Sim. Nosso suporte funciona 7 dias por semana pelo WhatsApp com atendimento humano real. Ajudamos desde a escolha do melhor aplicativo para a sua TV até ajustes de player, troca de qualidade e renovação sem perder seus favoritos.",
  },
];

export const FULL_FAQ: FaqItem[] = [
  ...HOME_FAQ,
  {
    q: "Qual velocidade de internet preciso para assistir em 4K no Vexa Play?",
    a: "Recomendamos a partir de 10 Mbps para canais em HD, 15 Mbps para Full HD e 30 Mbps estáveis para filmes e canais em 4K HDR. Sempre que possível, usar cabo de rede ou Wi-Fi 5 GHz melhora ainda mais a estabilidade.",
  },
  {
    q: "A categoria Adulto (+18) vem protegida por senha?",
    a: "Sim. Quem possui crianças em casa pode manter a categoria Adulto (+18) bloqueada por PIN de controle parental ou até solicitar a remoção da pasta diretamente pelo nosso WhatsApp.",
  },
  {
    q: "Posso usar o Vexa Play em mais de uma tela ao mesmo tempo?",
    a: "Você pode instalar o aplicativo em vários aparelhos e usar um por vez no plano padrão. Se quiser reproduzir em duas ou mais telas simultâneas na mesma casa, basta solicitar ponto adicional no WhatsApp.",
  },
  {
    q: "A assinatura tem fidelidade ou renovação automática no cartão?",
    a: "Não há fidelidade nem cobrança surpresa. Você escolhe o período desejado (1, 3, 6 ou 12 meses) e decide livremente se quer renovar quando o prazo terminar, mantendo todo o histórico e os canais favoritos.",
  },
];
