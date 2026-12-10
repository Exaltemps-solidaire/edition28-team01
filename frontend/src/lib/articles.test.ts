import { describe, expect, it } from "vitest";
import { ajouterArticle, validerArticle } from "@/lib/articles";

describe("validerArticle", () => {
  it("exige un titre et une description", () => {
    expect(validerArticle({ titre: "", description: "", image: "" })).toEqual([
      "Le titre est requis.",
      "La description est requise.",
    ]);
  });

  it("ne signale aucune erreur quand titre et description sont remplis", () => {
    expect(
      validerArticle({ titre: "Un titre", description: "Une description", image: "" }),
    ).toEqual([]);
  });
});

describe("ajouterArticle", () => {
  it("ajoute le nouvel article en tête de liste", () => {
    const existant = [{ id: "1", titre: "Ancien", description: "..." }];
    const nouvel = { id: "2", titre: "Nouveau", description: "..." };
    const resultat = ajouterArticle(existant, nouvel);
    expect(resultat[0]).toEqual(nouvel);
    expect(resultat).toHaveLength(2);
  });
});
