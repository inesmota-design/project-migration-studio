import { createFileRoute } from "@tanstack/react-router";

import { PrivacyPage } from "@/components/site/PrivacyPage";

const title = "Privacidade e Proteção de dados | Inês Mota";
const description =
  "Informação sobre privacidade, proteção de dados, pedidos de orçamento, cookies e direitos dos visitantes do portefólio de Inês Mota.";
const url = "https://inesmotadesign.com/rgpd";

export const Route = createFileRoute("/rgpd")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: url }],
  }),
  component: PrivacyPage,
});
