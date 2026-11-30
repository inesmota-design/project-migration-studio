import { createFileRoute } from "@tanstack/react-router";
import { fallback, zodValidator } from "@tanstack/zod-adapter";
import { z } from "zod";

import { QuotePage } from "@/components/site/QuotePage";

const title = "Pedir Orçamento | Inês Mota";
const description =
  "Pedido de orçamento de design gráfico, social media e artes gráficas. Conte-me o que precisa e receba uma proposta adaptada ao seu projeto.";
const url = "https://inesmotadesign.com/orcamento";

const quoteSearchSchema = z.object({
  servico: fallback(z.string(), "").default(""),
});

export const Route = createFileRoute("/orcamento")({
  validateSearch: zodValidator(quoteSearchSchema),
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: url }],
  }),
  component: QuotePage,
});
