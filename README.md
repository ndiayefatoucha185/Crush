# CRUSH — application mobile Expo / React Native

Cette branche transforme le prototype en écrans et parcours React Native interactifs, avec la direction visuelle Velours Noir (fond noir profond, bordeaux et or champagne). Le code est un socle front-end : les intégrations de production ne sont pas simulées comme si elles étaient déjà actives.

## Démarrer sous Windows (PowerShell)

```powershell
git clone https://github.com/ndiayefatoucha185/Crush.git
cd Crush
git fetch origin
git switch fix/figma-faithful-functional-app
npm install
npx expo start --clear
```

Installe Expo Go sur le téléphone Android, connecte le téléphone et le PC au même réseau Wi-Fi, puis scanne le QR code affiché dans le terminal. Si le réseau bloque la connexion, lance `npx expo start --tunnel`.

Si le dépôt est déjà cloné localement :
```powershell
git fetch origin
git switch fix/figma-faithful-functional-app
git pull
npm install
npx expo start --clear
```

## Parcours présents dans l’application

- Splash, onboarding de présentation, fonctionnement et confidentialité.
- Lot 1 — parcours local de création de compte, validation de numéro par code de test `246810`, connexion avec vérification des identifiants créés pendant la session, écran de récupération informatif et déconnexion. Les numéros sont normalisés et les mots de passe doivent contenir au moins 8 caractères.
- Dashboard et navigation Home / Déclarations / Notifications / Profil.
- Lot 2 — abonnements : sélection Standard/Premium et Weekly/Monthly/Yearly, calcul des tarifs, choix Wave/Orange Money/carte, récapitulatif, simulation de paiement réussi/échoué, activation locale, reçu, historique, gestion et annulation du renouvellement. Le mode paiement est entièrement simulé : aucun opérateur ni débit réel n’est connecté. Les droits Premium sont conservés jusqu’à la date d’expiration, y compris après annulation du renouvellement.
- Lot 3 — déclarations (parcours local) : saisie et validation du destinataire/numéro, choix du mode anonyme ou prénom révélé, modèles message/animation/vidéo, aperçu avant partage, création de plusieurs brouillons, modification et suppression, ouverture d’un message prérempli dans WhatsApp ou SMS.
- Lot 5 — outils Premium en mode local : création et historique d’invitations (date, lieu, message), préparation et historique de surprises (idée, budget indicatif, mot doux), partage des préparations sur WhatsApp, et CRUSH Coach avec quatre tons de rédaction et proposition réutilisable dans une déclaration.
- Lot 4 — espace destinataire de démonstration : aperçu d’une déclaration, choix entre intérêt, devinette, révélation, réponse, discussion ou ignorance ; réponses consultables dans l’onglet Notifications. L’accès se teste depuis un brouillon via « Tester l’expérience destinataire ».
- Interface FR / EN pour les libellés principaux.
- Lot 6 — profil et paramètres : modification locale du prénom et du numéro, bascule FR/EN depuis le profil, préférences locales de notifications (réactions, informations du compte, offres), réglage de l’anonymat par défaut des nouvelles déclarations et écran À propos. Le centre de notifications respecte le réglage d’affichage des réactions.
- Correctif Lot 6 — traduction anglaise étendue aux textes des écrans, formulaires, messages, déclarations, abonnements, paiements, fonctionnalités Premium, paramètres et notifications. Les textes dynamiques des composants texte passent également par la table de traduction.

## État et limites honnêtes

Le front-end est interactif mais n’est pas encore une application de production complète. Le Lot 1 est actuellement un parcours de test local : le code `246810` est affiché à l’écran, les comptes ne sont conservés qu’en mémoire pendant que l’application reste ouverte et seront perdus au rechargement ; les mots de passe ne sont donc pas encore stockés de façon sécurisée. Les comptes/connexions et les abonnements/paiements sont simulés localement ; l’historique et les reçus ne sont pas des justificatifs de paiement réel et les données sont perdues au rechargement ; il n’y a pas encore de backend, base de données, OTP SMS, authentification sécurisée, stockage persistant, intégration de paiement, envoi réel WhatsApp/SMS, gestion réelle des réponses du destinataire, catalogue/commande/livraison de cadeaux, ni service IA distant pour le Coach. Les paramètres du Lot 6 (profil, langue, préférences et anonymat par défaut) restent en mémoire locale et sont réinitialisés au rechargement ; les préférences ne déclenchent pas encore de notifications push. Le CRUSH Coach du Lot 5 utilise des modèles locaux et ne remplace pas une IA conversationnelle ; My Surprise ne gère pas encore de catalogue, paiement de cadeau, fournisseur ni livraison réelle ; les invitations et surprises sont conservées en mémoire locale et leur partage WhatsApp reste manuel. L’espace destinataire du Lot 4 est encore une simulation locale : les réponses ne sont pas partagées entre deux téléphones et aucun lien public individuel n’est généré. Le backend et l’hébergement web seront nécessaires pour rendre ces échanges réels. Ces fonctionnalités nécessitent des fournisseurs et une configuration sécurisée.

Les écrans doivent aussi être validés visuellement un par un face aux exports Figma sur un appareil réel. Les tarifs affichés sont des paramètres de travail et peuvent être modifiés avant lancement.

Le développement actuel est sur la branche `fix/figma-faithful-functional-app`. La branche `main` n’est pas modifiée.