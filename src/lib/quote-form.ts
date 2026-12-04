import { z } from "zod";

export const WEB3FORMS_ACCESS_KEY = "214c9035-6b83-4ef0-b0d6-e52f0f0e1de5";
export const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";

export const quoteServiceKeys = ["design", "social-media", "artes-graficas"] as const;
export type QuoteServiceKey = (typeof quoteServiceKeys)[number];

export function quoteServiceForGroup(groupIndex: number): QuoteServiceKey {
  return quoteServiceKeys[groupIndex] ?? "design";
}

export const quoteFormNames: Record<QuoteServiceKey, string> = {
  design: "orcamento-design",
  "social-media": "orcamento-social",
  "artes-graficas": "orcamento-artes",
};

const commonFields = ["servico_escolhido", "nome", "email", "telemovel", "instagram_website", "empresa"] as const;
const closingFields = ["como_posso_ajudar", "mensagem", "como_conheceu", "recomendacao_de"] as const;

/** Every real field per service, conditional ones included; shared by the form and its JSON payload. */
export const quoteFormFields: Record<QuoteServiceKey, readonly string[]> = {
  design: [...commonFields, "tamanho_negocio", "area_marca", "orcamento", "prazo", ...closingFields],
  "social-media": [...commonFields, "tamanho_negocio", "redes_sociais", "quais_redes", "sobre_marca", "orcamento", ...closingFields],
  "artes-graficas": [...commonFields, "ideia_arte", "link_ficheiros", "medidas", "prazo", ...closingFields],
};

export function parseQuoteService(value: string | undefined): QuoteServiceKey {
  return quoteServiceKeys.includes(value as QuoteServiceKey)
    ? (value as QuoteServiceKey)
    : "design";
}

export function quoteQuestionVisibility(service: QuoteServiceKey) {
  return {
    businessSize: service !== "artes-graficas",
    budget: service !== "artes-graficas",
    deadline: service !== "social-media",
    artDetails: service === "artes-graficas",
    brandDetails: service === "social-media",
  };
}

const optionalText = (max: number) => z.string().trim().max(max).optional();

/** Browser-side validation; Web3Forms performs the final form submission handling. */
export const quoteSubmissionSchema = z.object({
  nome: z.string().trim().min(1).max(100),
  email: z.string().trim().email().max(255),
  telemovel: optionalText(30).refine(
    (value) => !value || /^[+\d][\d\s().-]+$/.test(value),
    "Invalid phone number",
  ),
  instagram_website: optionalText(255),
  empresa: optionalText(120),
  area_marca: optionalText(160),
  quais_redes: optionalText(500),
  orcamento: optionalText(120),
  prazo: optionalText(160),
  mensagem: optionalText(2000),
  recomendacao_de: optionalText(120),
  ideia_arte: optionalText(2000),
  link_ficheiros: optionalText(1000),
  medidas: optionalText(160),
  sobre_marca: optionalText(2000),
}).passthrough();

export function isWeb3FormsSuccess(payload: unknown): boolean {
  return typeof payload === "object" && payload !== null && "success" in payload && payload.success === true;
}

/**
 * Build the Web3Forms JSON payload. Multi-choice answers are joined with ", " and
 * conditional answers are dropped when the answer that reveals them has changed.
 */
export function buildQuotePayload(formData: FormData, service: QuoteServiceKey, serviceLabel: string) {
  const payload: Record<string, string> = {
    access_key: WEB3FORMS_ACCESS_KEY,
    subject: `Novo pedido de orçamento — ${serviceLabel}`,
    from_name: String(formData.get("nome") ?? "").trim(),
    replyto: String(formData.get("email") ?? "").trim(),
    servico_escolhido: serviceLabel,
  };

  for (const key of quoteFormFields[service]) {
    if (key === "servico_escolhido") continue;
    if (key === "recomendacao_de" && formData.get("como_conheceu") !== "Recomendação") continue;
    if (key === "quais_redes" && formData.get("redes_sociais") !== "Sim") continue;
    const joined = formData.getAll(key)
      .filter((value): value is string => typeof value === "string" && value.trim() !== "")
      .join(", ");
    if (joined) payload[key] = joined;
  }

  return payload;
}
