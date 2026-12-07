import { describe, expect, it } from "vitest";

import { splitTestimonialQuote, testimonials } from "@/lib/testimonials";

const fabio = testimonials.find((testimonial) => testimonial.id === "fabio-gomes");
const rita = testimonials.find((testimonial) => testimonial.id === "rita-coimbra");

describe("testimonials", () => {
  it("shows Fábio's first paragraph as the excerpt and keeps the Instagram contribution in the full text", () => {
    expect(fabio).toBeDefined();
    const { excerpt, remainder } = splitTestimonialQuote(fabio!.quote.pt);

    expect(excerpt).toBe(
      "A Inês distingue-se pela sua criatividade, versatilidade e capacidade de transformar ideias em soluções visuais de elevada qualidade. É uma profissional responsável, atenta ao detalhe e com uma enorme vontade de evoluir.",
    );
    expect(excerpt).not.toContain("Instagram");
    expect(remainder).toContain("plano estratégico para o nosso Instagram");
  });

  it("uses a local photograph for every recommendation", () => {
    expect(testimonials).toHaveLength(4);
    testimonials.forEach((testimonial) => {
      expect(testimonial.photo).toBe(`/assets/testimonials/${testimonial.id}.webp`);
    });
  });

  it("includes Rita's recommendation with separate Portuguese and English letters", () => {
    expect(rita?.name).toBe("Rita Coimbra");
    expect(rita?.profile).toBe("https://www.linkedin.com/in/ritamcoimbra/");
    expect(rita?.letter?.pt).toBe("/assets/carta-recomendacao-rita-coimbra-pt.pdf");
    expect(rita?.letter?.en).toBe("/assets/carta-recomendacao-rita-coimbra-en.pdf");
    expect(splitTestimonialQuote(rita!.quote.pt).remainder).toContain("mais-valia");
  });
});
