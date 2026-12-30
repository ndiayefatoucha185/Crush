# CRUSH — écrans React Native inspirés de l’export Figma

L’application Expo remplace le parcours image-only par des écrans React Native natifs : onboarding, inscription/connexion (formulaires locaux), accueil, sélection des formules, comparaison, création de déclaration et aperçu du brouillon. Les couleurs et le style Velours Noir (bordeaux, or champagne, fond sombre) reprennent la direction visuelle de l’export.

## Lancer
1. Installer Node.js LTS et Expo Go sur Android.
2. Cloner ou extraire le dépôt.
3. Exécuter `npm install`.
4. Exécuter `npx expo start --clear`, puis scanner le QR code.

## Parcours implémentés
- Splash et onboarding de présentation / fonctionnement / confidentialité.
- Formulaires inscription et connexion avec validation basique en local.
- Dashboard, navigation par onglets et profil.
- Formules Standard / Premium, comparaison et choix de durée.
- Création de déclaration : destinataire, numéro, format modèle et message, puis écran brouillon.\n- Écrans Premium dédiés My Invitation, My Surprise et CRUSH Coach avec champs et actions locales.

## Limites d’intégration à traiter
Les formulaires d’authentification et actions de déclaration sont actuellement locaux/simulés. Aucun serveur ni base de données, OTP SMS, paiement, WhatsApp/SMS de livraison, stockage persistant ou réception des réponses n’est connecté. Les durées et prix affichés restent des hypothèses de configuration. Les écrans doivent encore être affinés en comparant individuellement aux exports et les modules Premium (My Invitation, My Surprise, CRUSH Coach), notifications, gestion complète d’abonnement et localisation sont à approfondir.

Le travail est réalisé sur la branche `fix/figma-faithful-functional-app`; `main` reste inchangée.
