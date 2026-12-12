# Liste de courses

Appli web (fonctionne sur téléphone et ordinateur, installable sur l'écran d'accueil, **marche sans internet**) :

- **Coches** pour chaque article ; « Retirer les articles cochés » vide ce qui est pris.
- **Plusieurs façons d'ajouter** :
  - ✍️ écrire : `2 baguettes, lait marque Lactel et 6 œufs`
  - 🎤 dicter : appuyer sur le micro et parler (« du pain et du beurre marque Président chez Lidl pour Paul »)
  - 📷 **photo d'un produit** : la photo s'affiche dans la liste, et le nom et la marque sont lus sur l'emballage (touche les textes lus pour corriger)
  - 📷 photo d'une liste papier : chaque ligne lue devient un article (on corrige / décoche avant d'ajouter)
  - 📷 **code-barres** : vise le code avec la caméra (ou choisis une photo) ; le nom, la marque et la photo du produit
    sont retrouvés sur Open Food Facts (gratuit, sans compte). Un code déjà scanné est reconnu même sans internet ;
    sans réseau, l'article est ajouté « à identifier » et complété tout seul au retour de la connexion.
- **Souvent achetés** : un bandeau au-dessus de la liste propose ce que tu achètes souvent ; une touche le remet
  dans la liste avec sa marque, son magasin, la personne et sa photo. Pendant la frappe, des suggestions s'affichent.
  Les articles fréquents se gèrent dans ⚙️.
- **Marques** : dis ou écris « marque X » (« café marque Carte Noire »), ou remplis le champ Marque d'un article.
  L'appli **retient** la marque de chaque produit : la prochaine fois que tu ajoutes « café », Carte Noire est remise.
  Une marque déjà connue est aussi reconnue sans le mot « marque » (« beurre président »).
  Les marques retenues se gèrent dans ⚙️.
- **Magasin** et **qui s'en occupe** pour chaque article (menus en bas, ou « chez … » / « pour … » dans la phrase).
- **Tri** par magasin, par personne ou A → Z, et **filtres** par personne / magasin.
- Toucher un article pour le modifier (marque, quantité, magasin, personne, note, photo) ou le supprimer ; toucher la vignette pour voir la photo en grand.
- ⬆️ Partager la liste (SMS, WhatsApp…) en texte.

## Hors connexion

Après une première ouverture en `https://`, tout est gardé sur le téléphone : la liste, les photos
le module de lecture des photos (dossier `vendor/tesseract`, environ 4,7 Mo) et le lecteur de codes-barres (`vendor/zxing`). Un badge « Hors connexion » s'affiche quand il n'y a pas de réseau.

Seule exception : le **micro de l'appli** utilise la reconnaissance vocale du navigateur, qui passe
souvent par internet. Sans réseau, utilise le micro du clavier du téléphone pour dicter dans la case.

La liste est enregistrée sur l'appareil (stockage du navigateur ; les photos dans IndexedDB).

## Utilisation

Publier le dossier (par ex. GitHub Pages) et l'ouvrir en `https://` : la dictée, l'installation,
la lecture des photos et le mode hors ligne en ont besoin (ouvert comme simple fichier, la lecture des photos ne marche pas).

## Licences

`vendor/tesseract` : tesseract.js et tesseract.js-core 5.1.1 (Apache-2.0), données françaises
de @tesseract.js-data/fra (4.0.0_best_int).
`vendor/zxing` : @zxing/library 0.21.3 (MIT pour l'emballage JS, moteur ZXing sous Apache-2.0, voir `vendor/zxing/LICENSE`).
