export type Article = {
  id: string;
  titre: string;
  description: string;
  image?: string;
};

export type EntreeFormulaireArticle = {
  titre: string;
  description: string;
  image: string;
};

export function validerArticle(entree: EntreeFormulaireArticle): string[] {
  const erreurs: string[] = [];
  if (!entree.titre.trim()) erreurs.push("Le titre est requis.");
  if (!entree.description.trim()) erreurs.push("La description est requise.");
  return erreurs;
}

export function ajouterArticle(articles: Article[], nouvel: Article): Article[] {
  return [nouvel, ...articles];
}
