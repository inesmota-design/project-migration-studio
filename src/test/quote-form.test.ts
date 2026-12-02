import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import {
  buildQuotePayload,
  isNetlifyFormResponse,
  NETLIFY_FORM_ENDPOINT,
  netlifyFormNames,
  quoteFormFields,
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
  it("sends url-encoded text with form-name orcamento-<service> and joins multiple choices", () => {
    const data = new FormData();
    data.set("nome", "Maria");
    data.set("email", "maria@example.com");
    data.append("como_posso_ajudar", "Identidade Visual");
    data.append("como_posso_ajudar", "Web Design");
    const p = buildQuotePayload(data, "design", "Design Gráfico");
    expect(p.headers["Content-Type"]).toBe("application/x-www-form-urlencoded");
    expect(typeof p.body).toBe("string");
    expect(p.text.get("form-name")).toBe("orcamento-design");
    expect(p.text.get("servico_escolhido")).toBe("Design Gráfico");
    expect(p.text.get("como_posso_ajudar")).toBe("Identidade Visual, Web Design");
    expect(buildQuotePayload(data, "social-media", "Social Media").text.get("form-name")).toBe("orcamento-social");
    expect(buildQuotePayload(data, "artes-graficas", "Artes Gráficas").text.get("form-name")).toBe("orcamento-artes");
  });
  it("posts to the site root", () => {
    expect(NETLIFY_FORM_ENDPOINT).toBe("/");
  });
  it("drops the recommender unless the source is Recomendação", () => {
    const data = new FormData();
    data.set("como_conheceu", "Recomendação");
    data.set("recomendacao_de", "Sofia");
    expect(buildQuotePayload(data, "design", "x").text.get("recomendacao_de")).toBe("Sofia");
    data.set("como_conheceu", "Instagram");
    expect(buildQuotePayload(data, "design", "x").text.has("recomendacao_de")).toBe(false);
  });
  it("drops which networks unless the answer is Sim", () => {
    const data = new FormData();
    data.set("redes_sociais", "Ainda não");
    data.set("quais_redes", "Instagram");
    expect(buildQuotePayload(data, "social-media", "x").text.has("quais_redes")).toBe(false);
    data.set("redes_sociais", "Sim");
    expect(buildQuotePayload(data, "social-media", "x").text.get("quais_redes")).toBe("Instagram");
  });
  it("keeps attached art references by switching to multipart", () => {
    const data = new FormData();
    data.set("ficheiros", new File(["reference"], "ref.txt"));
    const p = buildQuotePayload(data, "artes-graficas", "Artes Gráficas");
    expect(p.body instanceof FormData).toBe(true);
    if (!(p.body instanceof FormData)) return;
    expect((p.body.get("ficheiros") as File).name).toBe("ref.txt");
    expect(p.body.get("form-name")).toBe("orcamento-artes");
  });
  it("ignores fields that don't belong to the chosen service", () => {
    const data = new FormData();
    data.set("area_marca", "Moda");
    expect(buildQuotePayload(data, "artes-graficas", "x").text.has("area_marca")).toBe(false);
  });
  it("requires a name and a valid email", () => {
    expect(quoteSubmissionSchema.safeParse({ nome: "", email: "invalid" }).success).toBe(false);
    expect(quoteSubmissionSchema.safeParse({ nome: "Maria", email: "maria@example.com" }).success).toBe(true);
  });
  it("does not mistake a normal HTML response for Netlify delivery", () => {
    expect(isNetlifyFormResponse(new Response("ok", { status: 200 }))).toBe(false);
    expect(isNetlifyFormResponse(new Response("ok", { status: 200, headers: { "x-nf-request-id": "t" } }))).toBe(true);
  });
});

describe("Netlify static form detection", () => {
  const html = readFileSync("public/netlify-forms.html", "utf8");
  it.each(Object.entries(netlifyFormNames))("declares every %s field", (service, name) => {
    const block = html.slice(html.indexOf(`name="${name}"`), html.indexOf("</form>", html.indexOf(`name="${name}"`)));
    for (const field of quoteFormFields[service as keyof typeof quoteFormFields]) expect(block).toContain(`name="${field}"`);
  });
});
