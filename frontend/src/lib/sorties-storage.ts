import { SORTIES_EXEMPLE, type Sortie } from "./sorties";

const CLE_STOCKAGE = "phenix-sorties";
const EVENEMENT_CHANGEMENT = "phenix-sorties-changed";

let dernierBrut: string | null = null;
let dernierSnapshot: Sortie[] = SORTIES_EXEMPLE;

export function lireSorties(): Sortie[] {
  const brut = window.localStorage.getItem(CLE_STOCKAGE);
  if (brut === dernierBrut) return dernierSnapshot;
  dernierBrut = brut;
  if (!brut) {
    dernierSnapshot = SORTIES_EXEMPLE;
    return dernierSnapshot;
  }
  try {
    dernierSnapshot = JSON.parse(brut) as Sortie[];
  } catch {
    dernierSnapshot = SORTIES_EXEMPLE;
  }
  return dernierSnapshot;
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
