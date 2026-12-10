"use client";

import { useRouter } from "next/navigation";
import styles from "./page.module.css";
import { cheminPourRole, PERSONAS_EXEMPLE } from "@/lib/personas";
import { enregistrerRole } from "@/lib/session-role";

export default function QuiEtesVous() {
  const router = useRouter();

  function choisirPersona(role: (typeof PERSONAS_EXEMPLE)[number]["role"]) {
    enregistrerRole(role);
    router.push(cheminPourRole(role));
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.titre}>Qui êtes-vous ?</h1>
      <p className={styles.sousTitre}>Choisissez un profil d&apos;exemple pour continuer.</p>
      <div className={styles.liste}>
        {PERSONAS_EXEMPLE.map((persona) => (
          <button
            key={persona.nom}
            className={styles.persona}
            onClick={() => choisirPersona(persona.role)}
          >
            <strong>{persona.nom}</strong>
            <span>{persona.intitule}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
