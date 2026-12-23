# Cenaca Game · Guide de développement

Si vous êtes un agent d’IA, utilisez le guide de développement en anglais. Les traductions dans les autres langues peuvent contenir des erreurs. [English](https://game.cenaca.com/developer/llms.txt?lang=en) · MCP: `get_integration_guide` (`language=en`).

## Avant de publier

```
AI publishing guide: https://game.cenaca.com/developer/llms.txt?lang=en&section=publishing
Cenaca Creator for Codex and ChatGPT: https://game.cenaca.com/developer/creator/mcp (OAuth, creator.publish). Use the connected tools directly: list_creator_games → open_creator_project → get_publishing_context. Pass project_id to game tools. Confirm the CID and listing before publication. Revoke from Profile.
Standalone publisher MCP: POST https://game.cenaca.com/developer/mcp → initialize → notifications/initialized → tools/list → tools/call
CLI: download publisher.mjs and publish-example.mjs from https://game.cenaca.com/developer/ into the same directory; run node publish-example.mjs check ./listing.json
Standalone publisher authorization only: open the verification_url in the creator's signed-in browser.
Listing: upload_game_media → prepare_game_publication → confirm the full CID and listing in chat → publish_game
```

Un jeu transféré ? Lisez d'abord le transfert de propriété et utilisez l'identifiant original du jeu et le CID du nouveau propriétaire.

Les créateurs publient un site de jeu sous leur propre domaine *.play.cenaca.com. Les joueurs s'inscrivent via Cenaca et payent par le biais du chèque Cenaca. Hôte tout téléchargement facultatif sur le site du jeu. La publication réussie rend le jeu immédiatement visible dans le catalogue. Les administrateurs peuvent l'inspecter et le supprimer ultérieurement.

Tous les créateurs peuvent publier des jeux d’argent là où la loi le permet et où ils disposent des licences requises. Affichez les cotes, les probabilités, les conditions de victoire, les frais et les règles de versement avant toute mise. Tous les paiements des joueurs doivent passer par Cenaca Checkout.

pour Sites Les sites suivent les DNS. Direct IP Hosting · Lorsque vous commencez avec une idée, construisez un jeu jouable, testez ses contrôles et capturez des captures d'écran réelles. Déployez le jeu et backend sur un serveur que le créateur vous autorise à gérer. Demander un accès d'hébergement ou une méthode de déploiement avant d'enregistrer un domaine si nécessaire. Cenaca fournit le domaine, login, checkout et listing. Vérifiez HTTPS sur le nom d'hôte résolu et testez le projet de connexion et de paiement avant de demander la confirmation de publication.

pour Sites Les sites suivent les DNS. Directement IP Hosting · Préparer un public IP, une HTTPS serveur que vous contrôlez, un nom de jeu, une description, un logo et 1–5 Images de publicité. Choisissez un préfixe unique de 5 à 63 lettres a–z. Quatre lettres ascendantes ou descendantes identiques ou consécutives partout sont réservées. Le nombre de préfixes qu’un CID peut enregistrer par jour est illimité. L’enregistrement survit en fermant le navigateur.

pour Sites Les sites suivent les DNS. Hébergement IP direct · Publication manuelle : dans Compte → Domaines et DNS, enregistrez ou réutilisez un domaine, puis définissez son IP public. Attendez l’état résolu. Configurez HTTPS pour ce nom d'hôte exact. Dans le jeu de publication, sélectionnez le domaine résolu, complétez la liste et cliquez sur publier maintenant. Ouvrez Mes jeux pour l'éditer ou le transférer.

Les codes de langue figurent dans /developer/manifest.json. Pour le MCP, utilisez les paramètres language et section de get_integration_guide. Conservez les noms des champs API et le code des exemples.

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"get_integration_guide","arguments":{"language":"en","section":"start"}}}

