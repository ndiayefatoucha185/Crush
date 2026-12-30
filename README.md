# CRUSH — reconstruction visuelle basée sur le PDF Figma

Ce projet Expo affiche les écrans exportés de la maquette PDF CRUSH, en conservant leur composition visuelle sans les réinterpréter.

## Lancer
1. Installer Node.js LTS et Expo Go sur Android.
2. Extraire le ZIP dans un dossier.
3. Dans ce dossier, exécuter `npm install`.
4. Exécuter `npx expo start --clear` et scanner le QR code.

## Navigation de preview
- Toucher la zone droite pour avancer d'un écran.
- Toucher la zone gauche pour revenir.
- Le bouton Retour Android revient à l'écran précédent.

## Important
Cette version est une **prévisualisation visuelle navigable** du document exporté (145 pages). Les pages sont des images raster, donc les champs, paiements, comptes, messages, données backend et interactions métier ne sont pas encore implémentés comme composants natifs. La reconstruction fonctionnelle native et l'intégration backend sont un chantier distinct.
