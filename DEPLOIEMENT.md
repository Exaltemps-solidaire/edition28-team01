# Déploiement

Site vivant pour l'association **Phénix** (sport et loisirs adaptés, Pays d'Aix) : permettre à
2-3 bénévoles non techniques de tenir le planning des sorties à jour, et de donner aux visiteurs
un moyen visible de faire un don ou de rejoindre l'association.

## Services

- `frontend/` — Next.js en export statique, servi par nginx sur le port 80 du conteneur (8080 sur
  la VM). **C'est le service exposé au public.** Sert l'Accueil Phénix avec un planning de sorties
  d'exemple, en dur pour l'instant.
- `api/` — Node sans dépendance, sur le port 8081. Ne sert pour l'instant que `/health` et
  `/sante` ; aucune route métier n'est encore branchée.

## Services externes appelés

Aucun pour l'instant. Rien ne casse si un service externe tombe : il n'y en a pas encore.

## Connu comme fragile ou inachevé

- Le planning de la page d'accueil est en dur dans le code (`frontend/src/lib/sorties.ts`), pas
  encore relié à une saisie admin — prévu à une itération suivante (voir `ITERATIONS.md`).
- Les boutons « Faire un don » et « Nous rejoindre » ne sont pas encore cliquables.
- Pas de base de données ni de stockage d'objets pour l'instant.

## Contact

Côté équipe : Équipe 01 (K3HV3B). Côté association : voir `passation/contexte/association.md`
(non commité, disponible sur la machine de build).
