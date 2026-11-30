import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

import {
  buildQuotePayload,
  isNetlifyFormResponse,
  parseQuoteService,
  quoteServiceForGroup,
  quoteSubmissionSchema,
} from "@/lib/quote-form";

describe("Quote form service selection", () => {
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
  ])("declares the %s field for Netlify", (field) => {
    expect(html).toContain(`name="${field}"`);
  });
});
