"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import styles from "./page.module.css";
import {
  SORTIES_EXEMPLE,
  formaterDateSortie,
  trierSortiesParDate,
} from "@/lib/sorties";
import { lireSorties, suscrireAuxSorties } from "@/lib/sorties-storage";

// Placeholder : aucune URL HelloAsso réelle n'est fournie dans la passation.
// À remplacer par la page de don réelle de l'association Phénix dès qu'elle est connue.
const URL_DON_HELLOASSO = "https://www.helloasso.com/";

export default function Home() {
  const sortiesBrutes = useSyncExternalStore(
    suscrireAuxSorties,
    lireSorties,
    () => SORTIES_EXEMPLE,
  );

  const sorties = trierSortiesParDate(sortiesBrutes);

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <img className={styles.logo} src="/logo-phenix.png" alt="Logo de l'association Phénix" />
        <div className={styles.ctaRow}>
          <a
            className={styles.btnDon}
            href={URL_DON_HELLOASSO}
            target="_blank"
            rel="noopener"
          >
            ❤️ Faire un don
          </a>
          <button className={styles.btnRejoindre}>🤝 Nous rejoindre</button>
        </div>
      </header>

      <div className={styles.hero}>
        <p className={styles.slogan}>Phénix, déploie tes ailes !</p>
        <h1>Sport et loisirs adaptés<br />dans le Pays d&apos;Aix</h1>
      </div>

      <section className={styles.section}>
        <p className={styles.sectionTitle}>📅 Prochaines sorties</p>
        {sorties.map((sortie) => (
          <article key={sortie.titre} className={styles.sortieCard}>
            <span className={styles.datePill}>{formaterDateSortie(sortie.date)}</span>
            <h3>{sortie.titre}</h3>
            <p className={styles.lieu}>📍 {sortie.lieu}</p>
            <p className={styles.places}>
              ✅ {sortie.placesDisponibles} places disponibles — contactez-nous pour vous inscrire
            </p>
          </article>
        ))}
      </section>

      <section className={styles.section}>
        <Link href="/qui-etes-vous" className={styles.btnAdmin}>
          🔧 Accéder à l&apos;espace admin
        </Link>
      </section>
    </div>
  );
}
