import type { Article } from "./articles";

const CLE_STOCKAGE = "phenix-articles";
const EVENEMENT_CHANGEMENT = "phenix-articles-changed";
const ARTICLES_VIDE: Article[] = [];

let dernierBrut: string | null = null;
let dernierSnapshot: Article[] = ARTICLES_VIDE;

export function lireArticles(): Article[] {
  const brut = window.localStorage.getItem(CLE_STOCKAGE);
  if (brut === dernierBrut) return dernierSnapshot;
  dernierBrut = brut;
  if (!brut) {
    dernierSnapshot = ARTICLES_VIDE;
    return dernierSnapshot;
  }
  try {
    dernierSnapshot = JSON.parse(brut) as Article[];
  } catch {
    dernierSnapshot = ARTICLES_VIDE;
  }
  return dernierSnapshot;
}

export function enregistrerArticles(articles: Article[]): void {
  window.localStorage.setItem(CLE_STOCKAGE, JSON.stringify(articles));
  window.dispatchEvent(new Event(EVENEMENT_CHANGEMENT));
}

export function suscrireAuxArticles(rafraichir: () => void): () => void {
  window.addEventListener("storage", rafraichir);
  window.addEventListener(EVENEMENT_CHANGEMENT, rafraichir);
  return () => {
    window.removeEventListener("storage", rafraichir);
    window.removeEventListener(EVENEMENT_CHANGEMENT, rafraichir);
  };
}
