import { describe, expect, it } from "vitest";

import { englishServiceGroups, serviceGroups } from "@/components/site/Portfolio";
import { serviceDetails } from "@/components/site/service-details";

const removedServices = [
  "Email Marketing",
  "Web Design",
  "Motion Design",
  "Artes Finais",
  "Análise de Resultados",
];

describe("Offered services", () => {
  it.each(removedServices)("does not offer %s", (service) => {
    expect(serviceGroups.flatMap((group) => group.items)).not.toContain(service);
    expect(serviceDetails).not.toHaveProperty(service);
  });

  it("renames Editorial Design without Posters in both languages", () => {
    expect(serviceGroups[0]?.items).toContain("Design Editorial");
    expect(serviceGroups[0]?.items).not.toContain("Design Editorial & Cartazes");
    expect(englishServiceGroups[0]?.items).toContain("Editorial Design");
    expect(englishServiceGroups[0]?.items).not.toContain("Editorial Design & Posters");
  });

  it("combines image and video production with editing", () => {
    expect(serviceGroups[1]?.items).toContain("Captação e Edição de Imagem e Vídeo");
    expect(serviceGroups[1]?.items).not.toContain("Captação de Conteúdos");
    expect(serviceGroups[1]?.items).not.toContain("Edição de Imagem e Vídeo");
    expect(englishServiceGroups[1]?.items).toContain("Image & Video Production and Editing");
    expect(serviceDetails["Captação e Edição de Imagem e Vídeo"]?.description.pt).toContain("capto conteúdos de imagem e vídeo");
  });

  it("keeps Portuguese and English service options aligned", () => {
    expect(englishServiceGroups.map((group) => group.items.length)).toEqual(
      serviceGroups.map((group) => group.items.length),
    );
  });
});
