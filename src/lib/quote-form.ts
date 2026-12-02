import { z } from "zod";

export const NETLIFY_FORM_ENDPOINT = "/";
export const quoteServiceKeys = ["design", "social-media", "artes-graficas"] as const;
export type QuoteServiceKey = (typeof quoteServiceKeys)[number];

export function quoteServiceForGroup(groupIndex: number): QuoteServiceKey {
  return quoteServiceKeys[groupIndex] ?? "design";
}

export const netlifyFormNames: Record<QuoteServiceKey, string> = {
  design: "orcamento-design",
  "social-media": "orcamento-social",
  "artes-graficas": "orcamento-artes",
};

const commonFields = ["servico_escolhido", "nome", "email", "telemovel", "instagram_website", "empresa"] as const;
const closingFields = ["como_posso_ajudar", "mensagem", "como_conheceu", "recomendacao_de"] as const;

/** Every real field per service, conditional ones included; shared by the hidden Netlify forms and the payload. */
export const quoteFormFields: Record<QuoteServiceKey, readonly string[]> = {
  design: [...commonFields, "tamanho_negocio", "area_marca", "orcamento", "prazo", ...closingFields],
  "social-media": [...commonFields, "tamanho_negocio", "redes_sociais", "quais_redes", "sobre_marca", "orcamento", ...closingFields],
  "artes-graficas": [...commonFields, "ideia_arte", "ficheiros", "medidas", "prazo", ...closingFields],
};

export const quoteMultilineFields = new Set(["mensagem", "ideia_arte", "sobre_marca"]);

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

/** Browser-side validation; Netlify performs the final form submission handling. */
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
  medidas: optionalText(160),
  sobre_marca: optionalText(2000),
}).passthrough();

/** Avoid treating a host's HTML fallback page as a successful Netlify submission. */
export function isNetlifyFormResponse(response: Response, body: string = "") {
  const server = response.headers.get("server")?.toLowerCase() ?? "";
  const isFallbackPage = /<form\b|<script\b/i.test(body);
  return response.ok && !isFallbackPage && Boolean(response.headers.get("x-nf-request-id") || server.includes("netlify"));
}

/**
 * Text answers go url-encoded to "/" with form-name orcamento-<service>; multi-choice answers are
 * joined with ", ". Conditional answers are dropped when the answer that reveals them changed.
 * Attached files cannot be url-encoded, so a submission with files is sent as multipart instead.
 */
export function buildQuotePayload(formData: FormData, service: QuoteServiceKey, serviceLabel: string) {
  const allowed = quoteFormFields[service];
  const text = new URLSearchParams();
  text.set("form-name", netlifyFormNames[service]);
  text.set("servico_escolhido", serviceLabel);
  const files: File[] = [];

  for (const key of allowed) {
    if (key === "servico_escolhido") continue;
    if (key === "recomendacao_de" && formData.get("como_conheceu") !== "Recomendação") continue;
    if (key === "quais_redes" && formData.get("redes_sociais") !== "Sim") continue;
    const values = formData.getAll(key);
    if (key === "ficheiros") {
      values.forEach((value) => { if (typeof value !== "string" && value.size > 0) files.push(value); });
      continue;
    }
    const joined = values.filter((v): v is string => typeof v === "string" && v.trim() !== "").join(", ");
    if (joined) text.set(key, joined);
  }

  if (files.length === 0) {
    return { body: text.toString(), headers: { "Content-Type": "application/x-www-form-urlencoded" } as Record<string, string>, text };
  }
  const multipart = new FormData();
  text.forEach((value, key) => multipart.append(key, value));
  files.forEach((file) => multipart.append("ficheiros", file));
  return { body: multipart, headers: {} as Record<string, string>, text };
}
