import { describe, expect, it } from "vitest";
import { cheminPourRole, PERSONAS_EXEMPLE } from "./personas";

describe("cheminPourRole", () => {
  it("envoie la trésorière et le fondateur vers l'espace admin", () => {
    expect(cheminPourRole("tresoriere")).toBe("/admin");
    expect(cheminPourRole("fondateur")).toBe("/admin");
  });

  it("envoie les autres rôles vers l'accueil public", () => {
    expect(cheminPourRole("mecene")).toBe("/");
    expect(cheminPourRole("benevole")).toBe("/");
    expect(cheminPourRole("visiteur")).toBe("/");
  });
});

describe("PERSONAS_EXEMPLE", () => {
  it("propose une personne par rôle du scénario", () => {
    const roles = PERSONAS_EXEMPLE.map((p) => p.role);
    expect(new Set(roles).size).toBe(roles.length);
  });
});
