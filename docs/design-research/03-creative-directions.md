# Trois directions créatives

Maquettes : `mockups/` (desktop, mobile, projet, premier écran), moodboards et spécimens : `moodboards/`, versions manipulables : `prototypes/<direction>/index.html`.

## A. Annotated — la page annotée
- Concept : une affirmation dans la colonne, sa preuve dans la marge.
- Identité et couleur : claire. #F7F8F6 72 %, #023852 18 %, #A9C6D0 6 %, #E7EFF1 4 %.
- Typographie : Newsreader (titres, lecture longue), Instrument Sans (interface, notes). Nom 118 px / 60 px mobile.
- Desktop : grille 220 / fluide / 300 px. Mobile : une colonne, notes sous le texte.
- Navigation : barre simple en haut, filet pétrole.
- Hero : nom en grand, portrait à droite, phrase d'intention décalée.
- Expérience : récit court, quatre annotations reliées aux mots soulignés.
- Projets : lignes éditoriales avec contexte et rôle.
- Contact : bloc pétrole pleine largeur.
- Interaction : survol ou focus d'un terme qui met sa note en évidence (au tactile, les notes restent visibles). Animation : transition de 200 ms, rien d'autre.
- Graphisme : filets, annotations, un schéma au trait. Portrait à fournir.
- Accessibilité : contrastes élevés ; prévoir `aria-describedby` entre terme et note.
- Complexité : faible.
- Forces : lisible, crédible, facile à maintenir. Limites : la moins surprenante ; exige de vrais textes et un bon portrait.
- Références : Chip Huyen, Craig Mod, Works in Progress.

## B. Petrol index — l'index immersif
- Concept : toute la personne sur une table des matières qui se déplie sur place.
- Identité et couleur : à dominante sombre. #023852 78 %, #E7EFF1 12 %, #A9C6D0 7 %, #42758A 3 % (filets seulement : 2,45:1 sur #023852, insuffisant pour du texte).
- Typographie : Bricolage Grotesque et Figtree. Nom 148 px / 19 % de la largeur en mobile.
- Desktop : grille 12 colonnes. Mobile : titre de ligne, puis résumé, puis contenu.
- Navigation : quatre liens ; l'index est la navigation principale.
- Hero : nom monumental, présentation en 6 colonnes, faits en 4.
- Expérience : première ligne, ouverte par défaut.
- Projets : une ligne chacun ; étude de cas sur une page à part.
- Contact : bloc clair #E7EFF1, rupture nette.
- Interaction : `details/summary` natif. Animation : titre décalé de 14 px au survol, « + » qui pivote.
- Graphisme : la typographie et les filets ; un schéma de dashboard dans l'étude de cas.
- Accessibilité : clavier natif ; prévoir l'ouverture automatique quand on arrive par une ancre.
- Complexité : faible à moyenne.
- Forces : identité la plus reconnaissable, proche d'une bannière LinkedIn pétrole. Limites : contenu replié ; longue lecture sur fond sombre.
- Références : sommaire de Snøhetta ; contre-modèle Chiang v4 (ni menthe, ni chasse fixe, ni numéros).

## C. Parallel tracks — le parcours en parallèle
- Concept : études, travail et prochaine étape sur le même axe du temps.
- Identité et couleur : alternée. #FFFFFF 50 %, #012638 28 %, #E7EFF1 12 %, #023852 8 %, #A9C6D0 2 %.
- Typographie : Schibsted Grotesk et Source Serif 4. Titre 64 px / 38 px mobile.
- Desktop : frise 2025–2028 dans le hero. Mobile : la frise devient une liste verticale.
- Navigation : barre en haut.
- Hero : une phrase et la frise.
- Expérience : deux colonnes, quatre responsabilités.
- Projets : deux colonnes à filet épais, sans cartes.
- Contact : bloc #023852.
- Interaction : cliquer ou activer une barre change la description. Animation : éclaircissement au survol.
- Graphisme : la frise ; pointillés pour ce qui n'est pas acquis.
- Accessibilité : boutons avec `aria-pressed`, zone `aria-live` ; la position ne porte pas seule l'information.
- Complexité : moyenne (dates à tenir à jour, frise responsive).
- Forces : raconte le parcours d'un coup d'œil. Limites : peu d'étapes, donc frise clairsemée ; vieillit si on l'oublie ; « data engineer » est une formulation de ma part.
- Références : rôles datés de Chiang et d'Appleton.