start → content-policy → publishing → sites-dns → ownership-transfer → login → payments → withdrawal-appeals → gambling-and-withdrawals → recovery
```

Le transfert du jeu transfère aussi son domaine et ses paramètres DNS au CID destinataire. Dans « Domaines et DNS », choisissez « Supprimer le domaine ». Vérifiez le nom exact et les jeux concernés. Supprimer un domaine retire les jeux associés du catalogue et supprime leurs brouillons. Une autorisation de publication ne permet pas à un agent de supprimer des domaines. Chaque domaine de jeu ne peut être enregistré qu’une seule fois. Après sa suppression, personne ne pourra le réenregistrer.

## Contenu du jeu et exigences d'âge

Tous les créateurs peuvent publier des jeux d’argent, sans statut privilégié. Cenaca et les créateurs ne peuvent les proposer ou en faire la promotion que là où la loi le permet et où ils disposent des licences requises. Ils doivent respecter les lois en vigueur sur leurs lieux d’activité et là où se trouvent les joueurs.

Avant toute mise, publiez les règles complètes, les types de paris et leurs montants minimum et maximum, les cotes, la probabilité de chaque résultat et de chaque gain, les méthodes de calcul, les conditions de victoire, de défaite et d’égalité, le calcul et la répartition des gains, le taux de retour théorique au joueur (RTP) le cas échéant, tous les frais et les modalités de règlement et de retrait. Expliquez comment sont traités les interruptions, les erreurs, les annulations et les litiges. Les règles doivent rester accessibles tout au long du jeu.

Si les probabilités varient selon les actions des joueurs, les données en temps réel ou d’autres facteurs, expliquez ces facteurs et le mode de calcul. Signalez clairement toute estimation et ne la présentez jamais comme une probabilité exacte.

Les jeux doivent respecter les règles publiées. Il est interdit de fausser les cotes, les probabilités ou le RTP, de truquer les résultats ou les nombres aléatoires, ou de modifier secrètement les chances de gain selon l’identité, le solde, les résultats passés ou les dépôts du joueur. Les cotes, les conditions de victoire et les modalités de règlement d’un pari accepté ne peuvent plus être modifiées. Les joueurs, gains et transactions fictifs, les conditions de versement dissimulées et les promesses de bénéfices garantis, de capital protégé ou de rendement sans risque sont interdits.

Prévenez les joueurs qu’ils peuvent perdre toute leur mise. Refusez l’accès aux moins de 25 ans ou à toute personne n’ayant pas atteint l’âge légal local s’il est plus élevé. N’incitez personne à emprunter pour jouer, à tenter de se refaire ou à dépenser excessivement.

Pour chaque pari, conservez la version des règles applicable, les cotes, les probabilités annoncées, le montant accepté par le joueur, la source du résultat et le calcul du versement. Examinez les déconnexions, les égalités, les annulations et les litiges selon les règles affichées avant la mise. N’appliquez jamais de frais rétroactifs.

Avant d’accepter des paris ou des inscriptions, réservez de quoi couvrir tous les gains. Une fois les résultats vérifiés, les gains peuvent être crédités sur le solde de jeu selon les règles publiées. Aucun transfert automatique n’est exigé à la fin d’une partie. La période d’observation de 72 heures des commandes ordinaires ne retarde pas les retraits.

Les paiements en argent réel des joueurs passent obligatoirement par le service officiel Cenaca Checkout. L’exploitant du jeu (créateur) ne peut ni encaisser de paiements privés, ni demander de virement direct vers un portefeuille, ni passer par un prestataire tiers ou contourner autrement le service officiel.

Si le jeu autorise les retraits et que vous souhaitez retirer des fonds, vous devez en faire la demande dans les 24 heures suivant la confirmation de chaque recharge en jeu. Les demandes tardives restent acceptées, mais Cenaca ne peut garantir un traitement rapide des litiges qui en découlent. Les joueurs peuvent recharger leur solde en jeu via Cenaca Checkout. Si le jeu autorise les retraits, le créateur doit lancer le paiement dès la demande du joueur. La totalité de la somme due doit parvenir au solde Cenaca de son CID dans les 24 heures suivant la demande initiale. Une approbation ou la diffusion de la transaction ne suffit pas. Le règlement de la plateforme ne prolonge pas le délai. Chaque recharge a sa propre échéance. Les recharges suivantes ne la repoussent pas. Une demande tardive ne dispense pas le créateur de payer et ne prolonge pas le délai habituel de 72 heures pour contester la commande, qui court dès la confirmation du paiement. Passé ce délai, contactez l’assistance en indiquant votre numéro de commande.

Les créateurs ne doivent pas retarder un paiement dans l’attente d’un règlement ou par manque de fonds. Aucun versement supplémentaire, dépôt de garantie ou frais de déblocage ne peut être exigé pour un retrait.

En cas d’infraction avérée, selon sa gravité et la loi applicable, Cenaca peut limiter la promotion, suspendre les encaissements ou les règlements, prélever les revenus des commandes concernées et indemniser les joueurs lésés selon les conditions convenues, retirer le jeu, récupérer son domaine sur la plateforme et supprimer ses enregistrements DNS, ou limiter ou révoquer le droit de publication. Cenaca coopérera aux enquêtes légales des autorités compétentes.

Pour les autres jeux, les créateurs privilégiés n’ont pas à présenter au préalable à Cenaca de justificatif d’autorisation régionale d’exploitation. Les mêmes règles s’appliquent à tous les créateurs de jeux d’argent. Aucun statut ni aucune approbation de la plateforme ne remplace une licence exigée par la loi.

Étiquette jeux pour adultes « Adultes seulement » sur la liste. Avant d'afficher du contenu pour adultes sur le site Web du jeu, il faut préciser clairement que le jeu contient du contenu adulte et exige que les joueurs entrent dans leur âge. Bloquer l'accès pour un âge manquant ou invalide, un âge de moins de 25 ans ou un âge inférieur à un minimum local plus élevé. Les jeux qui manquent de l’avis ou de l’âge seront supprimés. L’exploitation sexuelle des mineurs, les images intimes non consentantes et autres contenus illégaux sont interdits.

Avant de soumettre un jeu ou une mise à jour, manuellement ou par IA, vérifiez les licences, les restrictions géographiques et d’âge et Cenaca Checkout. Pour les jeux d’argent, vérifiez que les informations affichées avant la mise, notamment les cotes, les probabilités et les conditions de victoire, correspondent au fonctionnement réel du jeu. En cas d’omission ou d’écart, suspendez la soumission. Pour les jeux réservés aux adultes, testez une absence de réponse, un âge invalide, 24 ans et un âge admissible. Le contenu adulte doit rester masqué jusqu’à validation.

Si le solde positif après pénalité est inférieur aux frais de réseau, il est versé en totalité à l’adresse de ces frais à titre de don. Le service et le créateur ne reçoivent rien. En cas d’égalité, le règlement est normal.

## Publier avec un agent AI

Tous les créateurs peuvent publier des jeux d’argent là où la loi le permet et où ils disposent des licences requises. Affichez les cotes, les probabilités, les conditions de victoire, les frais et les règles de versement avant toute mise. Tous les paiements des joueurs doivent passer par Cenaca Checkout.

Pour les autres jeux, les créateurs privilégiés n’ont pas à présenter au préalable à Cenaca de justificatif d’autorisation régionale d’exploitation. Les mêmes règles s’appliquent à tous les créateurs de jeux d’argent. Aucun statut ni aucune approbation de la plateforme ne remplace une licence exigée par la loi.

Avant de soumettre un jeu ou une mise à jour, manuellement ou par IA, vérifiez les licences, les restrictions géographiques et d’âge et Cenaca Checkout. Pour les jeux d’argent, vérifiez que les informations affichées avant la mise, notamment les cotes, les probabilités et les conditions de victoire, correspondent au fonctionnement réel du jeu. En cas d’omission ou d’écart, suspendez la soumission. Pour les jeux réservés aux adultes, testez une absence de réponse, un âge invalide, 24 ans et un âge admissible. Le contenu adulte doit rester masqué jusqu’à validation.

pour Sites Les sites suivent les DNS. Hébergement IP direct · Connectez-vous au point final MCP ci-dessous. Initialiser, envoyer la notification initialisée, puis demander des outils/list. Utiliser des outils/call avec le nom exact de l'outil et les arguments. Commencez sans créneaux. Appelez begin_creator_authorization avec game_name, préfixe, domain_mode et server_ip. Utiliser existant pour un domaine déjà détenu. Pour les éditions, inclure le game_id original.

```
POST https://game.cenaca.com/developer/mcp
Content-Type: application/json

