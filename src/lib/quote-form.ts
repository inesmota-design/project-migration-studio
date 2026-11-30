import { z } from "zod";

export const NETLIFY_FORM_NAME = "orcamento";
// A static endpoint keeps SSR catch-all handlers from swallowing form submissions.
export const NETLIFY_FORM_ENDPOINT = "/netlify-forms.html";

export const quoteServiceKeys = ["design", "social-media", "artes-graficas"] as const;
export type QuoteServiceKey = (typeof quoteServiceKeys)[number];

export function quoteServiceForGroup(groupIndex: number): QuoteServiceKey {
  return quoteServiceKeys[groupIndex] ?? "design";
}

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

/** Preserve checkbox groups while guaranteeing Netlify's required fields. */
export function buildQuotePayload(formData: FormData, serviceLabel: string) {
  const payload = new FormData();
  payload.set("form-name", NETLIFY_FORM_NAME);
  payload.set("servico_escolhido", serviceLabel);

  formData.forEach((value, key) => {
    if (key === "form-name" || key === "servico_escolhido") return;
    if (typeof value !== "string" && (key !== "ficheiros" || value.size === 0)) return;
    if (key === "recomendacao_de" && formData.get("como_conheceu") !== "Recomendação") return;
    payload.append(key, value);
  });

  return payload;
}
