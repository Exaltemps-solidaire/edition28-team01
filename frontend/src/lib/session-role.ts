import type { RolePersona } from "./personas";

const CLE_STOCKAGE = "phenix-role";

export function enregistrerRole(role: RolePersona): void {
  window.localStorage.setItem(CLE_STOCKAGE, role);
}

export function lireRole(): RolePersona | null {
  return window.localStorage.getItem(CLE_STOCKAGE) as RolePersona | null;
}

export function effacerRole(): void {
  window.localStorage.removeItem(CLE_STOCKAGE);
}
