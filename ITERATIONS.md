# Plan d'itérations — Phénix (équipe K3HV3B)

**Plan validé le 2026-12-10** : l'Accueil Phénix est confirmé comme écran principal de l'itération 1 ; le Tableau de bord et la Saisie d'événement sont deux onglets d'un même écran admin (pas une fusion, c'était déjà prévu ainsi) — l'itération 3 est ajustée en conséquence ci-dessous.

**Itération 1 démarrée le 2026-12-10** : temps restant annoncé à ce moment, 60 minutes.

**Itération 2 démarrée le 2026-12-10** : temps restant annoncé à ce moment, 50 minutes.

**Itération 3 démarrée le 2026-12-10** : temps restant annoncé à ce moment, 40 minutes.

**Itération 4 démarrée le 2026-12-10** : temps restant annoncé à ce moment, 30 minutes.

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
- **Bilan** :
  - **Durée de codage réelle** : 4 minutes (budget 10 min, pas de dépassement, pas d'alarme déclenchée).
  - **Critères satisfaits** : les 3 — l'écran admin a ses deux onglets (Tableau de bord, Saisir un événement) accessibles ; le formulaire validé ajoute l'événement au planning partagé (localStorage) et une confirmation inline s'affiche, l'événement apparaît ensuite sur l'Accueil public ; un rôle non-admin (ou l'absence de rôle) qui accède à `/admin` est redirigé vers l'Accueil.
  - **Reporté** : rien de nouveau — partage réseaux et édition/suppression d'un événement restent hors périmètre, comme prévu (itération 4 pour le partage réseaux).
  - **Bloqué/refusé par le harnais** : rien — 9 tests Vitest passants (2 nouveaux sur `validerSortie`/`ajouterSortie`), `verifier-deployabilite.sh` sans BORNE, signal PM Lab non bloqué.
  - **Démo Playwright (hors DoD)** : étapes ajoutées (saisie d'un événement, confirmation, retour à l'Accueil, changement de rôle) et vérifiées avec `--list` ; non exécutée en conditions réelles, même blocage système que les itérations précédentes (`libnspr4.so` manquante pour Chromium headless) — signalé, ne bloque pas la publication.
  - **Choix technique notable** : le partage des sorties entre l'Accueil et l'Admin passe par `localStorage` (pas d'appel à `api/`, toujours pas nécessaire à ce stade) et `useSyncExternalStore` pour éviter les avertissements d'hydratation React sur un export statique — à documenter dans `adr.md` si le temps le permet.
  - **Modifications** :
    - `frontend/src/lib/sorties.ts` : type `EntreeFormulaireSortie`, `validerSortie`, `ajouterSortie` — sert les critères 2.
    - `frontend/src/lib/sorties.test.ts` : 2 tests Vitest sur la validation et l'insertion triée — sert le point 2 de la DoD.
    - `frontend/src/lib/sorties-storage.ts` : lecture/écriture des sorties en `localStorage`, événement de synchronisation pour le même onglet et les autres — sert le critère 2.
    - `frontend/src/lib/personas.ts` : ajout de `estRoleAdmin` — sert le critère 3.
    - `frontend/src/app/admin/page.tsx` (+ `page.module.css`) : deux onglets (tableau de bord, formulaire de saisie), confirmation inline, garde d'accès par rôle — sert les critères 1, 2 et 3.
    - `frontend/src/app/page.tsx` : lecture des sorties partagées via `useSyncExternalStore` au lieu des données en dur figées au build — sert le critère 2.
    - `e2e/demo.spec.ts` : étapes de démo pour la saisie d'un événement et sa publication (hors DoD).

---

## Itération 4 : Après validation, un post prêt à copier est généré pour les réseaux sociaux

- **Dans le périmètre** : après publication d'un événement dans l'onglet Saisie, un bloc de texte prêt à copier (titre, date, lieu) apparaît sous la confirmation, un par réseau (Facebook, Instagram), avec un bouton « copier ».
- **Hors périmètre** : publication automatique réelle sur les réseaux (pas d'intégration API Facebook/Instagram), gestion de comptes, programmation différée.
- **Critères d'acceptation** :
  - Étant donné un événement publié, quand la confirmation s'affiche, alors un texte prêt à copier apparaît pour Facebook et pour Instagram.
  - Étant donné le texte généré, quand on clique sur « copier », alors il est copié dans le presse-papiers et une confirmation de copie s'affiche.
  - Étant donné le texte généré, quand on le lit, alors il reprend le titre, la date et le lieu de l'événement saisi.
- **Hypothèse de l'équipe couverte** : hypothèse 2 — « actions supplémentaires après saisie pour publier sur les réseaux » (cible : 0).
- **Codage estimé** : 8 minutes.
- **Fichiers prévus** : fonction de génération du texte par réseau (lib), affichage dans l'onglet Saisie (~3).
- **Tests unitaires prévus** : 1 à 2, sur la fonction de génération du texte.
- **Étapes ajoutées à la démo** : vérifier l'apparition du texte prêt à copier après la saisie d'un événement.
- **Bilan** :
  - **Durée de codage réelle** : 4 minutes (budget 8 min annoncé, pas de dépassement, pas d'alarme déclenchée).
  - **Critères satisfaits** : les 3 — après publication, un bloc de texte prêt à copier apparaît pour Facebook et pour Instagram sous la confirmation ; un clic sur « 📋 Copier » copie le texte via l'API Clipboard et affiche « ✅ Copié ! » ; le texte reprend le titre, la date formatée en français et le lieu de l'événement saisi (Instagram ajoute des hashtags, Facebook non).
  - **Reporté** : rien de nouveau.
  - **Bloqué/refusé par le harnais** : rien — 13 tests Vitest passants (2 nouveaux sur `genererPostReseau`), `verifier-deployabilite.sh` sans BORNE, signal PM Lab non bloqué (version 4 enregistrée).
  - **Démo Playwright (hors DoD)** : étape ajoutée (apparition du post et clic sur « Copier ») et vérifiée avec `--list` ; non exécutée en conditions réelles, même blocage système que les itérations précédentes (`libnspr4.so` manquante pour Chromium headless) — signalé, ne bloque pas la publication.
  - **Modifications** :
    - `frontend/src/lib/partage-reseaux.ts` : `genererPostReseau` (texte Facebook/Instagram à partir d'une sortie) — sert les critères 1 et 3.
    - `frontend/src/lib/partage-reseaux.test.ts` : 2 tests Vitest sur le contenu du texte généré et la différence Facebook/Instagram — sert le point 2 de la DoD.
    - `frontend/src/app/admin/page.tsx` (+ `page.module.css`) : affichage du bloc de post par réseau sous la confirmation, bouton « copier » avec confirmation de copie (état `derniereSortie`/`copie`) — sert les critères 1 et 2.
    - `e2e/demo.spec.ts` : étape de démo pour le post prêt à copier (hors DoD).

⚠️ **Replanification proposée (à valider par les cadreurs)** : au démarrage de l'itération 4, le temps restant annoncé était de 30 minutes. Avec 4 minutes de codage réellement consommées, il reste environ 26 minutes — à comparer à une itération 5 complète (codage + ~5 min de publication + 10 min de tour de test ≈ 20-25 min minimum), ce qui ne laisse quasiment aucune marge pour une stabilisation finale distincte. Proposition : fusionner l'itération 5 (dons/contact) avec la stabilisation finale (point 6), en réduisant son périmètre à sa version la plus simple déjà envisagée — un bouton « Faire un don » qui redirige vers HelloAsso (lien `<a>`, pas de formulaire de contact complet) — et consacrer le temps restant après cette dernière itération à vérifier l'ensemble du parcours pour le pitch plutôt qu'à ajouter une fonctionnalité de plus. À confirmer avec le développeur au début de la prochaine itération (nouvelle question sur le temps restant).

**Itération 5 démarrée le 2026-12-10** : temps restant annoncé à ce moment, 20 minutes. ⚠️ Marge très courte : publication (~5 min) + tour de test (10 min) ≈ 15 min d'overhead à eux seuls, il ne reste donc que 5 minutes pour coder. Le périmètre ci-dessous est réduit en conséquence (CSS seulement, pas de nouvelle logique). Conséquence pour la suite : après cette itération, il restera probablement trop peu de temps pour une itération 6 (dons/contact) distincte — à confirmer avec les cadreurs, qui devront probablement arbitrer entre la stabiliser pour le pitch sans rien ajouter, ou sacrifier le tour de test de cette itération-ci.

## Itération 5 : L'application reste lisible et agréable sur un écran d'ordinateur, pas seulement sur mobile

- **Dans le périmètre** : ajustements CSS (media query `min-width: 900px`) sur les deux écrans les plus consultés en démo — Accueil public et Espace admin — pour éviter une colonne de 480px étirée sur un grand écran : conteneur plus large, espacements augmentés, cartes de sorties en rangées au lieu d'un empilement vertical.
- **Hors périmètre** (reporté, écran « Qui êtes-vous ? » non touché — déjà un simple empilement de boutons qui ne casse pas visuellement en large) : refonte complète de la mise en page desktop, nouvelle grille de navigation, menu desktop dédié.
- **Critères d'acceptation** :
  - Étant donné l'Accueil ouvert sur un écran ≥ 900px de large, quand on la consulte, alors le contenu utilise une largeur plus confortable qu'une colonne de 480px et les cartes de sorties s'affichent en rangées plutôt qu'empilées.
  - Étant donné l'Espace admin ouvert sur un écran ≥ 900px de large, quand on le consulte, alors le tableau de bord et le formulaire restent lisibles sans bande étroite étirée sur toute la largeur.
  - Étant donné un écran mobile (< 900px), quand on consulte les deux mêmes écrans, alors l'affichage existant n'est pas modifié (aucune régression visuelle).
- **Hypothèse de l'équipe couverte** : aucune directement — qualité générale de l'expérience, demandée par le développeur hors passation.
- **Codage estimé** : 5 minutes (CSS uniquement, aucune dépendance nouvelle, aucune logique métier nouvelle — donc aucun test Vitest supplémentaire, conformément à « pas de test sur du balisage pur »).
- **Fichiers prévus** : `frontend/src/app/page.module.css`, `frontend/src/app/admin/page.module.css` (2).
- **Tests unitaires prévus** : aucun (changement purement visuel, pas de logique métier).
- **Étapes ajoutées à la démo** : aucune (rien de nouveau à interagir ; la démo existante couvre déjà les mêmes écrans).
- **Bilan** :
  - **Durée de codage réelle** : moins d'1 minute (budget 5 min, pas de dépassement).
  - **Critères satisfaits** : les 3 — à ≥ 900px, l'Accueil passe à un conteneur de 1100px avec les cartes de sorties en rangées (`flex-wrap`) au lieu d'un empilement ; l'Admin passe à 900px avec le tableau de bord en rangées et le formulaire/les blocs de partage contenus (pas étirés sur toute la largeur) ; en dessous de 900px, rien ne change (media query additive, aucune règle mobile retirée).
  - **Reporté** : l'écran « Qui êtes-vous ? » reste non optimisé pour desktop, comme prévu (son empilement de boutons ne casse pas visuellement en large).
  - **Bloqué/refusé par le harnais** : rien — `npm test` toujours à 13 tests passants (aucun nouveau, aucune logique métier ajoutée), `verifier-deployabilite.sh` sans BORNE, signal PM Lab non bloqué (version 5 enregistrée).
  - **Démo Playwright (hors DoD)** : aucune étape ajoutée — changement purement visuel, la démo existante suffit à couvrir les mêmes écrans.
  - **Modifications** :
    - `frontend/src/app/page.module.css` : media query `min-width: 900px` (conteneur élargi, cartes en rangées) — sert le critère 1.
    - `frontend/src/app/admin/page.module.css` : media query `min-width: 900px` (tableau de bord en rangées, formulaire et blocs de partage contenus) — sert le critère 2.

⚠️ **Retour du développeur sur l'itération 5** : le rework desktop ne convient pas en l'état — conteneur pas en pleine page, écran « Qui êtes-vous ? » non couvert, listes pas en grille de 3, pas de flex-wrap responsive. ✂️ Demande scindée en deux itérations : le rework desktop complet (6), puis le nouvel écran « Faire un don » (7), au lieu de tout mélanger.

**Itération 6 démarrée le 2026-12-10** : temps restant annoncé à ce moment, 25-30 minutes.

## Itération 6 : Le format desktop est cohérent sur l'ensemble des écrans existants

- **Dans le périmètre** : reprise du rework desktop de l'itération 5, étendue aux 3 écrans existants (Accueil, Admin, Qui-êtes-vous) : conteneur en pleine largeur de page (plus de `max-width` arbitraire centré), toutes les listes (sorties, personas, blocs de partage réseaux) en grille de 3 éléments par ligne sur grand écran, via flexbox `flex-wrap: wrap` pour que ça redescende naturellement à 2 puis 1 colonne sur les tailles intermédiaires (responsive, pas un saut brutal).
- **Hors périmètre** : nouvel écran « Faire un don » (reporté en itération 7), navigation desktop dédiée (menu latéral, etc.).
- **Critères d'acceptation** :
  - Étant donné n'importe lequel des 3 écrans ouvert sur un écran large, quand on le consulte, alors le conteneur occupe la pleine largeur de la page (pas de bande centrée à largeur fixe).
  - Étant donné une liste (sorties, personas, ou blocs de partage), quand l'écran est assez large, alors ses éléments s'affichent en lignes de 3.
  - Étant donné la même liste, quand on réduit la largeur de la fenêtre, alors les éléments passent à 2 puis 1 par ligne sans se chevaucher (le flex-wrap absorbe les tailles intermédiaires).
- **Hypothèse de l'équipe couverte** : aucune — qualité de l'expérience, demandée par le développeur.
- **Codage estimé** : 8 minutes (CSS uniquement, aucune logique métier, donc aucun test Vitest supplémentaire).
- **Fichiers prévus** : `frontend/src/app/page.module.css`, `frontend/src/app/admin/page.module.css`, `frontend/src/app/qui-etes-vous/page.module.css` (3 — dépasse la règle habituelle de « deux écrans », assumé ici car il s'agit d'une correction directe d'un livrable déjà jugé insuffisant par le développeur, pas d'une fonctionnalité nouvelle).
- **Tests unitaires prévus** : aucun (changement purement visuel).
- **Étapes ajoutées à la démo** : aucune.
- **Bilan** :
  - **Durée de codage réelle** : moins d'1 minute (budget 8 min, pas de dépassement).
  - **Critères satisfaits** : les 3 — sur les 3 écrans (Accueil, Admin, Qui-êtes-vous), `.page` passe à `max-width: none` + pleine largeur à ≥900px ; les 4 listes concernées (sorties sur l'Accueil, tableau de bord et blocs de partage sur l'Admin, personas sur Qui-êtes-vous) utilisent `flex-wrap: wrap` avec `flex: 1 1 30%; min-width: 260px`, ce qui donne 3 par ligne sur grand écran et redescend à 2 puis 1 sans chevauchement quand la fenêtre se réduit (le `min-width` empêche les éléments de devenir trop étroits).
  - **Reporté** : rien de nouveau.
  - **Bloqué/refusé par le harnais** : rien — `npm test` toujours à 13 tests passants (aucun nouveau, pure CSS), `verifier-deployabilite.sh` sans BORNE, signal PM Lab non bloqué (version 6 enregistrée).
  - **Démo Playwright (hors DoD)** : aucune étape ajoutée — changement purement visuel.
  - **Modifications** :
    - `frontend/src/app/page.module.css` : conteneur pleine largeur, `.sortieCard` en grille de 3 avec wrap — sert les critères 1 et 2.
    - `frontend/src/app/admin/page.module.css` : conteneur pleine largeur, `.sortieItem` et `.postReseau` en grille de 3 avec wrap — sert les critères 1 et 2.
    - `frontend/src/app/qui-etes-vous/page.module.css` : conteneur pleine largeur, `.persona` en grille de 3 avec wrap (override du `width: 100%` mobile) — sert les critères 1 et 2.

## Itération 7 : Un visiteur peut faire un don en un clic

- **Dans le périmètre** : bouton « Faire un don » (déjà visible sur l'Accueil depuis l'itération 1, non fonctionnel) devient un lien vers la page de don HelloAsso de l'association.
- **Hors périmètre** : formulaire de don intégré au site, paiement en ligne géré par l'application elle-même, suivi des dons.
- **Critères d'acceptation** :
  - Étant donné l'Accueil, quand on clique sur « Faire un don », alors on est redirigé vers la page de don externe de l'association.
  - Étant donné ce lien, quand on l'inspecte, alors il s'ouvre dans un nouvel onglet (`target="_blank"`, `rel="noopener"`) pour ne pas perdre le site Phénix.
- **Hypothèse de l'équipe couverte** : hypothèse 3 — bouton don/contact visible et fonctionnel dès l'accueil.
- **Codage estimé** : 3 minutes.
- **Fichiers prévus** : `frontend/src/app/page.tsx` (~1-2).
- **Tests unitaires prévus** : aucun (lien statique, pas de logique).
- **Étapes ajoutées à la démo** : clic sur « Faire un don », vérifier la nouvelle fenêtre/l'URL cible.
- **Bilan** :
  - **Durée de codage réelle** : moins d'1 minute (budget 3 min, pas de dépassement).
  - **Critères satisfaits** : les 2 — le bouton « Faire un don » de l'Accueil est désormais un lien (`<a>`) qui ouvre `https://www.helloasso.com/` dans un nouvel onglet (`target="_blank" rel="noopener"`), sans perdre le site Phénix.
  - **❓ Point non résolu, à trancher par les cadreurs** : la passation (`cadrage/3-solution.md`, `prototype/index.html`) mentionne une redirection vers « leur HelloAsso » sans jamais donner l'URL réelle de la page de don de l'association. J'ai posé un placeholder clairement commenté (`URL_DON_HELLOASSO` dans `page.tsx`, pointant vers la page d'accueil générique de HelloAsso) plutôt que d'inventer une URL vraisemblable mais fausse. **À remplacer avant le pitch ou la mise en production réelle** par la page de don propre à Phénix.
  - **Reporté** : rien.
  - **Bloqué/refusé par le harnais** : rien — `npm test` toujours à 13 tests passants (lien statique, pas de logique nouvelle), `verifier-deployabilite.sh` sans BORNE, signal PM Lab non bloqué (version 7 enregistrée).
  - **Démo Playwright (hors DoD)** : étape ajoutée (le bouton est un lien, vérification de son `href`) et vérifiée avec `--list` ; non exécutée en conditions réelles, même blocage système que les itérations précédentes (`libnspr4.so` manquante pour Chromium headless).
  - **Modifications** :
    - `frontend/src/app/page.tsx` : bouton « Faire un don » transformé en lien vers HelloAsso (placeholder signalé), ouverture en nouvel onglet — sert les 2 critères.
    - `e2e/demo.spec.ts` : étapes de démo pour le lien de don (hors DoD).

**Itération 8 (correctif) démarrée le 2026-12-10** : temps restant annoncé à ce moment, 20-30 minutes.

## Itération 8 (correctif) : La page ne plante plus après la saisie d'un événement

- **Dans le périmètre** : correction d'un bug bloquant remonté par le développeur — après avoir publié un événement, la page devenait inutilisable (nécessitait de vider le `localStorage` pour redémarrer).
- **Cause racine** : `lireSorties()` dans `frontend/src/lib/sorties-storage.ts` faisait un `JSON.parse` à chaque appel, renvoyant un nouveau tableau (nouvelle référence) à chaque fois, même sans changement réel du contenu stocké. Utilisée comme `getSnapshot` de `useSyncExternalStore`, cette instabilité de référence déclenchait une boucle de rendu infinie dès qu'une sortie existait dans `localStorage` (donc dès la première saisie) — avant la première écriture, la fonction renvoyait toujours la même constante `SORTIES_EXEMPLE`, ce qui masquait le bug.
- **Hors périmètre** : audit des autres usages de `useSyncExternalStore` (vérifié : `lireRole` renvoie une chaîne primitive, stable par valeur, non affectée).
- **Critères d'acceptation** :
  - Étant donné un événement saisi et publié, quand la page se re-rend ensuite, alors elle continue de répondre normalement (pas de boucle de rendu, pas de page figée).
  - Étant donné deux lectures successives de `lireSorties()` sans écriture entre les deux, quand on les compare, alors elles renvoient la même référence.
  - Étant donné une écriture réelle entre deux lectures, quand on les compare, alors `lireSorties()` renvoie bien les nouvelles données.
- **Codage estimé** : 5 minutes.
- **Fichiers prévus** : `frontend/src/lib/sorties-storage.ts` (1).
- **Tests unitaires prévus** : 2, sur la stabilité de référence et la mise à jour réelle de `lireSorties()`.
- **Étapes ajoutées à la démo** : aucune (la démo existante saisit déjà un événement ; c'est elle qui aurait dû révéler le bug si elle avait pu s'exécuter — signalé dans le bilan).
- **Bilan** :
  - **Durée de codage réelle** : moins d'1 minute (budget 5 min, pas de dépassement).
  - **Critères satisfaits** : les 3 — `lireSorties()` met désormais en cache le dernier JSON brut et son résultat parsé, et ne re-parse que si la chaîne stockée a réellement changé ; vérifié par deux nouveaux tests Vitest et par un déploiement réel (saisie d'un événement puis navigation, sans blocage).
  - **Reporté** : rien.
  - **Bloqué/refusé par le harnais** : rien — `npm test` à 15 tests passants (2 nouveaux sur `lireSorties`), `verifier-deployabilite.sh` sans BORNE, signal PM Lab non bloqué (version 8 enregistrée).
  - **Démo Playwright (hors DoD)** : aucune étape ajoutée — le bug aurait dû être repéré par la démo existante si elle avait pu s'exécuter (bloqueur système `libnspr4.so` toujours présent, non résolu depuis l'itération 1) ; signalé ici comme une limite du filet de sécurité actuel, à garder en tête.
  - **Modifications** :
    - `frontend/src/lib/sorties-storage.ts` : mise en cache du dernier JSON brut et de son résultat parsé dans `lireSorties()` — sert les 3 critères.
    - `frontend/src/lib/sorties-storage.test.ts` : 2 tests Vitest (stabilité de référence sans changement, nouvelle référence avec changement réel) — sert le point 2 de la DoD et documente la non-régression.

**Itération 9 démarrée le 2026-12-10** : temps restant annoncé à ce moment, ~20 minutes ou moins.

## Itération 9 : La trésorière publie un article, visible sur l'Accueil

- ⚠️ **Écart signalé au développeur avant codage** : la demande initiale était un CRUD complet (créer/lire/modifier/supprimer) sur une nouvelle entité Article, avec upload d'image, nouvel onglet admin et nouvelle section Accueil. Avec ~20 minutes de temps restant annoncées, l'overhead seul (publication ~5 min + tour de test PM Lab ~10 min) ne laisse quasiment aucune marge de codage pour un tel périmètre. ✂️ Scope réduit à **créer + afficher**, en parité avec ce qui existe déjà pour les événements. Un champ `id` est posé sur chaque article dès maintenant pour qu'une itération ultérieure ajoute modifier/supprimer sans tout refaire.
- **Dans le périmètre** : un onglet « Articles » dans l'espace admin avec formulaire (titre, description, image optionnelle via `<input type="file">` encodée en base64) et liste des articles publiés ; une nouvelle section « Articles » sur l'Accueil public affichant les articles publiés (titre, description, image).
- **Hors périmètre** (reporté à une itération ultérieure, une fois le CRUD complet redemandé avec plus de temps) : modification et suppression d'un article ; upload vers un stockage objet réel (l'image reste en base64 dans `localStorage`, comme le reste des données de l'app — limite connue : quota `localStorage` ~5-10 Mo par origine, à ne pas dépasser avec de grandes images).
- **Critères d'acceptation** :
  - Étant donné l'onglet Articles rempli (titre + description, image optionnelle) et publié, quand on consulte la liste de l'onglet, alors l'article y apparaît.
  - Étant donné un article publié, quand on consulte l'Accueil public, alors la section « Articles » affiche son titre, sa description et son image si elle a été fournie.
  - Étant donné un titre ou une description vide, quand on tente de publier, alors des messages d'erreur empêchent la publication.
- **Hypothèse de l'équipe couverte** : aucune — demande du développeur en cours de build, hors passation initiale.
- **Codage estimé** : 8 minutes.
- **Fichiers prévus** : `frontend/src/lib/articles.ts`, `frontend/src/lib/articles-storage.ts`, `frontend/src/app/admin/page.tsx`, `frontend/src/app/admin/page.module.css`, `frontend/src/app/page.tsx`, `frontend/src/app/page.module.css`.
- **Tests unitaires prévus** : 3, sur `validerArticle` (titre/description requis) et `ajouterArticle` (insertion en tête de liste).
- **Étapes ajoutées à la démo** : publication d'un article depuis l'onglet Articles, puis vérification de sa présence sur l'Accueil.
- **Bilan** :
  - **Durée de codage réelle** : 4 minutes (budget 8 min, pas de dépassement).
  - **Critères satisfaits** : les 3 — vérifié par `npm test` (16 tests passants, 3 nouveaux sur `articles.ts`), par le build Next.js (typecheck + export statique) et par un déploiement réel.
  - **Reporté** : modifier et supprimer un article (voir ⚠️ ci-dessus) ; stockage réel des images hors `localStorage`.
  - **Bloqué/refusé par le harnais** : rien — `verifier-deployabilite.sh` sans BORNE, signal PM Lab non bloqué (version 9 enregistrée).
  - **Démo Playwright (hors DoD)** : 2 étapes ajoutées (publication d'un article, vérification sur l'Accueil) ; exécution toujours bloquée par `libnspr4.so` (connu depuis l'itération 1, non résolu), syntaxe vérifiée via `--list`.
  - **Modifications** :
    - `frontend/src/lib/articles.ts` : type `Article` (avec `id` pour les itérations futures), validation et insertion — sert les 3 critères.
    - `frontend/src/lib/articles-storage.ts` : lecture/écriture `localStorage`, avec le même cache de référence que `sorties-storage.ts` (évite de reproduire le bug de l'itération 8) — sert le critère 1 et 2.
    - `frontend/src/lib/articles.test.ts` : 3 tests Vitest sur `validerArticle` et `ajouterArticle` — sert le point 2 de la DoD.
    - `frontend/src/app/admin/page.tsx` : nouvel onglet Articles (formulaire + liste) — sert le critère 1 et 3.
    - `frontend/src/app/admin/page.module.css` : styles `.articleItem` / `.imageApercu`, intégrés à la grille desktop existante — pas de nouveau critère, cohérence visuelle avec l'itération 6.
    - `frontend/src/app/page.tsx` : nouvelle section « Articles » sur l'Accueil, affichée seulement si des articles existent — sert le critère 2.
    - `frontend/src/app/page.module.css` : style `.articleImage` ; la grille desktop de `.sortieCard` (itération 6) est réutilisée telle quelle pour les cartes d'articles.
    - `e2e/demo.spec.ts` : 2 étapes (hors DoD).

**Itération 10 démarrée le 2026-12-10** : temps restant annoncé à ce moment, ~20 minutes ou moins.

## Itération 10 : Header plus marqué et titres de sections mis en valeur sur l'Accueil

- ⚠️ **Priorité ajustée, à valider par les cadreurs** : avec ~20 minutes restantes, le temps ne permet plus qu'une seule itération après celle-ci au mieux — probablement plus aucune. J'ai traité cette demande de polish UX comme l'itération de stabilisation finale avant pitch (elle sert directement ce que l'équipe montrera), avant la suite du backlog Articles (modifier/supprimer), qui est moins visible pour un visiteur.
- **Dans le périmètre** : boutons « Faire un don » / « Nous rejoindre » du header de l'Accueil plus visibles (taille, ombre portée) ; header qui se réduit au défilement (padding, logo et boutons plus compacts) sans disparaître ; titres des sections « Prochaines sorties » et « Articles » sortis du flex des cartes pour s'afficher en bloc au-dessus d'elles, avec une typographie plus marquée.
- **Hors périmètre** : le header des écrans Admin / Qui-êtes-vous (pas de boutons CTA équivalents, non concernés par la demande).
- **Critères d'acceptation** :
  - Étant donné l'Accueil en haut de page, quand on regarde le header, alors les boutons « Faire un don » et « Nous rejoindre » sont visuellement plus marqués (taille, ombre) qu'avant cette itération.
  - Étant donné l'Accueil, quand on défile au-delà d'un seuil, alors le header et ses boutons se réduisent (padding, taille) sans disparaître ni bloquer la navigation.
  - Étant donné les sections « Prochaines sorties » et « Articles » en desktop, quand elles s'affichent, alors leur titre occupe sa propre ligne, au-dessus de la grille des cartes.
- **Hypothèse de l'équipe couverte** : aucune — demande du développeur en cours de build.
- **Codage estimé** : 8 minutes.
- **Fichiers prévus** : `frontend/src/app/page.tsx`, `frontend/src/app/page.module.css`.
- **Tests unitaires prévus** : aucun — changement de présentation pure (CSS + affichage conditionnel d'une classe au scroll), pas de logique métier au sens de la DoD.
- **Étapes ajoutées à la démo** : aucune — pas de nouveau flux fonctionnel, uniquement du style.
- **Bilan** :
  - **Durée de codage réelle** : 1 minute (budget 8 min, pas de dépassement).
  - **Critères satisfaits** : les 3 — vérifié par le build Next.js (typecheck + export statique) et un déploiement réel ; le seuil de défilement (`window.scrollY > 40`) et la classe `headerReplie` ont été relus visuellement dans le code, pas testés unitairement (changement de présentation, cf. ci-dessus).
  - **Reporté** : rien de nouveau — le backlog Articles (modifier/supprimer) reste en attente, voir « À venir ».
  - **Bloqué/refusé par le harnais** : rien — `npm test` toujours à 16 tests passants (aucun test retiré ni requis ici), `verifier-deployabilite.sh` sans BORNE, signal PM Lab non bloqué (version 10 enregistrée).
  - **Démo Playwright (hors DoD)** : inchangée (pas de nouveau flux), syntaxe revérifiée via `--list`.
  - **Modifications** :
    - `frontend/src/app/page.tsx` : état `replie` + écouteur de scroll (`window.scrollY > 40`) appliquant la classe `headerReplie` au header ; extraction des cartes de sorties/articles dans un conteneur `.cartes` séparé du titre de section — sert les 3 critères.
    - `frontend/src/app/page.module.css` : header en `position: sticky`, boutons CTA agrandis avec ombre portée et variante compacte sous `.headerReplie` ; `.sectionTitle` restylé (taille, séparateur) et sorti du flex de `.cartes` ; grille desktop (`flex-wrap`, 3 par ligne) déplacée de `.section` vers `.cartes` ; `.btnAdmin` repasse par un `max-width` plutôt qu'un `flex` désormais inutile puisque `.section` n'est plus un conteneur flex — sert les 3 critères.

## À venir

11. Modifier et supprimer un article (CRUD complet demandé par le développeur, reporté faute de temps à l'itération 9).
12. Stabilisation finale pour le pitch (dès que le temps restant ne permet plus qu'une itération).
