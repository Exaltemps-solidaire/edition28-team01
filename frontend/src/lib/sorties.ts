export type Sortie = {
  titre: string;
  date: string;
  lieu: string;
  placesDisponibles: number;
};

export const SORTIES_EXEMPLE: Sortie[] = [
  {
    titre: "Marché de l'Artisanat de Pertuis",
    date: "2026-02-07",
    lieu: "Pertuis",
    placesDisponibles: 8,
  },
  {
    titre: "Bowling d'Aix-en-Provence",
    date: "2026-01-10",
    lieu: "Aix-en-Provence",
    placesDisponibles: 4,
  },
  {
    titre: "Visite du Musée Granet",
    date: "2026-01-24",
    lieu: "Aix-en-Provence",
    placesDisponibles: 6,
  },
];

export function trierSortiesParDate(sorties: Sortie[]): Sortie[] {
  return [...sorties].sort((a, b) => a.date.localeCompare(b.date));
}

export function formaterDateSortie(date: string): string {
  return new Date(`${date}T00:00:00`).toLocaleDateString("fr-FR", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}
