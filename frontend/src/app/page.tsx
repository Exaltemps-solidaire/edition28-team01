"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import styles from "./page.module.css";
import {
  SORTIES_EXEMPLE,
  formaterDateSortie,
  trierSortiesParDate,
} from "@/lib/sorties";
import { lireSorties, suscrireAuxSorties } from "@/lib/sorties-storage";
import { lireArticles, suscrireAuxArticles } from "@/lib/articles-storage";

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
  const articles = useSyncExternalStore(suscrireAuxArticles, lireArticles, () => []);

  const [replie, setReplie] = useState(false);

  useEffect(() => {
    function auScroll() {
      setReplie(window.scrollY > 40);
    }
    window.addEventListener("scroll", auScroll, { passive: true });
    return () => window.removeEventListener("scroll", auScroll);
  }, []);

  return (
    <div className={styles.page}>
      <header className={`${styles.header} ${replie ? styles.headerReplie : ""}`}>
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
        <div className={styles.cartes}>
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
        </div>
      </section>

      {articles.length > 0 && (
        <section className={styles.section}>
          <p className={styles.sectionTitle}>📰 Articles</p>
          <div className={styles.cartes}>
            {articles.map((article) => (
              <article key={article.id} className={styles.sortieCard}>
                {article.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    className={styles.articleImage}
                    src={article.image}
                    alt={article.titre}
                  />
                )}
                <h3>{article.titre}</h3>
                <p className={styles.lieu}>{article.description}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      <section className={styles.section}>
        <Link href="/qui-etes-vous" className={styles.btnAdmin}>
          🔧 Accéder à l&apos;espace admin
        </Link>
      </section>
    </div>
  );
}
