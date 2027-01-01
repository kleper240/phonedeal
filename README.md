# PhoneDeal

PhoneDeal calcule le prix à donner à un client quand on achète un téléphone en Chine, par exemple sur Xianyu, pour le revendre en dollars ou en euros.

**Ouvrir l'application : https://kleper240.github.io/phonedeal/**

## À quoi ça sert

- **Calculer un prix client** à partir du prix en yuans, du transport et de ta marge.
- **Partir du budget du client** pour savoir jusqu'à combien de yuans chercher.
- **Convertir** entre yuans, euros et dollars.
- **Suivre les commandes** : acompte reçu, solde reçu, archives.
- **Voir le bilan** : bénéfice du mois, argent à encaisser, modèles les plus demandés.

Les taux de change se mettent à jour à l'ouverture, puis toutes les 5 minutes.

## L'installer sur son téléphone

- **iPhone :** ouvrir le lien dans Safari, toucher Partager, puis « Sur l'écran d'accueil ».
- **Android :** ouvrir le lien dans Chrome, toucher le menu ⋮, puis « Ajouter à l'écran d'accueil ».

## Comment le prix est calculé

1. Prix du téléphone en yuans
2. \+ taxe d'envoi (3 % par défaut)
3. \+ sécurité de change (2 % par défaut), pour couvrir l'écart entre le taux du marché et celui de la banque
4. \+ transport
5. \+ marge

Le total est converti dans la devise du client, puis arrondi au-dessus. L'acompte est de 80 % par défaut. Tout se change dans Réglages.

Le taux est figé quand une commande est enregistrée : un prix déjà promis ne bouge plus.

## Où sont les données

Les commandes restent sur l'appareil où elles sont saisies. Elles ne sont ni envoyées en ligne, ni partagées entre appareils. Pour ne pas les perdre, utiliser « Exporter mes commandes » dans Réglages.

## Technique

Application React compilée avec Vite. Ce dépôt contient la version compilée.

Taux : Coinbase, avec en secours [ExchangeRate-API](https://www.exchangerate-api.com) et [currency-api](https://github.com/fawazahmed0/exchange-api).
