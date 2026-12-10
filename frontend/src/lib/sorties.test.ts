import { describe, expect, it } from "vitest";
import {
  ajouterSortie,
  formaterDateSortie,
  trierSortiesParDate,
  validerSortie,
  type EntreeFormulaireSortie,
  type Sortie,
} from "@/lib/sorties";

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

const formulaireValide: EntreeFormulaireSortie = {
  titre: "Visite du Parc du Mugel",
  date: "2026-02-21",
  lieu: "La Ciotat",
  placesDisponibles: "8",
  description: "Promenade en plein air.",
};

describe("validerSortie", () => {
  it("n'a aucune erreur quand tous les champs requis sont remplis", () => {
    expect(validerSortie(formulaireValide)).toEqual([]);
  });

  it("signale les champs requis manquants", () => {
    const erreurs = validerSortie({ ...formulaireValide, titre: "", placesDisponibles: "0" });
    expect(erreurs).toContain("Le titre est requis.");
    expect(erreurs).toContain("Le nombre de places doit être un nombre positif.");
  });
});

describe("ajouterSortie", () => {
  it("insère la nouvelle sortie triée par date avec les sorties existantes", () => {
    const existantes = [sortie("Bowling d'Aix-en-Provence", "2026-01-10")];
    const nouvelle = sortie("Visite du Parc du Mugel", "2026-01-05");

    const miseAJour = ajouterSortie(existantes, nouvelle);

    expect(miseAJour.map((s) => s.titre)).toEqual([
      "Visite du Parc du Mugel",
      "Bowling d'Aix-en-Provence",
    ]);
  });
});
