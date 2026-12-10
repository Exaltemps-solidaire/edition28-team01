"use client";

import { useRouter } from "next/navigation";
import styles from "./page.module.css";
import { effacerRole } from "@/lib/session-role";

export default function Admin() {
  const router = useRouter();

  function changerDeRole() {
    effacerRole();
    router.push("/qui-etes-vous");
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.titre}>Espace admin</h1>
        <button className={styles.btnChanger} onClick={changerDeRole}>
          🔁 Changer de rôle
        </button>
      </div>
      <p className={styles.placeholder}>
        Tableau de bord et saisie d&apos;événement arrivent dans une prochaine itération.
      </p>
    </div>
  );
}
