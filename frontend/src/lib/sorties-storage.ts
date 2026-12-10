import { SORTIES_EXEMPLE, type Sortie } from "./sorties";

const CLE_STOCKAGE = "phenix-sorties";
const EVENEMENT_CHANGEMENT = "phenix-sorties-changed";

export function lireSorties(): Sortie[] {
  const brut = window.localStorage.getItem(CLE_STOCKAGE);
  if (!brut) return SORTIES_EXEMPLE;
  try {
    return JSON.parse(brut) as Sortie[];
  } catch {
    return SORTIES_EXEMPLE;
  }
}

export function enregistrerSorties(sorties: Sortie[]): void {
  window.localStorage.setItem(CLE_STOCKAGE, JSON.stringify(sorties));
  window.dispatchEvent(new Event(EVENEMENT_CHANGEMENT));
}

export function suscrireAuxSorties(rafraichir: () => void): () => void {
  window.addEventListener("storage", rafraichir);
  window.addEventListener(EVENEMENT_CHANGEMENT, rafraichir);
  return () => {
    window.removeEventListener("storage", rafraichir);
    window.removeEventListener(EVENEMENT_CHANGEMENT, rafraichir);
  };
}
