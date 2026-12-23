# Recherche sur les interactions

## Limite
Je n'ai manipulé aucun site externe : ni survols, ni transitions, ni curseurs, ni mobile. Les seules interactions connues sont celles que le texte d'une page mentionne (Comeau : pads clavier, sons, mode sombre ; Snøhetta : options d'affichage).

## Principes proposés (jugement)
- Le mouvement répond à un geste.
- Tout reste lisible sans survol et au clavier.
- 150 à 250 ms ; `prefers-reduced-motion` respecté.
- Pas de curseur personnalisé, pas de défilement détourné, pas d'entrée animée par section.

## Prototypé
| Direction | Interaction | Tactile |
|---|---|---|
| A | terme ↔ note en marge | notes toujours visibles |
| B | lignes dépliables | appui natif |
| C | barres de la frise | appui, description mise à jour |

## Vérifié / non vérifié
- Vérifié : rendu Chromium à 1440 et 390 px, absence de débordement horizontal à 390 et 320 px, contrastes calculés.
- Non vérifié : clics et survols automatisés, lecteur d'écran, Safari, Firefox, appareils réels.

## Contrastes calculés
#023852/#F7F8F6 11,7 · #FFFFFF/#023852 12,4 · #A9C6D0/#023852 6,9 · #53636A/#F7F8F6 5,9 · #A9C6D0/#012638 8,7 · #42758A/#023852 2,45 (décor seulement).
