"use client";

import { useEffect, useState, useSyncExternalStore, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import styles from "./page.module.css";
import { estRoleAdmin } from "@/lib/personas";
import { effacerRole, lireRole } from "@/lib/session-role";
import {
  ajouterSortie,
  formaterDateSortie,
  trierSortiesParDate,
  validerSortie,
  type EntreeFormulaireSortie,
  type Sortie,
} from "@/lib/sorties";
import { enregistrerSorties, lireSorties, suscrireAuxSorties } from "@/lib/sorties-storage";

const FORMULAIRE_VIDE: EntreeFormulaireSortie = {
  titre: "",
  date: "",
  lieu: "",
  placesDisponibles: "",
  description: "",
};

function sansAbonnement() {
  return () => {};
}

export default function Admin() {
  const router = useRouter();
  const role = useSyncExternalStore(sansAbonnement, lireRole, () => null);
  const sorties = useSyncExternalStore(suscrireAuxSorties, lireSorties, () => []);

  const [onglet, setOnglet] = useState<"tableau" | "saisie">("tableau");
  const [formulaire, setFormulaire] = useState(FORMULAIRE_VIDE);
  const [erreurs, setErreurs] = useState<string[]>([]);
  const [confirmation, setConfirmation] = useState(false);

  useEffect(() => {
    if (!estRoleAdmin(role)) {
      router.replace("/");
    }
  }, [role, router]);

  if (!estRoleAdmin(role)) {
    return null;
  }

  function changerDeRole() {
    effacerRole();
    router.push("/qui-etes-vous");
  }

  function soumettre(evenement: FormEvent) {
    evenement.preventDefault();
    const validations = validerSortie(formulaire);
    if (validations.length > 0) {
      setErreurs(validations);
      setConfirmation(false);
      return;
    }
    const nouvelle: Sortie = {
      titre: formulaire.titre,
      date: formulaire.date,
      lieu: formulaire.lieu,
      placesDisponibles: Number(formulaire.placesDisponibles),
      description: formulaire.description,
    };
    enregistrerSorties(ajouterSortie(sorties, nouvelle));
    setErreurs([]);
    setConfirmation(true);
    setFormulaire(FORMULAIRE_VIDE);
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.titre}>Espace admin</h1>
        <button className={styles.btnChanger} onClick={changerDeRole}>
          🔁 Changer de rôle
        </button>
      </div>

      <div className={styles.onglets}>
        <button
          className={onglet === "tableau" ? styles.ongletActif : styles.onglet}
          onClick={() => setOnglet("tableau")}
        >
          🏠 Tableau de bord
        </button>
        <button
          className={onglet === "saisie" ? styles.ongletActif : styles.onglet}
          onClick={() => setOnglet("saisie")}
        >
          ➕ Saisir un événement
        </button>
      </div>

      {onglet === "tableau" && (
        <div className={styles.liste}>
          {trierSortiesParDate(sorties).map((sortie) => (
            <article key={sortie.titre} className={styles.sortieItem}>
              <span className={styles.datePill}>{formaterDateSortie(sortie.date)}</span>
              <strong>{sortie.titre}</strong>
              <span className={styles.lieu}>📍 {sortie.lieu}</span>
            </article>
          ))}
        </div>
      )}

      {onglet === "saisie" && (
        <form className={styles.formulaire} onSubmit={soumettre}>
          {confirmation && (
            <p className={styles.confirmation}>
              ✅ Événement publié ! Il est visible sur l&apos;Accueil.
            </p>
          )}
          {erreurs.length > 0 && (
            <ul className={styles.erreurs}>
              {erreurs.map((erreur) => (
                <li key={erreur}>{erreur}</li>
              ))}
            </ul>
          )}
          <label className={styles.champ}>
            Titre
            <input
              value={formulaire.titre}
              onChange={(e) => setFormulaire({ ...formulaire, titre: e.target.value })}
            />
          </label>
          <label className={styles.champ}>
            Date
            <input
              type="date"
              value={formulaire.date}
              onChange={(e) => setFormulaire({ ...formulaire, date: e.target.value })}
            />
          </label>
          <label className={styles.champ}>
            Lieu
            <input
              value={formulaire.lieu}
              onChange={(e) => setFormulaire({ ...formulaire, lieu: e.target.value })}
            />
          </label>
          <label className={styles.champ}>
            Places disponibles
            <input
              type="number"
              min="1"
              value={formulaire.placesDisponibles}
              onChange={(e) =>
                setFormulaire({ ...formulaire, placesDisponibles: e.target.value })
              }
            />
          </label>
          <label className={styles.champ}>
            Description
            <textarea
              value={formulaire.description}
              onChange={(e) => setFormulaire({ ...formulaire, description: e.target.value })}
            />
          </label>
          <button type="submit" className={styles.btnPublier}>
            Publier l&apos;événement
          </button>
        </form>
      )}
    </div>
  );
}
