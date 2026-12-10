import { beforeEach, describe, expect, it } from "vitest";
import { enregistrerSorties, lireSorties } from "@/lib/sorties-storage";
import { SORTIES_EXEMPLE, type Sortie } from "@/lib/sorties";

beforeEach(() => {
  window.localStorage.clear();
});

describe("lireSorties", () => {
  it("renvoie la même référence tant que le contenu stocké n'a pas changé", () => {
    const sortie: Sortie = {
      titre: "Visite du Parc du Mugel",
      date: "2026-03-07",
      lieu: "La Ciotat",
      placesDisponibles: 8,
    };
    enregistrerSorties([sortie]);

    const premiereLecture = lireSorties();
    const deuxiemeLecture = lireSorties();

    expect(deuxiemeLecture).toBe(premiereLecture);
  });

  it("renvoie un nouveau résultat quand le contenu stocké change réellement", () => {
    enregistrerSorties(SORTIES_EXEMPLE);
    const avant = lireSorties();

    const nouvelle: Sortie = {
      titre: "Nouvelle sortie",
      date: "2026-04-01",
      lieu: "Aix-en-Provence",
      placesDisponibles: 5,
    };
    enregistrerSorties([...SORTIES_EXEMPLE, nouvelle]);
    const apres = lireSorties();

    expect(apres).not.toBe(avant);
    expect(apres.map((s) => s.titre)).toContain("Nouvelle sortie");
  });
});
