export type RolePersona = "tresoriere" | "fondateur" | "mecene" | "benevole" | "visiteur";

export type Persona = {
  nom: string;
  role: RolePersona;
  intitule: string;
};

export const PERSONAS_EXEMPLE: Persona[] = [
  { nom: "Claire Dubois", role: "tresoriere", intitule: "Trésorière" },
  { nom: "Marc Lefèvre", role: "fondateur", intitule: "Fondateur" },
  { nom: "Sophie Martin", role: "benevole", intitule: "Bénévole accompagnatrice" },
  { nom: "Jean Dupont", role: "mecene", intitule: "Mécène" },
  { nom: "Famille Benali", role: "visiteur", intitule: "Visiteur du site" },
];

const ROLES_ADMIN: RolePersona[] = ["tresoriere", "fondateur"];

export function cheminPourRole(role: RolePersona): string {
  return ROLES_ADMIN.includes(role) ? "/admin" : "/";
}

export function estRoleAdmin(role: RolePersona | null): boolean {
  return role !== null && ROLES_ADMIN.includes(role);
}
