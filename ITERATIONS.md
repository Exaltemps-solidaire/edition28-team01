# Plan d'itérations — Phénix (équipe K3HV3B)

**Plan validé le 2026-12-10** : l'Accueil Phénix est confirmé comme écran principal de l'itération 1 ; le Tableau de bord et la Saisie d'événement sont deux onglets d'un même écran admin (pas une fusion, c'était déjà prévu ainsi) — l'itération 3 est ajustée en conséquence ci-dessous.

**Itération 1 démarrée le 2026-12-10** : temps restant annoncé à ce moment, 60 minutes.

**Itération 2 démarrée le 2026-12-10** : temps restant annoncé à ce moment, 50 minutes.

- **Source du plan** : proposé par l'agent — aucun plan d'itérations de l'équipe trouvé dans la passation (pas de `cadrage/*iteration*`, pas de clé `iterations` dans `passation.json`).
- **Temps restant annoncé** : 90 minutes (demandé le 2026-12-10, au début de la planification).
- **Durée d'un tour de test PM Lab** : 10 minutes (valeur par défaut — le développeur ne la connaît pas).
- **Capacité** : une itération coûte au moins codage (≤10 min) + publication (~5 min) + tour de test (10 min) ≈ 15 à 25 min. Sur 90 minutes, cela tient **3 à 4 itérations**, pas plus — le programme complet de la passation (5 écrans + saisie + partage réseaux + dons/contact) ne rentre pas en entier.

## ✂️ Ce qui sort du périmètre de ce build

Hors périmètre de la passation elle-même (`cadrage/7-prd.md`, section « Hors périmètre ») :
- connexion, création de compte, réinitialisation de mot de passe ;
- intégration API temps réel des réseaux sociaux (compteurs d'abonnés) ;
- paiement en ligne, espace adhérent, planification des éducateurs, logistique des séjours, inscriptions annuelles.

Probablement hors du temps de ce build (à reconfirmer après l'itération 3, selon le temps restant réel) :
- le partage réseaux automatique (post FB/Instagram prêt à copier) ;
- le dossier de présentation téléchargeable et le formulaire « Nous soutenir » en trois onglets complets — une version simplifiée (un bouton don + un lien mailto) peut remplacer l'écran complet si le temps manque.

## Points validés avec les cadreurs

1. **Écran principal de l'itération 1** : l'Accueil Phénix (public), confirmé.
2. **Écran admin en deux onglets** : Tableau de bord et Saisie d'événement sont deux onglets d'un même écran admin — pas une fusion arbitraire, c'était déjà prévu ainsi. Pas de route séparée pour « Événement publié ! » : un message de confirmation inline à la place, dans l'onglet Saisie.

---

## Itération 1 : Le squelette est en ligne et montre l'Accueil Phénix aux couleurs de l'association

- **Dans le périmètre** :
  - Contrat de déployabilité posé (`.env.example`, `DEPLOIEMENT.md`) sur le squelette déjà présent (`api/`, `frontend/`).
  - Écran Accueil Phénix (public) : en-tête avec logo et slogan, planning de 2-3 sorties d'exemple (données en dur), boutons « Faire un don » et « Nous rejoindre » visibles sans défiler (liens non fonctionnels pour l'instant).
  - Charte appliquée dès cette première livraison : couleurs (`contexte/charte.md`), typographie lisible, pas de style par défaut.
- **Hors périmètre** : sélection de rôle, admin, saisie, partage réseaux, page « Nous soutenir » détaillée.
- **Critères d'acceptation** :
  - Étant donné l'application déployée, quand on ouvre l'URL publique, alors l'Accueil Phénix s'affiche avec le logo et les couleurs de la charte.
  - Étant donné l'Accueil Phénix, quand on la consulte, alors un planning de 2 à 3 sorties d'exemple est visible, trié par date.
  - Étant donné l'Accueil Phénix, quand on la consulte, alors les boutons « Faire un don » et « Nous rejoindre » sont visibles sur le premier écran.
- **Hypothèse de l'équipe couverte** : hypothèse 3 (bouton don/contact visible dès l'accueil) — visibilité seulement, pas encore le clic fonctionnel.
- **Codage estimé** : 10 minutes.
- **Fichiers prévus** : page Accueil, fichier de thème/couleurs, données d'exemple des sorties, `.env.example`, `DEPLOIEMENT.md` (~5).
- **Tests unitaires prévus** : 1, sur la fonction de tri des sorties par date.
- **Étapes ajoutées à la démo** : ouvrir l'URL publique, vérifier planning + boutons visibles.
- **Bilan** :
  - **Durée de codage réelle** : 4 minutes (budget 10 min, pas de dépassement, pas d'alarme déclenchée).
  - **Critères satisfaits** : les 3 — Accueil Phénix en ligne avec logo et couleurs de la charte ; planning de 3 sorties d'exemple trié par date ; boutons « Faire un don » et « Nous rejoindre » visibles sans défiler.
  - **Reporté** : rien de cette itération — clic fonctionnel des boutons don/rejoindre reste hors périmètre (prévu itération 5, « À venir »).
  - **Bloqué/refusé par le harnais** : rien — tests Vitest passants, `verifier-deployabilite.sh` sans BORNE, signal PM Lab non bloqué.
  - **Démo Playwright (hors DoD)** : étape ajoutée à `e2e/demo.spec.ts`, mais `npx playwright install chromium` a récupéré le binaire sans ses dépendances système (`libnspr4.so` manquante) ; installer les paquets système sort du périmètre de cette itération. Démo non exécutée localement — signalé, ne bloque pas la publication.
  - **Modifications** :
    - `frontend/src/lib/sorties.ts` : type `Sortie`, données d'exemple, tri par date, formatage de date FR — sert les critères 2.
    - `frontend/src/lib/sorties.test.ts` : 3 tests Vitest sur le tri et le formatage — sert le point 2 de la DoD.
    - `frontend/src/app/page.tsx` : écran Accueil Phénix (en-tête, hero, planning) — sert les critères 1 et 3.
    - `frontend/src/app/page.module.css`, `frontend/src/app/globals.css` : charte graphique Phénix (couleurs, typographie) — sert le critère 1.
    - `frontend/src/app/layout.tsx` : titre/langue/metadata FR — sert le critère 1.
    - `frontend/public/logo-phenix.png` : logo de l'association repris de la passation — sert le critère 1.
    - `frontend/nginx.conf` : en-têtes de sécurité et CSP adaptée (ajout de `script-src`, retrait des adresses injoignables) — sert le point 4 de la DoD, évite une page blanche.
    - `api/Dockerfile`, `frontend/Dockerfile` : images de base qualifiées `docker.io/library/...` — sert le point 4 de la DoD (résolution des noms courts).
    - `.env.example`, `DEPLOIEMENT.md`, `podman-compose.yml` : contrat de déployabilité — sert le point 3 de la DoD.
    - `e2e/demo.spec.ts` : étape de démo pour l'Accueil Phénix (hors DoD).

## Itération 2 : Un visiteur choisit qui il incarne et atterrit sur le bon espace

- **Dans le périmètre** :
  - Écran « Qui êtes-vous ? » : liste de personas d'exemple (nom + rôle — trésorière, fondateur, mécène, bénévole, visiteur), choix d'un persona.
  - Redirection selon le rôle : trésorière/fondateur → vers un espace admin (vide ou minimal pour l'instant) ; autres rôles → vers l'Accueil public.
  - Un bouton « changer de rôle », accessible depuis les écrans suivants, ramène à cet écran.
- **Hors périmètre** : contenu réel de l'espace admin (itération 3), vraie authentification.
- **Critères d'acceptation** :
  - Étant donné le lancement de l'application, quand on arrive sur l'écran « Qui êtes-vous ? », alors la liste des personas d'exemple s'affiche.
  - Étant donné un persona choisi, quand on valide, alors on accède à la vue correspondant à son rôle.
  - Étant donné une session en cours, quand on clique sur « changer de rôle », alors on revient à l'écran de sélection.
- **Hypothèse de l'équipe couverte** : aucune directement — prépare l'accès à l'hypothèse 4 (autonomie par rôle), hors périmètre mesuré ce build.
- **Codage estimé** : 8 minutes.
- **Fichiers prévus** : page « Qui êtes-vous ? », données des personas, état du rôle choisi, lien depuis le layout (~4).
- **Tests unitaires prévus** : 1, sur la fonction qui détermine la redirection selon le rôle choisi.
- **Étapes ajoutées à la démo** : choisir le persona trésorière, vérifier la redirection vers l'admin.
- **Bilan** :
  - **Durée de codage réelle** : 2 minutes (budget 10 min, pas de dépassement, pas d'alarme déclenchée).
  - **Critères satisfaits** : les 3 — la liste des 5 personas d'exemple s'affiche sur « Qui êtes-vous ? » ; le choix d'un persona redirige vers `/admin` (trésorière, fondateur) ou `/` (mécène, bénévole, visiteur) ; le bouton « Changer de rôle » sur l'espace admin ramène à l'écran de sélection.
  - **Reporté** : le contenu réel de l'espace admin (tableau de bord + saisie) et la garde d'accès par rôle (visite directe de `/admin` sans être passé par la sélection) restent prévus pour l'itération 3, comme planifié.
  - **Bloqué/refusé par le harnais** : rien — 6 tests Vitest passants (3 nouveaux sur `cheminPourRole` et les personas), `verifier-deployabilite.sh` sans BORNE, signal PM Lab non bloqué.
  - **Démo Playwright (hors DoD)** : étapes ajoutées à `e2e/demo.spec.ts` (choix du persona trésorière, changement de rôle) et vérifiées avec `--list` (spec valide, test bien détecté) ; non exécutée en conditions réelles, même blocage système que l'itération 1 (`libnspr4.so` manquante pour Chromium headless) — signalé, ne bloque pas la publication.
  - **Modifications** :
    - `frontend/src/lib/personas.ts` : type `RolePersona`, liste des 5 personas d'exemple, `cheminPourRole` — sert les critères 1 et 2.
    - `frontend/src/lib/personas.test.ts` : 3 tests Vitest sur `cheminPourRole` et l'unicité des rôles — sert le point 2 de la DoD.
    - `frontend/src/lib/session-role.ts` : lecture/écriture/effacement du rôle choisi en `localStorage` — sert les critères 2 et 3.
    - `frontend/src/app/qui-etes-vous/page.tsx` (+ `page.module.css`) : écran de sélection de persona — sert le critère 1.
    - `frontend/src/app/admin/page.tsx` (+ `page.module.css`) : espace admin minimal avec bouton « Changer de rôle » — sert les critères 2 et 3.
    - `frontend/src/app/page.tsx` (+ `page.module.css`) : lien « Accéder à l'espace admin » ajouté en bas de l'Accueil, point d'entrée vers la sélection de persona — sert le critère 1 (accessibilité de l'écran).
    - `e2e/demo.spec.ts` : étapes de démo pour la sélection de persona et le changement de rôle (hors DoD).

## Itération 3 : La trésorière saisit un événement une fois, il apparaît sur le site public

- **Dans le périmètre** :
  - Écran Admin à deux onglets : « Tableau de bord » (liste des événements déjà saisis) et « Saisir un événement » (formulaire : titre, date, lieu, places, description).
  - La validation du formulaire ajoute l'événement au planning de l'Accueil public (modification de l'écran existant) et affiche une confirmation inline dans l'onglet Saisie.
- **Hors périmètre** : partage réseaux, cases Facebook/Instagram (viennent ensuite), édition/suppression d'un événement existant.
- **Critères d'acceptation** :
  - Étant donné un rôle admin (trésorière/fondateur), quand il/elle accède à l'écran admin, alors les deux onglets (Tableau de bord, Saisir un événement) sont accessibles.
  - Étant donné le formulaire rempli et validé dans l'onglet Saisie, quand on revient sur l'Accueil public, alors l'événement apparaît dans le planning — en une seule saisie.
  - Étant donné un rôle non-admin, quand il tente d'accéder à l'écran admin, alors il est redirigé vers l'Accueil public.
- **Hypothèse de l'équipe couverte** : hypothèse 1 — « nombre de saisies nécessaires pour publier un événement » (cible : 1).
- **Codage estimé** : 10 minutes.
- **Fichiers prévus** : page admin (formulaire + liste), logique d'ajout au planning partagé, garde d'accès par rôle, mise à jour de la page Accueil pour lire les données partagées (~5).
- **Tests unitaires prévus** : 2 — validation du formulaire (champs requis), insertion de l'événement dans le planning (tri/position par date).
- **Étapes ajoutées à la démo** : se connecter en trésorière, saisir un événement, revenir à l'Accueil, vérifier sa présence dans le planning.
- **Bilan** : _à remplir en fin d'itération._

---

## À venir (à détailler au fil de l'eau, selon le temps restant après l'itération 3)

4. Partage réseaux : après validation d'un événement, un post prêt à copier (texte + lien) est généré pour Facebook et Instagram — hypothèse 2 (0 action supplémentaire).
5. Appel à agir « Nous soutenir » : bouton « Faire un don » fonctionnel (redirection HelloAsso) et formulaire de contact (bénévolat/mécénat) — hypothèse 3, volet fonctionnel.
6. Stabilisation finale pour le pitch (dès que le temps restant ne permet plus qu'une itération).
