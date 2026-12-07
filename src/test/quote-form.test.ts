import { describe, expect, it } from "vitest";

import {
  buildQuotePayload,
  isWeb3FormsSuccess,
  WEB3FORMS_ACCESS_KEY,
  WEB3FORMS_ENDPOINT,
  quoteFormFields,
  quoteFormNames,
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

describe("Web3Forms payload", () => {
  it("keeps the three requested form identities", () => {
    expect(quoteFormNames).toEqual({
      design: "orcamento-design",
      "social-media": "orcamento-social",
      "artes-graficas": "orcamento-artes",
    });
  });

  it("posts JSON metadata to Web3Forms and joins multiple choices", () => {
    const data = new FormData();
    data.set("nome", "Maria");
    data.set("email", "maria@example.com");
    data.append("como_posso_ajudar", "Identidade Visual");
    data.append("como_posso_ajudar", "Design Editorial");
    const payload = buildQuotePayload(data, "design", "Design Gráfico");
    expect(WEB3FORMS_ENDPOINT).toBe("https://api.web3forms.com/submit");
    expect(payload).toMatchObject({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: "Novo pedido de orçamento — Design Gráfico",
      from_name: "Maria",
      replyto: "maria@example.com",
      servico_escolhido: "Design Gráfico",
      como_posso_ajudar: "Identidade Visual, Design Editorial",
    });
    expect(JSON.parse(JSON.stringify(payload))).toEqual(payload);
  });

  it("drops the recommender unless the source is Recomendação", () => {
    const data = new FormData();
    data.set("como_conheceu", "Recomendação");
    data.set("recomendacao_de", "Sofia");
    expect(buildQuotePayload(data, "design", "x")["recomendacao_de"]).toBe("Sofia");
    data.set("como_conheceu", "Instagram");
    expect(buildQuotePayload(data, "design", "x")).not.toHaveProperty("recomendacao_de");
  });

  it("drops which networks unless the answer is Sim", () => {
    const data = new FormData();
    data.set("redes_sociais", "Ainda não");
    data.set("quais_redes", "Instagram");
    expect(buildQuotePayload(data, "social-media", "x")).not.toHaveProperty("quais_redes");
    data.set("redes_sociais", "Sim");
    expect(buildQuotePayload(data, "social-media", "x")["quais_redes"]).toBe("Instagram");
  });

  it("sends an optional art reference link and never sends attachments", () => {
    const data = new FormData();
    data.set("link_ficheiros", "https://drive.google.com/example");
    data.set("ficheiros", new File(["reference"], "ref.txt"));
    const payload = buildQuotePayload(data, "artes-graficas", "Artes Gráficas");
    expect(payload["link_ficheiros"]).toBe("https://drive.google.com/example");
    expect(payload).not.toHaveProperty("ficheiros");
    expect(quoteFormFields["artes-graficas"]).toContain("link_ficheiros");
    expect(quoteFormFields["artes-graficas"]).not.toContain("ficheiros");
  });

  it("ignores fields that don't belong to the chosen service", () => {
    const data = new FormData();
    data.set("area_marca", "Moda");
    expect(buildQuotePayload(data, "artes-graficas", "x")).not.toHaveProperty("area_marca");
  });

  it("requires a name and a valid email", () => {
    expect(quoteSubmissionSchema.safeParse({ nome: "", email: "invalid" }).success).toBe(false);
    expect(quoteSubmissionSchema.safeParse({ nome: "Maria", email: "maria@example.com" }).success).toBe(true);
  });

  it("accepts success only when Web3Forms returns the boolean true", () => {
    expect(isWeb3FormsSuccess({ success: true })).toBe(true);
    expect(isWeb3FormsSuccess({ success: false })).toBe(false);
    expect(isWeb3FormsSuccess({ success: "true" })).toBe(false);
    expect(isWeb3FormsSuccess({})).toBe(false);
    expect(isWeb3FormsSuccess(null)).toBe(false);
  });
});
