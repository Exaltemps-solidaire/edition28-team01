import { describe, expect, it } from "vitest";
import { formaterDateSortie, trierSortiesParDate, type Sortie } from "@/lib/sorties";

const sortie = (titre: string, date: string): Sortie => ({
  titre,
  date,
  lieu: "Aix-en-Provence",
  placesDisponibles: 1,
});

describe("trierSortiesParDate", () => {
  it("trie les sorties de la plus proche à la plus lointaine", () => {
    const sorties = [
      sortie("Marché de l'Artisanat de Pertuis", "2026-02-07"),
      sortie("Bowling d'Aix-en-Provence", "2026-01-10"),
      sortie("Visite du Musée Granet", "2026-01-24"),
    ];

    const triees = trierSortiesParDate(sorties);

    expect(triees.map((s) => s.titre)).toEqual([
      "Bowling d'Aix-en-Provence",
      "Visite du Musée Granet",
      "Marché de l'Artisanat de Pertuis",
    ]);
  });

  it("ne modifie pas le tableau d'origine", () => {
    const sorties = [sortie("B", "2026-02-01"), sortie("A", "2026-01-01")];
    trierSortiesParDate(sorties);
    expect(sorties.map((s) => s.titre)).toEqual(["B", "A"]);
  });
});

describe("formaterDateSortie", () => {
  it("formate une date ISO en français", () => {
    expect(formaterDateSortie("2026-01-10")).toContain("janv.");
  });
});
