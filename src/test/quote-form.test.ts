import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import {
  buildQuotePayload,
  isNetlifyFormResponse,
  NETLIFY_FORM_ENDPOINT,
  parseQuoteService,
  quoteServiceForGroup,
  quoteSubmissionSchema,
  quoteQuestionVisibility,
} from "@/lib/quote-form";

describe("Quote form service selection", () => {
  it("omits budget and business size for Graphic Arts and asks for art details", () => {
    expect(quoteQuestionVisibility("artes-graficas")).toEqual({ businessSize: false, budget: false, deadline: true, artDetails: true, brandDetails: false });
  });
  it("replaces the Social Media deadline with brand details before its budget", () => {
    expect(quoteQuestionVisibility("social-media")).toEqual({ businessSize: true, budget: true, deadline: false, artDetails: false, brandDetails: true });
  });
  it("keeps the Design questions unchanged", () => {
    expect(quoteQuestionVisibility("design")).toEqual({ businessSize: true, budget: true, deadline: true, artDetails: false, brandDetails: false });
  });
  it("maps the three service cards to the URLs Inês requested", () => {
    expect(`/orcamento?servico=${quoteServiceForGroup(0)}`).toBe("/orcamento?servico=design");
    expect(`/orcamento?servico=${quoteServiceForGroup(1)}`).toBe("/orcamento?servico=social-media");
    expect(`/orcamento?servico=${quoteServiceForGroup(2)}`).toBe("/orcamento?servico=artes-graficas");
  });

  it("activates a valid URL service and safely defaults an unknown one", () => {
    expect(parseQuoteService("social-media")).toBe("social-media");
    expect(parseQuoteService("artes-graficas")).toBe("artes-graficas");
    expect(parseQuoteService("unknown")).toBe("design");
  });
});

describe("Quote form validation and payload", () => {
  it("preserves art descriptions, dimensions and attached references", () => {
    const data = new FormData();
    data.set("ideia_arte", "Ilustração de um gato");
    data.set("medidas", "30 × 40 cm");
    data.set("ficheiros", new File(["reference"], "referencia.txt", { type: "text/plain" }));
    const payload = buildQuotePayload(data, "Artes Gráficas");
    expect(payload.get("ideia_arte")).toBe("Ilustração de um gato");
    expect(payload.get("medidas")).toBe("30 × 40 cm");
    const file = payload.get("ficheiros");
    expect(file instanceof File).toBe(true);
    if (!(file instanceof File)) throw new Error("Missing reference file");
    expect(file.name).toBe("referencia.txt");
    expect(file.size).toBe(9);
  });
  it("includes Social Media brand context in the submission", () => {
    const data = new FormData();
    data.set("sobre_marca", "Uma marca de cerâmica do Porto");
    expect(buildQuotePayload(data, "Social Media").get("sobre_marca")).toBe("Uma marca de cerâmica do Porto");
  });
  it("requires a name and a valid email", () => {
    expect(quoteSubmissionSchema.safeParse({ nome: "", email: "invalid" }).success).toBe(false);
    expect(quoteSubmissionSchema.safeParse({ nome: "Maria", email: "maria@example.com" }).success).toBe(true);
  });

  it("does not mistake a normal HTML response for Netlify delivery", () => {
    expect(isNetlifyFormResponse(new Response("ok", { status: 200 }))).toBe(false);
    expect(isNetlifyFormResponse(new Response("ok", {
      status: 200,
      headers: { "x-nf-request-id": "test-request" },
    }))).toBe(true);
    expect(isNetlifyFormResponse(new Response("ok", {
      status: 200,
      headers: { server: "Netlify" },
    }))).toBe(true);
  });

  it("posts to a static endpoint instead of the SSR home page", () => {
    expect(NETLIFY_FORM_ENDPOINT).toBe("/netlify-forms.html");
  });

  it("rejects a Netlify-hosted app or unprocessed form fallback", () => {
    const response = new Response("", { status: 200, headers: { server: "Netlify" } });
    expect(isNetlifyFormResponse(response, '<html><script src="/assets/app.js"></script></html>')).toBe(false);
    expect(isNetlifyFormResponse(response, '<form name="orcamento" data-netlify="true"></form>')).toBe(false);
    expect(isNetlifyFormResponse(new Response("", { status: 404, headers: { server: "Netlify" } }))).toBe(false);
  });

  it("includes the recommender's name when the source is Recomendação", () => {
    const data = new FormData();
    data.set("como_conheceu", "Recomendação");
    data.set("recomendacao_de", "Sofia");
    expect(buildQuotePayload(data, "Artes Gráficas").get("recomendacao_de")).toBe("Sofia");
  });

  it("omits the recommender's name when a different source is selected", () => {
    const data = new FormData();
    data.set("como_conheceu", "Instagram");
    data.set("recomendacao_de", "Sofia");
    expect(buildQuotePayload(data, "Design Gráfico").has("recomendacao_de")).toBe(false);
  });

  it("keeps the selected service and every chosen service checkbox in the submission", () => {
    const data = new FormData();
    data.set("form-name", "ignored-duplicate");
    data.set("nome", "Maria");
    data.set("email", "maria@example.com");
    data.append("como_posso_ajudar", "Identidade Visual");
    data.append("como_posso_ajudar", "Web Design");

    const payload = buildQuotePayload(data, "Design Gráfico");
    expect(payload.get("form-name")).toBe("orcamento");
    expect(payload.get("servico_escolhido")).toBe("Design Gráfico");
    expect(payload.getAll("como_posso_ajudar")).toEqual(["Identidade Visual", "Web Design"]);
  });
});

describe("Netlify static form detection", () => {
  const html = readFileSync("public/netlify-forms.html", "utf8");

  it.each([
    "servico_escolhido",
    "nome",
    "email",
    "telemovel",
    "instagram_website",
    "empresa",
    "tamanho_negocio",
    "area_marca",
    "redes_sociais",
    "quais_redes",
    "como_posso_ajudar",
    "orcamento",
    "prazo",
    "mensagem",
    "como_conheceu",
    "recomendacao_de",
    "ideia_arte",
    "ficheiros",
    "medidas",
    "sobre_marca",
  ])("declares the %s field for Netlify", (field) => {
    expect(html).toContain(`name="${field}"`);
  });
});
