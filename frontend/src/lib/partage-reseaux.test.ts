import { describe, expect, it } from "vitest";
import { genererPostReseau } from "@/lib/partage-reseaux";
import type { Sortie } from "@/lib/sorties";

const sortie: Sortie = {
  titre: "Visite du Parc du Mugel",
  date: "2026-03-07",
  lieu: "La Ciotat",
  placesDisponibles: 8,
};

describe("genererPostReseau", () => {
  it("reprend le titre, la date et le lieu de la sortie", () => {
    const texte = genererPostReseau(sortie, "facebook");
    expect(texte).toContain("Visite du Parc du Mugel");
    expect(texte).toContain("La Ciotat");
    expect(texte).toContain("mars");
  });

  it("ajoute des hashtags pour Instagram, pas pour Facebook", () => {
    expect(genererPostReseau(sortie, "instagram")).toContain("#Phenix");
    expect(genererPostReseau(sortie, "facebook")).not.toContain("#Phenix");
  });
});