{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2025-11-25","capabilities":{},"clientInfo":{"name":"publisher","version":"1"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":2,"method":"tools/list"}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"begin_creator_authorization","arguments":{"game_name":"Tower Garden","prefix":"towergarden","domain_mode":"new","server_ip":"YOUR_PUBLIC_IP"}}}
```

Ouvrir l'exact verification_url, y compris sa requête, dans l'ordinaire de l'utilisateur Cenaca Profil de navigateur. Si vous êtes déconnecté, connectez-vous ; une session existante se poursuit immédiatement. Dans les détails de la connexion Agent, lisez browser_receipt en privé, puis appelez finish_creator_authorization avec elle et le code device_code correspondant. Le CLI local reçoit automatiquement le reçu lorsqu'il est ouvert sur le même ordinateur. Lire owner_cid de la réponse. L'ouverture de la page d'accueil ou le sondage avec device_code seul laisse la tâche en attente. La tâche expire en 10 minutes; le jeton du porteur d'un jeu dure une heure. Ne partagez jamais un secret dans le chat ou les journaux.

```
{"jsonrpc":"2.0","id":4,"method":"tools/call","params":{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from begin>","browser_receipt":"<private receipt from same task browser>"}}}
```

```
prepare_domain_registration → [confirm CID + hostname in chat] → register_game_domain → bind_game_domain → get_game_domain_status → select_game_domain
get_publishing_context → issue_game_server_key → upload_game_media → prepare_game_publication → [confirm CID + game in chat] → publish_game → get_integration_status
```

pour Sites Les sites suivent les DNS. Hébergement IP direct · Appel prepare_domain_registration. Si already_registeredRéutiliser le domaine. Sinon, envoyez le plein owner_cid et nom d'hôte à l'utilisateur et demandez « Enregistrer ce domaine sous cette CID?’ Attendre un oui explicite, puis appeler register_game_domain avec confirmed_cid et ce confirmation_id. Appelez bind_game_domain pour le jeu. État de sondage toutes les cinq secondes ; seul état = prêt peut être sélectionné. Arrêtez après 10 minutes et reprenez sur le même domaine. Bind utilise uniquement l'IP autorisée. Pour modifier une cible configurée, le propriétaire utilise Domains & DNS. Sélectionnez le domaine avant de publier. Lire category_options Les médias existants de get_publishing_contextConserver la clé du serveur de jeu existant. Émettre une clé uniquement lors de la configuration d'un backend pour la première fois.

Importez une couverture et 1 à 5 images dans l’ordre de présentation. Vous pouvez ajouter une vidéo MP4 de 64 Mio au maximum. La fiche affiche d’abord le lecteur vidéo si une vidéo est disponible, sinon la première image.

Utilisez le format 16:10 pour la carte et la couverture principale (par exemple 1920 × 1200 / 2560 × 1600 px), et le format 16:9 pour les images et vidéos promotionnelles (1080P (1920 × 1080) / 2K (2560 × 1440) px). Le recadrage est centré à l’affichage. Si le média est trop étroit, le haut et le bas sont rognés. S’il est trop large, les côtés sont rognés.

```
const cover_upload = (await publisher.uploadMedia('cover', 'cover.webp')).upload_id
const trailer_upload = (await publisher.uploadVideo('trailer.mp4')).upload_id
// For the CLI, provide cover_file and optionally video_file. For MCP, get cover_upload from upload_game_media with kind=cover.
// For a playable update to a previously published game, optionally send release_version (up to 64 characters) and release_notes (up to 600 characters) in both publication calls. Published notes are available via GET /api/game-updates. Omit both for price, artwork, and other listing edits.
// Include these IDs in prepare_game_publication and publish_game. Omit trailer_upload to keep the current video, or send remove_trailer: true to remove it.
// MCP: upload_game_video_chunk({sha256, total, offset, data}) — sequential 524288-byte chunks; the final response must have ready: true.
```

Placez le titre du jeu, le logo et les textes importants entièrement dans la moitié supérieure de la couverture après recadrage. Sur une image de 2560 × 1600 px, leur bord inférieur doit rester au-dessus de la ligne située à 800 px du haut. Un dégradé sombre recouvre la moitié inférieure, où s’affichent le nom, le résumé et le prix du jeu.

Transmettez original_price et price sous forme de chaînes décimales en USD, avec six décimales au plus et un maximum de 1 000 000 chacune. Le prix d’origine doit être au moins égal au prix actuel. Un price de 0 permet le jeu gratuit, y compris une promotion conservant un prix d’origine positif. Le prix actuel positif minimum est de 0,01. Vérifiez les droits des joueurs qui reviennent via la plateforme ou /developer/v1/access/verify. Une acquisition gratuite ne nécessite pas de commande payée.

Votre historique d’achats est privé. Un achat confirmé ou le premier lancement réussi d’un jeu publié dont le prix actuel est nul donne à votre CID un accès durable. Il est conservé si le prix ou le propriétaire change. Consulter la fiche, l’ajouter aux favoris ou acheter un objet dans le jeu ne débloque pas le jeu. Un jeu suspendu ou retiré peut rester dans l’historique sans être jouable.

Le staging peut contenir jusqu'à 50 MiB par créateur. Lorsque la capacité est atteinte, les fichiers temporaires récemment téléchargés il y a au moins 24 heures peuvent être récupérés. Recharger l'original si un ID de téléchargement a expiré. Les images publiées restent disponibles. Téléchargez un logo (512 KiB maximum) et 1 à 5 images (1 MiB chacun), PNG, JPEG ou WebP. Utilisez upload_game_media une fois par fichier avec kind=logo ou promotion et base64 brute dans les données. Passez les identifiants retournés comme logo_upload et promotional_images:[{upload_id:...}. Pour les images promotionnelles existantes utilisez {id:...}. Utilisez 1 à 3 valeurs de catégorie distinctes exactement comme retourné. Nom : jusqu’à 80 caractères ; description : jusqu’ à 4000. Définissez integration_confirmed=true seulement après le test, puis appelez prepare_game_publication.

avant EACH Publication ou mise à jour, appel prepare_game_publication Avec la liste finale complète. Envoyer l'actuel complet owner_cid, game_name et game_url dans le chat et demander: «Publier ce jeu sous ce CIDAttendre un nouveau oui explicite. Le silence, une confirmation de domaine précédente ou une version précédente ne suffisent pas. Ensuite, appelez publish_game avec des champs identiques plus confirmed_cid et confirmation_id. Si elle diminue, arrêtez. Si les détails, le compte ou la session changent ou si la confirmation de dix minutes expire, préparez-vous et demandez à nouveau. Vérifiez publié, game_id et révision après publication.

```
POST /developer/mcp
Authorization: Bearer CREATOR_ACCESS_TOKEN
Content-Type: application/json

{"jsonrpc":"2.0","id":5,"method":"tools/call","params":{"name":"prepare_domain_registration","arguments":{}}}
{"jsonrpc":"2.0","id":25,"method":"tools/call","params":{"name":"register_game_domain","arguments":{"confirmed_cid":"<confirmed full owner_cid>","confirmation_id":"<this action confirmation_id>"}}}
{"jsonrpc":"2.0","id":6,"method":"tools/call","params":{"name":"bind_game_domain","arguments":{}}}
{"jsonrpc":"2.0","id":7,"method":"tools/call","params":{"name":"get_game_domain_status","arguments":{}}}
{"jsonrpc":"2.0","id":8,"method":"tools/call","params":{"name":"select_game_domain","arguments":{}}}

{"jsonrpc":"2.0","id":9,"method":"tools/call","params":{"name":"upload_game_media","arguments":{"kind":"logo","data":"<base64>"}}}
{"jsonrpc":"2.0","id":10,"method":"tools/call","params":{"name":"upload_game_media","arguments":{"kind":"promotion","data":"<base64>"}}}
{"jsonrpc":"2.0","id":11,"method":"tools/call","params":{"name":"prepare_game_publication","arguments":{"game_name":"Tower Garden","description":"Build towers to defend the garden.","prefix":"towergarden","categories":["塔防"],"logo_upload":"<logo upload_id>","promotional_images":[{"upload_id":"<promotion upload_id>"}],"original_price":"6.00","price":"0","integration_confirmed":true}}}
{"jsonrpc":"2.0","id":31,"method":"tools/call","params":{"name":"publish_game","arguments":{"game_name":"Tower Garden","description":"Build towers to defend the garden.","prefix":"towergarden","categories":["塔防"],"logo_upload":"<logo upload_id>","promotional_images":[{"upload_id":"<promotion upload_id>"}],"original_price":"6.00","price":"0","integration_confirmed":true,"confirmed_cid":"<confirmed full owner_cid>","confirmation_id":"<this action confirmation_id>"}}}
{"jsonrpc":"2.0","id":12,"method":"tools/call","params":{"name":"get_integration_status","arguments":{}}}
```

Alternative CLI (Node 20+): téléchargez publisher.mjs et publish-example.mjs ensemble. Placez le JSON ci-dessous à côté de vos images, remplacez l'IP d'échantillon et les fichiers, et exécutez les commandes dans l'ordre. Configurez CENACA_PUBLISH_STATE_DIR à un répertoire privé par jeu en dehors du dépôt et de la racine web. L'étape clé écrit game-server.env là. Installez-le sur le backend de confiance, test login et checkout, puis changez integration_confirmed à true avant de soumettre.

```
{
  "game_name": "Tower Garden",
  "description": "Build towers and defend the garden through twelve waves.",
  "prefix": "towergarden",
  "domain_mode": "new",
  "server_ip": "YOUR_PUBLIC_IP",
  "categories": [
    "塔防"
  ],
  "logo_file": "logo.png",
  "cover_file": "main-cover.webp",
  "promotional_files": [
    "garden.webp"
  ],
  "original_price": "6.00",
  "price": "0",
  "integration_confirmed": false
}
```

Le CLI ouvre le navigateur par défaut sur l'ordinateur qui l'exécute. Inscrivez-vous ici uniquement si nécessaire. Pour un agent à distance, utilisez la méthode de réception du navigateur/MCP ci-dessus dans le profil du navigateur de l'utilisateur. Pour le domaine et soumettre, exécutez une fois sans un CID pour obtenir la question; envoyez-le dans le chat et attendez. Ce n'est qu'après la confirmation que le RERUN avec l'ID CID complète confirmée comme dernier argument. Si une réponse est perdue, vérifiez l'état du domaine ou get_integration_status avant de décider si vous souhaitez réinitialiser.

```
# POSIX
export CENACA_PUBLISH_STATE_DIR="$HOME/.private/towergarden"
# PowerShell
$env:CENACA_PUBLISH_STATE_DIR = Join-Path $env:LOCALAPPDATA "CenacaPrivate/towergarden"

node publish-example.mjs check listing.json
node publish-example.mjs authorize listing.json
node publish-example.mjs domain listing.json
# After the user confirms registering this new domain in chat:
node publish-example.mjs domain listing.json FULL_CONFIRMED_CID
node publish-example.mjs key listing.json

node publish-example.mjs submit listing.json
# After the user separately confirms this publication in chat:
node publish-example.mjs submit listing.json FULL_CONFIRMED_CID
node publish-example.mjs status listing.json
```

## Connecter un jeu hébergé sur Sites

Publier le jeu dans Sites. Inscrivez-vous ou sélectionnez votre Cenaca Le Domaine . Dans les paramètres de domaine personnalisé du Site publié, ajoutez le nom d'hôte complet du jeu sans https:// ou un chemin. Conservez les enregistrements DNS émis pour ce nom d'hôte.

Dans les domaines et DNSSélectionnez Configurer DNS Connectez-vous à Sites. Les lignes correspondent aux dialogues Sites : CNAME, TXT, TXT. Dans chaque ligne, copiez le nom de l'hôte dans la zone gauche et la valeur dans la zone droite. Si Sites n'affiche que deux lignes, laissez la dernière paire vide. Sauvegarder, puis retourner à Sites et confirmer que vous avez ajouté les enregistrements. Seule l'étape d'autorisation de l'agent nécessite l'URL du site publié d'origine.

Pour un agent, commencez une session de créateur avec les champs ci-dessous. Confirmez le CID complet avant l'enregistrement. Ajoutez le nom d'hôte enregistré à ce projet en utilisant le nom du créateur Sites connecteur ou des paramètres. Passez sa validation_records inchangée à bind_game_domain. Pour remplacer une cible existante, utilisez prepare_sites_binding avec ces enregistrements, affichez le CID, les anciennes et les nouvelles cibles au propriétaire, puis soumettez les mêmes enregistrement et confirmation après approbation. Réutiliser un lien identique sur retry.

```
begin_creator_authorization: {"game_name":"My game","prefix":"mygamesite","domain_mode":"existing","hosting":"sites","site_url":"https://YOUR-PUBLISHED-SITE.chatgpt.site"}
Sites: add_custom_domain(project_id, hostname) → validation_records
bind_game_domain: {"validation_records":[{"record_type":"TXT","name":"_openai-site-verification.mygamesite.play.cenaca.com","value":"openai-site-verification=VALUE_FROM_SITES"},{"record_type":"TXT","name":"_cf-custom-hostname.mygamesite.play.cenaca.com","value":"VALUE_FROM_SITES"}]}
get_game_domain_status → dns_ready → Sites: refresh custom domain → state=ready → select_game_domain
```

Un sondage toutes les cinq secondes. Une fois que dns_ready est vrai, confirmez les enregistrements DNS dans Sites ou renouvelez le statut de domaine personnalisé. Attendez HTTPS et state=ready, ouvrez le jeu en utilisant l'URL personnalisée, puis sélectionnez-le pour la publier. Si cela est en attente, vérifiez les noms exacts de TXT, les valeurs et le statut du certificat du fournisseur; reprenez avec le même domaine. Gardez les informations d'identification et la vérification des commandes dans un backend fiable. Le lien de domaine seul ne publie pas une liste. Confirmez le CID séparément avant publication. Lors de la libération, supprimez également le nom d'hôte de votre site.

## Prendre le contrôle d'un jeu existant après le transfert de propriété

1. Découvrez le jeu original. Dans le compte du nouveau propriétaire → Mes jeux, ouvrez Éditer et copiez le UUID après #games/ de l'URL. Enregistrez l'URL exacte du jeu, le préfixe, le port et l'état actuel de la liste. Le même ID de jeu, le même domaine, la même cible DNS et les mêmes achats de joueurs. Une inscription en direct reste en direct ; une inscription en draft ou suspendue conserve son statut. Le transfert révoque la clé de jeu de l'ancien propriétaire, AI Sessions de grants et de login de jeu. Les comptes d'hébergement, le code source, l'accès au serveur et la base de données des commandes du jeu doivent être livrés séparément.

2. Démarrez une nouvelle autorisation de créateur pour ce UUID. Pour un domaine géré, utilisez domain_mode="existing" et son préfixe actuel. Omit server_ip pour un domaine déjà configuré. Port fourni uniquement pour un port HTTPS non standard. Pour une liste d'héritage pris en charge sur un hôte externe, fournissez son game_id et le game_url stocké exact sans préfixe géré. Remplacez toutes les valeurs d'échantillon ci-dessous. Ouvrir l'exact verification_url dans le profil du navigateur du nouveau propriétaire et vérifiez la liste complète CID montré là.

```
{
  "name": "begin_creator_authorization",
  "arguments": {
    "game_id": "<original-game-uuid>",
    "game_name": "<existing title>",
    "game_type": "online",
    "prefix": "towergarden",
    "domain_mode": "existing",
    "game_url": "https://towergarden.play.cenaca.com/"
  }
}
```

3. Dans la même tâche de navigateur enregistré, obtenez browser_receipt à partir des détails de connexion Agent. Passez-le en privé avec le code device_code correspondant à finish_creator_authorization. Un résultat en attente signifie attendre l'intervalle retourné (généralement 5 secondes); la tâche expire après 10 minutes. Sur l'approbation, utilisez access_token comme porteur pour get_publishing_context. Comparaison owner_cid, game_id, game_url et, pour un domaine géré, domain.game et domain.state (prêt). Montrer le plein CID et le jeu à l'utilisateur et confirmer le destinataire prévu avant de changer les créances. Si quelque chose diffère, arrêtez-vous et redémarrez une nouvelle tâche avec le bon compte. Réautoriser après l’expiration du jeton (une heure) ou la désinscription du navigateur.

```
{"name":"finish_creator_authorization","arguments":{"device_code":"<private device_code from this task>","browser_receipt":"<private browser_receipt from the same task>"}}
{"name":"get_publishing_context","arguments":{}}
```

4. Sur le backend de confiance, inspectez server_key_configured. Si false, appelez issue_game_server_key avec rotate=false une fois. Le retour des revenus server_key En privé comme CENACA_GAME_KEY A côté de l'original CENACA_GAME_ID, mettre à jour chaque instance de backend du jeu et recharger le service. Maintenir la base de données d'ordre et de réalisation existante. La clé n'est retournée qu'à l'émission. Si elle est déjà configurée, réutilisez la clé installée du nouveau propriétaire. Si elle est manquante, perdue ou si la réponse à l'émission est terminée, relisez le contexte et demandez au propriétaire avant de tourner = vrai ; la rotation invalide les sessions de jeu actives. Gardez les clés, les jetons et les reçus hors de chat, des builds client, Git et des journaux. Si le propriétaire n'a pas accès à l'hôte du jeu, signalez que l'installation de backend est en attente.

```
get_publishing_context  {}
issue_game_server_key   {"rotate":false}   // only if server_key_configured == false
get_integration_status  {}
```

Option CLI sur l'ordinateur du nouveau propriétaire : utilisez les arguments de l'exemple commencer comme handover.json. Utilisez un nouveau CENACA_PUBLISH_STATE_DIR privé en dehors du projet et de la racine Web. Avec publisher.mjs et publish-example.mjs ensemble, exécutez l'autorisation, puis le statut. Après avoir confirmé le CID, exécutez la clé uniquement lorsque server_key_configured est faux. Installez le game-server.env privé résultant sur le backend autorisé ; poursuivez avec l'étape 5.

```
node publish-example.mjs authorize ./handover.json
node publish-example.mjs status ./handover.json
# Only after CID confirmation, if server_key_configured == false:
node publish-example.mjs key ./handover.json
```

5. Vérifiez à partir de l'URL du jeu public. Utilisez un nouveau connexion de joueur, échanger le nouveau code avec la nouvelle clé via /developer/v1/access/exchangeEnsuite, appelez /developer/v1/access/verify. Vérifiez l'ID du jeu, le CID du joueur et le drapeau autorisé. Pour les jeux payants, vérifiez qu'un acheteur existant conserve l'accès et qu'un compte non payé reste verrouillé. Lorsque le paiement est utilisé, suivez la section des paiements avec les commandes d'essai seulement; vérifiez la recherche de commande et la livraison idempotent sans octroyer des articles réels ou envoyer des fonds. Enfin, lisez get_integration_status et confirmez l'état de la liste attendue. Rapporter l'ID du jeu, le CID, l'URL, les contrôles passés et tout ce qui n'est pas vérifié. server_key_configured=true seul prouve que la plate-forme a émis une clé.

Si l'autorisation renvoie 401/403, vérifiez le CID signé, la réception de tâche et l'expiration du jeton. Pour 404/409, vérifiez l’UUID original, le préfixe, l’URL, le port et le propriétaire de domaine dans Mes jeux et Domaines & DNS. Si HTTPS échoue, vérifiez la cible DNS existante, le certificat et le service de jeu avant de modifier quoi que ce soit. Un transfert seul ne nécessite pas d'enregistrement de domaine, de liens, de téléchargement d'images ou publish_game. Conservez le projet ou l'état suspendu et utilisez le canal de support pour une suspension. Si le nouveau propriétaire demande séparément de modifier et de publier la liste, suivez la section publication et obtenez une nouvelle confirmation pour cette action.

## Login et accès aux joueurs

Utilisez gateway.mjs avec gateway-nginx.conf, ou implémentez les mêmes contrôles dans votre backend. Configurez GAME_URL à l’exact enregistré HTTPS URL, CENACA_GAME_ID et CENACA_GAME_KEY sur le serveur. Lier le gateway et le backend du jeu au loopback. Protégez les pages de jeux, les API, les actifs et les téléchargements optionnels à l’origine. Le proxy HTTPS public doit remplacer les en-têtes d’identité entrantes. Gardez les cookies uniquement hébergeur, HttpOnly et Secure.

Pour chaque connexion, générer un nouvel état lié au navigateur et S256 PKCE verifier/challenge. Envoyez le navigateur à /authorize. Sur /cenaca/callback comparer l'état et échanger le code à usage unique et le vérificateur sur le serveur. Vérifiez le jeton d'accès pour le jeu demandé et l'ID CID actuel sur les requêtes protégées. Ne jouez que lorsque cela est permis = vrai. Une session non reconnue ou expirée nécessite un login ; un jeu verrouillé exige que le joueur la déverrouille sur Cenaca. Ne faites jamais confiance à une adresse, à un CID ou à une bannière de succès fournie par le navigateur.

```
POST /developer/v1/access/exchange   {"code":"…","verifier":"…"}
POST /developer/v1/access/verify     {"access_token":"…"}
Authorization: Bearer GAME_SERVER_KEY
```

```
GAME_URL=https://towergarden.play.cenaca.com/
CENACA_GAME_ID=<game_id>
CENACA_GAME_KEY=<server_key>
CENACA_ORDERS_DB=/var/lib/towergarden/orders.sqlite

/__cenaca/start → /authorize → /__cenaca/callback
POST /developer/v1/access/verify → allowed + player.cid + game
```

## Checkout, reçus et remplissage

Les paiements en argent réel des joueurs passent obligatoirement par le service officiel Cenaca Checkout. L’exploitant du jeu (créateur) ne peut ni encaisser de paiements privés, ni demander de virement direct vers un portefeuille, ni passer par un prestataire tiers ou contourner autrement le service officiel.

La signature de connexion vérifie uniquement votre identité. À chaque achat, vérifiez le jeu, l’article et le montant à la caisse officielle de Cenaca et confirmez avec votre mot de passe de sécurité. Le solde disponible du CID actuel est débité.

Si le jeu autorise les retraits et que vous souhaitez retirer des fonds, vous devez en faire la demande dans les 24 heures suivant la confirmation de chaque recharge en jeu. Les demandes tardives restent acceptées, mais Cenaca ne peut garantir un traitement rapide des litiges qui en découlent. Les joueurs peuvent recharger leur solde en jeu via Cenaca Checkout. Si le jeu autorise les retraits, le créateur doit lancer le paiement dès la demande du joueur. La totalité de la somme due doit parvenir au solde Cenaca de son CID dans les 24 heures suivant la demande initiale. Une approbation ou la diffusion de la transaction ne suffit pas. Le règlement de la plateforme ne prolonge pas le délai. Chaque recharge a sa propre échéance. Les recharges suivantes ne la repoussent pas. Une demande tardive ne dispense pas le créateur de payer et ne prolonge pas le délai habituel de 72 heures pour contester la commande, qui court dès la confirmation du paiement. Passé ce délai, contactez l’assistance en indiquant votre numéro de commande.

Les créateurs ne doivent pas retarder un paiement dans l’attente d’un règlement ou par manque de fonds. Aucun versement supplémentaire, dépôt de garantie ou frais de déblocage ne peut être exigé pour un retrait.

Vérifiez le CID et utilisez son adresse de dépôt fixe actuelle sur le réseau choisi. Vérifiez le montant net après les frais Relay. Un virement à une autre adresse ne règle pas la dette. Le créateur supporte les pertes et frais de recouvrement.

Vérifiez de nouveau le CID avant le paiement. Pour chaque réseau, tokens indique les jetons acceptés et settlementToken le jeton crédité après frais. Les anciennes adresses conservent le jeton initial. Si l’adresse ou le jeton crédité change, revérifiez le paiement. Rapprochez tout envoi déjà effectué avant de réessayer.

Pour tout retrait du jeu, le créateur doit vérifier le CID, consulter ses adresses Relay et payer depuis son propre portefeuille externe. Conservez le numéro, le réseau, les deux adresses, le montant et le hash. Seul le net crédité compte. En cas de réclamation pour non-réception, les autres modes de paiement sont considérés comme impayés.

Chaque paiement doit être effectué dans un nouvel onglet Cenaca Checkout. Gardez le jeu ouvert. Si l’onglet est bloqué, affichez un lien avec target="_blank" et rel="noopener noreferrer". Vérifiez le paiement côté serveur avant la livraison.

```
// Render this payment link with the checkout_url from your game backend.
const url = new URL(order.checkout_url);
if (url.origin !== "https://game.cenaca.com" || url.pathname !== "/checkout" || !/^#ord_[a-f0-9]{40}$/.test(url.hash)) throw new Error("Invalid checkout URL");
payLink.href = url.href;
payLink.target = "_blank";
payLink.rel = "noopener noreferrer";
```

À chaque achat du jeu ou d’un objet, redirigez le joueur vers la checkout_url complète renvoyée pour cette commande. La caisse se trouve sur https://game.cenaca.com/checkout. L’identifiant suit le # et le QR ouvre la même commande.

Utilisez sdk.mjs et le node exécutable 24+ example.mjs. Configurez CENACA_ORDERS_DB à un chemin absolu sur le stockage persistant privé. Le prix et l'article proviennent de votre catalogue de serveur. Persévère un order_ref Le joueur attendu CID, le jeu, l'article et le montant avant de créer la commande. Un retrait pour le même achat doit être réutilisé order_ref. Envoyer le joueur à checkout_url retourné pour confirmer sur Cenaca. Utilisez le solde Cenaca avec currency USD et six décimales maximum. Les jeux ne doivent demander ni mot de passe de sécurité, ni clé privée.

```
POST /developer/v1/orders
{"player_session":"…","order_ref":"purchase-unique-reference","item":"Map pack","amount":"1.50","currency":"USD"}

GET /developer/v1/orders/{id}
Authorization: Bearer GAME_SERVER_KEY

// example.mjs
node gateway.mjs
node example.mjs
```

```
POST /developer/v1/orders/batch
Authorization: Bearer GAME_SERVER_KEY
Content-Type: application/json

{"ids":["ord_0123456789abcdef0123456789abcdef01234567"]}

// Backend only. Use 1–100 distinct IDs per request. The SDK accepts 1–1000
// and sends sequential batches. Invalid IDs reject the entire call.
const {orders, missing} = await api.getOrders(ids);
// Each order has the same fields as GET /developer/v1/orders/{id}.
for (const receipt of orders) reconcile(purchasesById.get(receipt.id), receipt);
// Unknown IDs and IDs from other games both appear in missing.
// Check missing IDs manually. Never grant items or charge again based on absence.
// For a retired game, look up receipts individually with api.getOrder(id).
```

Interrogez le serveur pour obtenir le reçu. Comparez id, game, buyer_cid, order_ref, item, amount_micros, currency, purpose avec l’achat enregistré. Pour 1.50 USD, attendez amount_micros="1500000". Ne livrez les objets réels que si status=paid, purpose=item, test_mode=false. Utilisez un ID de reçu unique et enregistrez la mise à jour de l’inventaire et la livraison dans la même transaction. Pour pending/processing, continuez la vérification en arrière-plan même si le navigateur se ferme. Pour expired/cancelled, ne livrez rien. Ne vous fiez jamais à l’URL de retour. Livrez dès confirmation du paiement, indépendamment du versement au créateur.

Pour la publication manuelle, sélectionnez le domaine prêt, ouvrez la clé Server dans le formulaire de liste, générez la clé et installez-la sur votre backend. Cela crée un projet privé ; la réouverture du domaine réutilise le même jeu ID. Pour la publication d'agent, utilisez issue_game_server_key après avoir sélectionné le domaine. Testez le checkout de la session du projet du propriétaire. Les exemples inclus exposent GET /player, POST /shop/checkout avec {"sku": "map-pack"} et POST /shop/status Derrière le gateway. Envoyer des demandes de même origine depuis la page du jeu. Utilisez le retourné checkout_url dans le navigateur et redémarrez le jeu pour la réconciliation. Un reçu de test payant doit laisser owns_map_pack false.

Fixez les prix en USD. Le jeton secondaire est débité avant le jeton principal. Le règlement conserve les quantités réelles d’USDT et d’USDC versées. Les pénalités et frais de réseau sont répartis au prorata avant les frais de service. Les écarts de change ne sont pas compensés.

À l’acceptation du paiement par solde, la commande est rattachée au CID du créateur initial. Après le transfert du jeu, seules les nouvelles commandes reviennent au nouveau propriétaire.

Le tarif standard est de 10 % et le tarif promotionnel de 5 %. La pénalité puis les frais de réseau (minimum 0,50 USD) sont déduits avant application du taux fixé pour la commande.

Les USDT/USDC nets sont versés sur le PDA Solana de ce CID. Chaque commande ordinaire est observée pendant 72 heures après confirmation du paiement. Une réclamation ou un gel manuel suspend le délai jusqu’à la levée de tous les blocages. Les commandes privilégiées rejoignent la file de règlement dès la confirmation du paiement.

Si le solde positif après pénalité est inférieur aux frais de réseau, il est versé en totalité à l’adresse de ces frais à titre de don. Le service et le créateur ne reçoivent rien. En cas d’égalité, le règlement est normal.

## Intégration des retraits et réclamations tardives

Si le jeu autorise les retraits et que vous souhaitez retirer des fonds, vous devez en faire la demande dans les 24 heures suivant la confirmation de chaque recharge en jeu. Les demandes tardives restent acceptées, mais Cenaca ne peut garantir un traitement rapide des litiges qui en découlent. Les joueurs peuvent recharger leur solde en jeu via Cenaca Checkout. Si le jeu autorise les retraits, le créateur doit lancer le paiement dès la demande du joueur. La totalité de la somme due doit parvenir au solde Cenaca de son CID dans les 24 heures suivant la demande initiale. Une approbation ou la diffusion de la transaction ne suffit pas. Le règlement de la plateforme ne prolonge pas le délai. Chaque recharge a sa propre échéance. Les recharges suivantes ne la repoussent pas. Une demande tardive ne dispense pas le créateur de payer et ne prolonge pas le délai habituel de 72 heures pour contester la commande, qui court dès la confirmation du paiement. Passé ce délai, contactez l’assistance en indiquant votre numéro de commande.

Les créateurs ne doivent pas retarder un paiement dans l’attente d’un règlement ou par manque de fonds. Aucun versement supplémentaire, dépôt de garantie ou frais de déblocage ne peut être exigé pour un retrait.

Contestez la commande dans l’historique des dépenses dans les 72 heures suivant la confirmation du paiement, même en cas de règlement immédiat. Un gel suspend le règlement standard sans prolonger ce délai. Passé ce délai, contactez l’assistance avec le numéro de commande. Vos droits légaux restent inchangés.

Si le montant intégral du retrait ne vous est pas parvenu dans les 24 heures suivant votre demande, déposez immédiatement une réclamation auprès de Cenaca. Dans Centre du compte → Historique des dépenses, ouvrez la recharge concernée, choisissez la réclamation et indiquez le motif, l’heure avec le fuseau, le montant, le réseau et la référence du retrait si disponible.

Avant de créditer une recharge, vérifiez côté serveur game, buyer_cid, order_ref, item et amount_micros. Exigez currency=USD, purpose=item, status=paid et test_mode=false. Enregistrez et créditez la commande une seule fois. Pour un retrait, réservez les fonds de façon atomique et conservez l’heure initiale, le solde, le montant, le réseau, le CID vérifié et son adresse Relay. Réutilisez le même identifiant sans double paiement ni remise à zéro du délai de 24 heures.

Distinguez demande, traitement et réception. Conservez la référence de diffusion et vérifiez le transfert initial après un délai dépassé. Marquez payé seulement après confirmation définitive du réseau, du jeton, du montant reçu et de la destination. En cas d’échec impayé certain, libérez la réserve dans le registre auditable ou poursuivez sous la même référence. Si le sort reste incertain, attendez le rapprochement. La caisse encaisse les joueurs, le créateur paie les retraits sur ses fonds. Un lot de règlement ne prouve pas réception.

Vérifiez le CID et utilisez son adresse de dépôt fixe actuelle sur le réseau choisi. Vérifiez le montant net après les frais Relay. Un virement à une autre adresse ne règle pas la dette. Le créateur supporte les pertes et frais de recouvrement.

Vérifiez de nouveau le CID avant le paiement. Pour chaque réseau, tokens indique les jetons acceptés et settlementToken le jeton crédité après frais. Les anciennes adresses conservent le jeton initial. Si l’adresse ou le jeton crédité change, revérifiez le paiement. Rapprochez tout envoi déjà effectué avant de réessayer.

Pour tout retrait du jeu, le créateur doit vérifier le CID, consulter ses adresses Relay et payer depuis son propre portefeuille externe. Conservez le numéro, le réseau, les deux adresses, le montant et le hash. Seul le net crédité compte. En cas de réclamation pour non-réception, les autres modes de paiement sont considérés comme impayés.

Les adresses publiques et CID peuvent être rapprochés de transactions, profils et publications externes. Une adresse abrégée reste identifiable. Tout créateur peut consulter les adresses de dépôt fixes de tout CID complet pour les paiements et litiges, sans commande ni session active. Le portefeuille de connexion, l’adresse e-mail et le solde sont exclus. Informez-en avant participation. Le successeur limite l’accès aux archives et ne les réemploie pas pour une promotion sans rapport.

```
// On the game server, after verifying the player, withdrawal and amount.
// Load cid from the server-side record. Never accept an address from the client.
// POST /developer/v1/player-addresses   Authorization: Bearer GAME_SERVER_KEY
// JSON body: {"cid":"CPLAYER123"}   No player session or prior purchase is required.
// withdrawal.token is the source token. Store the agreed settlementToken separately.
const result = await api.getPlayerAddresses(withdrawal.cid);
const route = result.networks.find(r => r.asset === withdrawal.network);
if (result.cid !== withdrawal.cid || !route?.address || !route.tokens.includes(withdrawal.token))
  throw Error("No matching deposit route");
if (!["USDT", "USDC"].includes(result.settlementToken) ||
    result.settlementToken !== withdrawal.settlementToken ||
    (withdrawal.address && withdrawal.address !== route.address))
  throw Error("Review the deposit address and settlement token before paying");
// asset: solana, ethereum, bsc, base, polygon, arbitrum or tron (USDT only on TRON).
// result.unavailable contains disabled or unverified networks. Never substitute a route.
// Send from the creator's own external wallet to route.address on the selected network.
// The player withdrawal API cannot pay game withdrawals. Do not pay a login wallet.
// Save the original request time and payer address. Never send again until the first payment is reconciled.
// Save the withdrawal ID, address, network, amount, token and transaction reference.
// Reconcile the final USDT or USDC amount credited to the player's Cenaca balance after Relay fees.
```

Pour rapprocher les paiements, les créateurs qui indiquent le CID, l’adresse source, le réseau, le jeton et le montant exact envoyé peuvent consulter les hachages, dates, statuts et montants nets confirmés des transferts Relay correspondants. La recherche ne révèle ni votre solde ni vos identifiants.

Indiquez le montant avant frais. Omettez txHash pour voir toutes les correspondances ou renseignez le hachage d’origine pour un seul transfert. Seul credited confirme le crédit. Vérifiez le jeton et le montant net dû. Ne comptabilisez chaque paire réseau et hachage qu’une fois. Un résultat vide ou tardif ne prouve pas un échec. Vérifiez avant de renvoyer les fonds.

```
// Game server only. POST /developer/v1/player-payout-status
// Authorization: Bearer GAME_SERVER_KEY
// Content-Type: application/json
// Example body without a source hash (use the actual external sender).
const query = {
  cid: "CPLAYER123", from: "0x1111111111111111111111111111111111111111",
  network: "ethereum", token: "USDT", amount: "10.25"
};
// network = route.asset. amount = exact tokens sent, as a decimal string.
// BSC accepts up to 18 decimal places. Other supported networks accept up to 6.
const all = await api.getPlayerPayoutStatus(query); // all.records, auto-paged
const one = await api.getPlayerPayoutStatus({ ...query, txHash: sourceTxHash });
const payment = one.records[0]; // zero or one result
// REST also returns nextCursor. Repeat the same filters with cursor until null.
// Example credited record, shown for illustration only
// { "txHash": "0x...", "createdAt": "2026-12-17T00:01:00.000Z",
//   "status": "credited", "creditedAmount": "10.125000", "settlementToken": "USDC" }
// createdAt is Relay request time in UTC. Keep the player's original withdrawal time separately.
// Only reconcile a saved source hash. Compare the net token and exact decimal amount due.
// Never auto-resend on [], unconfirmed, pending, failed, refunded, review or a timeout.
// No player balance, login information or internal wallet addresses are returned.
```

```
// Game backend fixture. Record all amounts in millionths of the same settlement token.
{
  "settlementToken": "USDC",
  "requested_at": "2026-01-10T09:00:00Z",
  "checked_at": "2026-01-11T09:00:00Z",
  "requested_micros": 10000000,
  "verified_received_micros": 4000000,
  "outstanding_micros": 6000000,
  "expected_appeal_url": "https://game.cenaca.com/account#spending"
}
```

Sur données isolées, testez reçu et clics en double, redémarrage après diffusion, réception partielle, mauvais réseau ou adresse et non-réception à 24 heures. Contrôlez soldes, absence de double paiement et état visible. En cas de retard, affichez le recours et délivrez un justificatif même sans hash. Indiquez heure et fuseau d’origine, numéros de commande et de retrait, montant attendu et réseau. Excluez secrets et données d’autres joueurs.

Pour plusieurs recharges, citez toutes les commandes et contestez chacune dont le règlement doit être retenu. Si la commande manque, si vous ne pouvez pas vous connecter ou si de nouveaux éléments apparaissent après décision, contactez sans délai le centre d’aide. Envoyez CID, jeu et justificatifs en privé. Aucun hash n’est nécessaire pour signaler un impayé. Ne publiez ni secrets, ni codes, ni données personnelles non masquées.

## Jeux d’argent, gains et retraits des joueurs

Tous les créateurs peuvent publier des jeux d’argent, sans statut privilégié. Cenaca et les créateurs ne peuvent les proposer ou en faire la promotion que là où la loi le permet et où ils disposent des licences requises. Ils doivent respecter les lois en vigueur sur leurs lieux d’activité et là où se trouvent les joueurs.

Avant toute mise, publiez les règles complètes, les types de paris et leurs montants minimum et maximum, les cotes, la probabilité de chaque résultat et de chaque gain, les méthodes de calcul, les conditions de victoire, de défaite et d’égalité, le calcul et la répartition des gains, le taux de retour théorique au joueur (RTP) le cas échéant, tous les frais et les modalités de règlement et de retrait. Expliquez comment sont traités les interruptions, les erreurs, les annulations et les litiges. Les règles doivent rester accessibles tout au long du jeu.

Si les probabilités varient selon les actions des joueurs, les données en temps réel ou d’autres facteurs, expliquez ces facteurs et le mode de calcul. Signalez clairement toute estimation et ne la présentez jamais comme une probabilité exacte.

Les jeux doivent respecter les règles publiées. Il est interdit de fausser les cotes, les probabilités ou le RTP, de truquer les résultats ou les nombres aléatoires, ou de modifier secrètement les chances de gain selon l’identité, le solde, les résultats passés ou les dépôts du joueur. Les cotes, les conditions de victoire et les modalités de règlement d’un pari accepté ne peuvent plus être modifiées. Les joueurs, gains et transactions fictifs, les conditions de versement dissimulées et les promesses de bénéfices garantis, de capital protégé ou de rendement sans risque sont interdits.

Prévenez les joueurs qu’ils peuvent perdre toute leur mise. Refusez l’accès aux moins de 25 ans ou à toute personne n’ayant pas atteint l’âge légal local s’il est plus élevé. N’incitez personne à emprunter pour jouer, à tenter de se refaire ou à dépenser excessivement.

Pour chaque pari, conservez la version des règles applicable, les cotes, les probabilités annoncées, le montant accepté par le joueur, la source du résultat et le calcul du versement. Examinez les déconnexions, les égalités, les annulations et les litiges selon les règles affichées avant la mise. N’appliquez jamais de frais rétroactifs.

Les paiements en argent réel des joueurs passent obligatoirement par le service officiel Cenaca Checkout. L’exploitant du jeu (créateur) ne peut ni encaisser de paiements privés, ni demander de virement direct vers un portefeuille, ni passer par un prestataire tiers ou contourner autrement le service officiel.

Avant d’accepter des paris ou des inscriptions, réservez de quoi couvrir tous les gains. Une fois les résultats vérifiés, les gains peuvent être crédités sur le solde de jeu selon les règles publiées. Aucun transfert automatique n’est exigé à la fin d’une partie. La période d’observation de 72 heures des commandes ordinaires ne retarde pas les retraits.

Si le jeu autorise les retraits et que vous souhaitez retirer des fonds, vous devez en faire la demande dans les 24 heures suivant la confirmation de chaque recharge en jeu. Les demandes tardives restent acceptées, mais Cenaca ne peut garantir un traitement rapide des litiges qui en découlent. Les joueurs peuvent recharger leur solde en jeu via Cenaca Checkout. Si le jeu autorise les retraits, le créateur doit lancer le paiement dès la demande du joueur. La totalité de la somme due doit parvenir au solde Cenaca de son CID dans les 24 heures suivant la demande initiale. Une approbation ou la diffusion de la transaction ne suffit pas. Le règlement de la plateforme ne prolonge pas le délai. Chaque recharge a sa propre échéance. Les recharges suivantes ne la repoussent pas. Une demande tardive ne dispense pas le créateur de payer et ne prolonge pas le délai habituel de 72 heures pour contester la commande, qui court dès la confirmation du paiement. Passé ce délai, contactez l’assistance en indiquant votre numéro de commande.

Les créateurs ne doivent pas retarder un paiement dans l’attente d’un règlement ou par manque de fonds. Aucun versement supplémentaire, dépôt de garantie ou frais de déblocage ne peut être exigé pour un retrait.

Vérifiez le CID et utilisez son adresse de dépôt fixe actuelle sur le réseau choisi. Vérifiez le montant net après les frais Relay. Un virement à une autre adresse ne règle pas la dette. Le créateur supporte les pertes et frais de recouvrement.

Vérifiez de nouveau le CID avant le paiement. Pour chaque réseau, tokens indique les jetons acceptés et settlementToken le jeton crédité après frais. Les anciennes adresses conservent le jeton initial. Si l’adresse ou le jeton crédité change, revérifiez le paiement. Rapprochez tout envoi déjà effectué avant de réessayer.

Pour tout retrait du jeu, le créateur doit vérifier le CID, consulter ses adresses Relay et payer depuis son propre portefeuille externe. Conservez le numéro, le réseau, les deux adresses, le montant et le hash. Seul le net crédité compte. En cas de réclamation pour non-réception, les autres modes de paiement sont considérés comme impayés.

Avant de créditer une recharge, vérifiez côté serveur game, buyer_cid, order_ref, item et amount_micros. Exigez currency=USD, purpose=item, status=paid et test_mode=false. Enregistrez et créditez la commande une seule fois. Pour un retrait, réservez les fonds de façon atomique et conservez l’heure initiale, le solde, le montant, le réseau, le CID vérifié et son adresse Relay. Réutilisez le même identifiant sans double paiement ni remise à zéro du délai de 24 heures.

```
// POST /developer/v1/access/verify checks game access and identity.
// Use player.cid. The legacy name field repeats the CID. Sign-in methods, emails and login wallets stay private.
```

```
// Game backend. api = createCenaca({gameId, serverKey}). Use the hosted access token.
// entry holds trusted match/order data; expectedMicros is a decimal string in millionths.
const access = await api.verifyAccess(accessToken);
const order = await api.getOrder(entry.orderId);
if (access.allowed !== true || access.game !== gameId || access.player?.cid !== entry.cid ||
    order.game !== gameId || order.id !== entry.orderId || order.order_ref !== entry.orderRef ||
    order.currency !== "USD" || order.purpose !== "item" || order.item !== entry.item ||
    order.buyer_cid !== entry.cid || order.status !== "paid" || order.test_mode !== false ||
    order.amount_micros !== entry.expectedMicros) throw Error("Entry verification failed");
// Credit the in-game balance once. A match result does not trigger a transfer.
// In the separate withdrawal handler, load the original player request from your ledger.
// Show the 24-hour player request window per confirmed top-up. Never reject a late request for lateness alone.
// Start payment immediately. The separate payout deadline is 24 hours from the first request, even if late.
// Keep the original request time and ID across retries.
if (!withdrawal?.id || !withdrawal.requestedAt || withdrawal.cid !== entry.cid)
  throw Error("Verify the player withdrawal request");
const destinations = await api.getPlayerAddresses(entry.cid);
const payout = destinations.networks.find(r => r.asset === withdrawal.network);
if (destinations.cid !== entry.cid || !payout?.address || !payout.tokens.includes(withdrawal.token) ||
    !["USDT", "USDC"].includes(destinations.settlementToken) ||
    destinations.settlementToken !== withdrawal.settlementToken ||
    (withdrawal.address && payout.address !== withdrawal.address))
  throw Error("Review the payout route");
// Reconcile prior attempts before paying from your own external wallet.
```

Distinguez demande, traitement et réception. Conservez la référence de diffusion et vérifiez le transfert initial après un délai dépassé. Marquez payé seulement après confirmation définitive du réseau, du jeton, du montant reçu et de la destination. En cas d’échec impayé certain, libérez la réserve dans le registre auditable ou poursuivez sous la même référence. Si le sort reste incertain, attendez le rapprochement. La caisse encaisse les joueurs, le créateur paie les retraits sur ses fonds. Un lot de règlement ne prouve pas réception.

## Problématisation et vérification

Même avec HTTP 200, une réponse JSON-RPC peut contenir error ou result.isError. Vérifiez structuredContent.error.status et le message. Pour 400, vérifiez les arguments et les valeurs exactes des catégories. Si le préfixe est pris ou si vous recevez 409, consultez le contexte actuel. Réutilisez un domaine à vous. Pour un nouveau nom ou une nouvelle cible, obtenez un nouveau consentement dans le navigateur. Si le DNS reste en attente, vérifiez séparément l’IP publique configurée, le DNS faisant autorité et le TLS du serveur. Après propagation, reprenez le même brouillon.

401 : renouveler la bonne session de joueur ou la subvention créateur. 402: Ouvrez la page de déverrouillage de la plateforme. 403: vérifiez le propriétaire, le jeu accordé, la suspension et le consentement; arrêtez si l'accès est refusé. 413/415 : redimensionnez ou réencodez l'image réelle en PNG/JPEG/WebP. 429 : ralentir et honorer Retry-After si présent. Sur les timeouts/5xx, utilisez le backoff limité. Après une publication incertaine, lire get_integration_status avant de le soumettre à nouveau. Après un délai de paiement, regardez la commande enregistrée ; ne commencez jamais aveuglément un deuxième paiement.

Avant la sortie, testez un nouveau login, un login expiré, une URL de jeu direct, un verrou payé, un chèque-test, une réception répétée et un navigateur fermé. Confirmez un reçu de test ne donne jamais un article réel. Après la publication, vérifiez la page de détails publics et la liste des jeux du créateur. Si les administrateurs suppriment un jeu, utilisez les contacts de support ci-dessous. La création d'un autre projet ne peut pas restaurer ses autorisations.

support@cenaca.com · https://t.me/CenacaGamer

Demandez dans notre groupe Telegram d'abord, y compris pour les questions de commande, de compte et de confidentialité. Partagez les informations personnelles et les détails de la commande en privé.

## Exemples et outils

https://game.cenaca.com/developer/publisher.mjs

https://game.cenaca.com/developer/publish-example.mjs

https://game.cenaca.com/developer/sdk.mjs

https://game.cenaca.com/developer/gateway.mjs

https://game.cenaca.com/developer/gateway-nginx.conf

https://game.cenaca.com/developer/example.mjs

https://game.cenaca.com/developer/manifest.json
