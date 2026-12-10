import { formaterDateSortie, type Sortie } from "./sorties";

export type Reseau = "facebook" | "instagram";

export function genererPostReseau(sortie: Sortie, reseau: Reseau): string {
  const base = `📅 ${sortie.titre}\n🗓️ ${formaterDateSortie(sortie.date)}\n📍 ${sortie.lieu}\nAssociation Phénix — sport et loisirs adaptés dans le Pays d'Aix.`;
  if (reseau === "instagram") {
    return `${base}\n#Phenix #PaysAix #SportAdapte`;
  }
  return base;
}
