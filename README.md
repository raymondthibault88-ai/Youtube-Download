# YouTube Downloader V5.1.8

Application Electron 44 + React 19 pour télécharger une vidéo YouTube ou convertir un fichier local en MP4 H.264/AAC compatible QuickTime et Dartfish.

## Maintenance V5.1.8

Cette version intègre Electron 44.13.4 et yt-dlp 2026.12.12. Elle met à jour les dépendances de l’interface et corrige des alertes de sécurité dans les bibliothèques de mise à jour et de compilation. FFmpeg reste en version 9.0.2.

## Maintenance V5.1.3

Le décodage Quick Sync est étendu aux sources AV1 SDR 8 bits 4:2:0 d'au moins 2160 lignes, à résolution constante. Sur le PC Intel de validation, trois essais par moteur donnent une médiane de 37,4 à 12,7 secondes pour un extrait réel 4K à 60 images/s, et de 17,1 à 4,6 secondes pour une source synthétique 4K. Ces mesures ne prédisent pas le gain sur un autre ordinateur. Les profils, les débits et les réglages restent identiques ; les images avant encodage et l'audio sont identiques, et la qualité finale respecte les seuils VMAF/SSIM ci-dessous. Les sorties H.264 ne sont pas nécessairement identiques pixel par pixel.

VP9 conserve le décodage CPU : les essais matériels n'ont pas montré de gain suffisamment régulier, et un cas 1080p dépassait le seuil SSIM. H.264/HEVC, le redimensionnement, les autres GPU et les reprises en cas d'échec conservent leurs parcours existants.

L'audit corrige aussi la publication des fichiers pour préserver un homonyme apparu pendant l'export, l'analyse des métadonnées qui pouvaient être confondues avec les flux vidéo, ainsi que les notifications et le démarrage des tâches à la fermeture d'une fenêtre. Les noms simples et leur numérotation restent inchangés. La publication utilise un lien physique exclusif lorsque le volume le permet ; sur FAT ou certains partages réseau, une copie exclusive protège les fichiers présents au prix d'entrées/sorties supplémentaires.

La validation comprend 122 tests unitaires, 18 parcours UI, des comparaisons de qualité sur toutes les images et un test réel Electron sous Windows avec conversions H.264 1080p/4K, VP9 4K et AV1 4K synthétique et réel. L'interface, les réglages, les profils et la sélection audio sont conservés.

## Maintenance V5.1.2

Cette version actualise les bibliothèques et yt-dlp, supprime un lancement de processus inutile pendant la préparation des outils et diffère le chargement du module de mise à jour jusqu'au premier contrôle. Elle corrige aussi la reprise des préparations d'analyse annulées ou échouées et l'expiration du cache de l'interface. Base UI, les formats, les réglages de conversion et la sélection audio sont conservés.

La validation comprend 89 tests unitaires, 18 parcours UI, un test réel Electron sous Windows et des comparaisons 1080p/4K avec identité des images décodées et de l'audio avant/après. Les mesures locales ne démontrent pas de gain stable de conversion ni de débit Internet.

## Interface V5.1

L’interface s’adresse au grand public : deux espaces « Télécharger » et « Convertir / compresser », une action principale visible, les réglages essentiels au premier plan et les détails techniques accessibles à la demande. Les primitives Base UI gèrent les onglets, les choix, les accordéons, les dialogues et la progression. L’identité visuelle utilise Manrope en local, une palette rouge YouTube/blanc/anthracite et des icônes Lucide. Le logo d’origine est conservé dans l’interface, le favicon et les icônes natives. Le rouge des boutons est assombri pour le contraste du texte ; le vert est réservé aux confirmations de réussite. L’interface conserve uniquement les libellés et les informations utiles, sans slogans.

Les formats, les profils, les règles d’export, le choix du dossier et le moteur yt-dlp/FFmpeg sont conservés. Les annulations ont un état dédié ; une seule tâche peut être lancée à la fois. La navigation clavier, le focus, les annonces de statut, le contraste et la préférence de réduction des animations font partie de l’interface.

Un panneau unique regroupe la source et les réglages. Le dossier, le résumé MP4 et l’action sont réunis dans une barre d’export fixée en bas de la fenêtre ; la progression et l’annulation restent visibles au-dessus pendant le défilement. Les profils se présentent sur une ligne sur ordinateur. La fenêtre démarre en 1040 × 720 et la mise en page s’adapte aux fenêtres plus petites.

Les fichiers exportés gardent le titre de la vidéo ou le nom du fichier source, avec l’extension `.mp4`. Aucun identifiant YouTube ni suffixe technique n’est ajouté. Si le nom existe déjà, un numéro est ajouté, par exemple `Mes vacances (2).mp4`, pour conserver les fichiers présents et l’original.

La conversion présente deux objectifs : « Convertir en MP4 » utilise le profil `fast` existant ; « Compresser » propose les profils `balanced` (modérée) et `compact` (forte). Un sélecteur compact et des choix en ligne regroupent les réglages dans un seul panneau, comme les qualités de téléchargement. Le défaut reste `fast` à définition constante. La comparaison Avant / Après estimé montre le poids prévu et son écart avec l’original, y compris si le résultat estimé est plus volumineux. Le choix de définition reste indépendant de la compression : « Originale » conserve les dimensions, sans promettre un encodage sans perte. Ces libellés ne changent ni le moteur, ni les débits, ni les formats transmis aux IPC.

## Fonctionnalités

- analyse des formats YouTube avec yt-dlp ;
- téléchargement et fusion audio/vidéo avec `faststart` ;
- réencodage automatique des codecs incompatibles en H.264/AAC ;
- conversion locale à la résolution d’origine ou en 2160p, 1440p, 1080p, 720p ou 480p ;
- estimation de la taille avant conversion ;
- profils Rapide, Équilibré et Plus léger ;
- accélération VideoToolbox, NVENC, Quick Sync ou AMF après vérification, avec reprise sur libx264 en cas d’échec matériel ;
- décodage Quick Sync des sources H.264/HEVC SDR 8 bits compatibles et des sources AV1 SDR 8 bits à partir de 2160 lignes, à résolution constante, avec conservation des images sur le GPU ; le redimensionnement conserve le parcours CPU d’origine ;
- progression, vitesse, temps restant, annulation et accès au fichier terminé ;
- protection du fichier original et arrêt des processus au départ de l’application.

## Développement

Les conventions, les hooks Git et les responsabilités des modules sont décrits dans [CONTRIBUTING.md](CONTRIBUTING.md).

L’[audit de maintenance](docs/maintainability-audit.md) détaille les corrections de structure, de typage et de conventions, ainsi que leur validation.

Prérequis : Node.js 22.13 ou supérieur dans la branche 22, ou Node.js 24 et supérieur, avec npm. Node.js 24 est utilisé par la CI et recommandé pour le développement.

```bash
npm ci
npm run setup:desktop
npm run dev
```

`setup:desktop` installe le runtime d’Electron 44. `npm ci` prépare FFmpeg 9.0.2 avec la commande `tar` du système. Les scripts d’installation sont nécessaires pour exécuter l’application.

## Vérification

```bash
npx playwright install chromium
npm run verify
npm run test:desktop
```

`verify` exécute ESLint, TypeScript, les tests unitaires, le contrôle du contrat preload/IPC, le build et les parcours UI Playwright. Ceux-ci utilisent un bridge de test et des médias synthétiques ; ils vérifient les paramètres transmis, les changements de lien pendant l’analyse, l’annulation, les erreurs, le clavier, les différentes tailles de fenêtre et l’accessibilité avec axe. Un test lance aussi Vite pour vérifier les styles, les polices et la connexion de rechargement en développement sous CSP. Les balises injectées par Vite reçoivent un nonce aléatoire au démarrage du serveur ; les exécutables conservent leur politique stricte, sans autorisation des styles en ligne.

`test:desktop` lance la véritable application Electron et génère une petite vidéo de test. Il vérifie les styles, les IPC sous `file:`, le presse-papiers, les noms accentués émis par le véritable yt-dlp hors réseau, les conversions FFmpeg en 480p avec la compression forte et la conversion rapide, le décodage intégral des résultats et la conservation de l’original et du premier export. Le bouton d’accès au fichier passe par le véritable IPC ; seul l’appel final à l’Explorateur est intercepté pour éviter d’ouvrir des fenêtres pendant le test. Les résultats sont écrits dans `test-results/desktop/`. Fermer une autre instance de l’application avant ce test, ou définir `V5_TEST_USER_DATA_DIR` avec un dossier de profil isolé. `V5_EXECUTABLE` permet de cibler l’exécutable empaqueté et `V5_ARTIFACT_DIR` de choisir le dossier des résultats.

### Conversion : performances et qualité

Les profils, les débits, les préréglages des encodeurs, l’AAC à 160 kbit/s et le MP4 H.264 restent identiques. Pour Quick Sync, les sources H.264/HEVC SDR 8 bits en 4:2:0 peuvent être décodées par le GPU à résolution constante : les images restent en mémoire graphique jusqu’à l’encodage. Le même parcours sélectionne explicitement `av1_qsv` pour l'AV1 à partir de 2160 lignes. VP9 reste décodé par le CPU. En réduction de résolution, le décodage et le filtre `scale` CPU d’origine sont conservés : un filtre GPU différent peut changer la netteté et les détails, et un aller-retour GPU/CPU a ralenti les essais 4K vers 1080p. Le profil Plus léger conserve libx264. Les sources HDR, 10 bits, entrelacées, avec rotation ou d’un autre format suivent le parcours existant.

Si le nouveau parcours échoue, la conversion réessaie avec le décodage CPU et le même encodeur matériel ; si celui-ci échoue aussi, elle utilise libx264. L’annulation ne déclenche aucune reprise. Les fichiers temporaires sont nettoyés et la progression ne recule pas.

`npm run test:conversion` compare le moteur courant avec une copie du moteur avant modification. Définir `V5_BENCHMARK_BASELINE` avec le chemin absolu de cette copie de `electron/services/media.cjs`, en conservant tout `electron/services/` et `shared/` à la même position relative pour inclure les sous-modules du moteur. `V5_BASELINE_FFMPEG_PATH` permet d'utiliser le binaire FFmpeg de référence ; sans cette variable, les deux moteurs utilisent le binaire courant. Le rapport conserve les chemins, versions et empreintes des binaires et des modules comparés. `V5_BENCHMARK_DIR` choisit le dossier des sources, exports et rapports ; le défaut est `test-results/conversion/`.

Le benchmark crée des sources synthétiques animées avec audio, de 30 secondes à 30 images/s en 1920×1080 et 3840×2160, ainsi que des sources HEVC, VP9 et AV1 de 8 secondes. Il compare les trois profils, la conservation de résolution et la réduction 4K vers 1080p. Les cas Rapide sont répétés trois fois avec ordre avant/après alterné ; la médiane inclut l’encodage, l’écriture et `faststart`, mais sépare la détection initiale de l’encodeur. `V5_BENCHMARK_SECONDS` et `V5_BENCHMARK_REPETITIONS` permettent d’adapter la durée et les répétitions. `node scripts/benchmark-conversion.cjs prepare` génère seulement les sources. `V5_BENCHMARK_REAL_AV1_SOURCE` ajoute un fichier AV1 réel au cas `4K-av1-real-fast`, sans réencodage préalable ni cadence imposée.

Chaque sortie est entièrement décodée. Le benchmark vérifie le nombre d’images, la résolution, le codec, les originaux, les noms simples, la progression et l’identité de l’audio décodé. Il compare également les empreintes de toutes les images avant encodage entre les décodages CPU et Quick Sync. Si les images finales décodées sont strictement identiques, cette comparaison exacte établit l’absence de changement de qualité. Sinon, les métriques VMAF, SSIM et PSNR portent sur toutes les images, avec le modèle VMAF 4K pour les sorties 4K. Le seuil de non-régression tolère uniquement de faibles variations des encodages avec contrôle de débit : au maximum 0,05 point VMAF sur 100 et 0,0001 SSIM. `V5_BENCHMARK_CASES` permet de sélectionner des cas par identifiant, séparés par des virgules. Les résultats synthétiques ne garantissent pas la même accélération sur tous les médias ou tous les ordinateurs.

Le nombre d'images attendu provient d'un décodage intégral de la source, y compris pour les vidéos à 60 images/s. Couleurs, cadence et rapport de pixels sont contrôlés. Une métrique peut être réutilisée uniquement pour un MP4 entier de même SHA256, avec la même source, le même binaire de mesure, le même modèle et les mêmes paramètres ; chaque export conserve ses propres contrôles de décodage, d'images et d'audio.

Pour rejouer les conversions H.264 1080p et 4K dans la véritable interface Electron, définir `V5_LARGE_FIXTURES_DIR` avec le dossier `sources/` du benchmark avant `npm run test:desktop`. `V5_CODEC_FIXTURES_DIR` ajoute les sources VP9 et AV1 4K du même dossier ; `V5_REAL_AV1_SOURCE` ajoute le chemin absolu d'un extrait AV1 réel 4K. La petite source native contient aussi des métadonnées trompeuses pour vérifier qu'elles ne remplacent pas les vrais flux. Le même test peut cibler l’application Windows empaquetée avec `V5_EXECUTABLE`.

### Téléchargement : performances et qualité

Les informations complètes de yt-dlp restent dans le processus principal pendant dix minutes au maximum et sont réutilisées au téléchargement. L’analyse rapide affiche les premières qualités disponibles. L’analyse standard tourne en parallèle et complète cette liste dès qu’elle se termine. La préparation du téléchargement conserve le format choisi et les pistes audio de l’analyse standard, qui peuvent différer entre clients (stéréo ou 5.1). Si cette préparation est encore en cours au clic, le téléchargement l’attend. L’annulation l’interrompt. Si les métadonnées manquent, si le format n’y figure pas, si les liens expirent ou pour un direct, le téléchargement reprend l’extraction habituelle. Les métadonnées temporaires sont supprimées avec les fichiers de travail. Une erreur de lien périmé peut déclencher une reprise avec une progression continue.

Les transferts fragmentés DASH/HLS utilisent huit fragments simultanés, après comparaison avec quatre en 1080p et 4K. Cette option ne parallélise pas un flux HTTPS ordinaire. Les liens de transport peuvent être repris du client d’analyse uniquement pour un même identifiant de format, les mêmes codecs, dimensions, cadence, langue et canaux audio ; l’inventaire et le classement audio du moteur précédent sont conservés. Les cas qui nécessitent une nouvelle session YouTube reprennent l’extraction habituelle.

Une vidéo déjà en H.264 SDR 8 bits 4:2:0 avec son AAC peut être placée dans un MP4 par copie des flux, même si son conteneur initial diffère. Les codecs incompatibles conservent la conversion précédente et ses réglages. Un échec de cette copie reprend la conversion normale ; une annulation reste une annulation.

`npm run test:download` compare le moteur actuel à une copie du moteur précédent, avec le véritable yt-dlp et FFmpeg. Définir `V5_DOWNLOAD_BASELINE` avec le chemin de la copie de `electron/services/youtube.cjs`, en conservant tout `electron/services/` et `shared/` à la même position relative ; définir `V5_YTDLP_PATH` avec le chemin du binaire vérifié. `V5_DOWNLOAD_DIR` choisit les artefacts. `V5_DOWNLOAD_SOURCE_DIR` permet de réutiliser les vidéos 1080p/4K du benchmark de conversion ; sinon des sources animées avec audio sont créées.

Le banc local sert les mêmes médias fragmentés avec une latence et un débit par connexion contrôlés. Il compare trois fois le moteur précédent, le cache avec quatre fragments et le cache avec huit fragments, en alternant l’ordre. Il vérifie les empreintes de tous les paquets vidéo et audio, le décodage intégral des premières sorties, les dimensions, la durée, les originaux et l’annulation réelle. Les cas de conteneur compatible comparent séparément la conversion et la copie des flux. Les résultats locaux ne prédisent pas le débit de YouTube ; les essais réseau réels doivent préciser leur vidéo, leurs formats et distinguer l’analyse, le transfert et la conversion éventuelle.

Pour comparer la V5.1.1 actuelle avec une maintenance de ses dépendances, définir `V5_DOWNLOAD_COMPARE_CURRENT=1` : les deux côtés conservent leurs réglages réels de fragments. `V5_BASELINE_YTDLP_PATH` permet d'utiliser l'ancien yt-dlp, tandis que `V5_YTDLP_PATH` désigne le nouveau. Les empreintes des deux moteurs et binaires sont incluses dans le rapport. Ce mode évite d'attribuer une seconde fois à la maintenance le passage historique de quatre à huit fragments.

`V5_DOWNLOAD_RESUME` peut désigner un rapport interrompu pour reprendre ses cas terminés. La reprise exige les mêmes empreintes de moteurs, sous-modules, configurations, sources et binaires, les mêmes répétitions et conditions de mesure, ainsi que des essais complets avec qualité validée. Les anciens rapports sans ces informations sont refusés afin de ne pas attribuer des résultats historiques à un nouveau moteur.

Pour ajouter un téléchargement réseau 1080p au test de la véritable application Windows, définir `V5_YOUTUBE_SMOKE_URL` avec une vidéo YouTube publique disposant d’un format H.264 1080p, puis lancer `test:desktop`. Le test utilise les IPC et le moteur réels et enregistre les empreintes des paquets audio/vidéo ; il reste désactivé par défaut pour les vérifications hors réseau.

Sur une machine Linux de CI, installer les dépendances système avec `npx playwright install --with-deps chromium`. Les tests UI ne valident pas un téléchargement réseau réel : celui-ci dépend aussi des restrictions de YouTube et de la version de yt-dlp.

### Démarrage et maintenance des dépendances

Le module de mise à jour est chargé au premier contrôle, huit secondes après le démarrage ou à la demande depuis « À propos ». Il n'est pas chargé dans les builds de développement. Après vérification SHA256 du binaire yt-dlp épinglé, sa version est connue sans lancer un processus supplémentaire. Les contrôles d'intégrité et la vérification FFmpeg sont conservés.

Réutiliser le même résultat en cache dans l'interface ne renouvelle plus son délai d'expiration. Le moteur contrôle également l'âge de ses propres métadonnées avant chaque téléchargement. Une préparation de téléchargement annulée ou échouée peut reprendre lorsque la vidéo est analysée de nouveau ; une préparation périmée ne retarde plus une extraction fraîche. Les formats, la sélection audio et les réglages de conversion restent identiques.

`npm run test:startup` mesure cinq lancements instrumentés de la véritable application Electron, dans un profil de test isolé, avec les outils déjà en cache. Définir `V5_YTDLP_PATH` avec le binaire vérifié attendu par le code testé ; `V5_STARTUP_APP_DIR` cible une copie de référence, `V5_STARTUP_DIR` choisit les rapports et `V5_STARTUP_REPETITIONS` adapte les répétitions. Chaque copie doit disposer de son build `dist/` et de dépendances compatibles. Les médianes portent sur les lancements suivant le premier ; le rapport distingue l'interface disponible et les outils prêts. Ce test inclut la surcharge de Playwright et ne mesure ni un cache système froid ni l'installateur.

## Distribution

```bash
npm run dist:mac
npm run dist:win
```

Les artefacts sont générés dans `release/`. Windows produit un exécutable portable et un installateur `Setup` aux noms distincts. Le paquet conserve les langues française et anglaise. Les avis des paquets installés sont collectés avant chaque build dans `licenses/` et inclus dans l’application.

Les exécutables Windows locaux sont non signés en l’absence de certificat de distribution configuré. La publication publique et la signature nécessitent les identifiants du propriétaire du produit.

### Mises à jour depuis GitHub

L’application distribuée recherche une nouvelle version stable huit secondes après le démarrage. « À propos » permet aussi de vérifier à la demande. Une indication apparaît dans l’en-tête lorsqu’une version est disponible. Les erreurs réseau restent dans ce panneau et ne bloquent pas les téléchargements ou conversions.

Avec l’installateur Windows `Setup`, l’utilisateur télécharge la mise à jour puis choisit « Redémarrer et installer ». Les fichiers sont vérifiés par `electron-updater` ; l’installation est bloquée pendant un traitement et ne se déclenche pas à la fermeture ordinaire de l’application. La version portable et les builds macOS sans signature Developer ID proposent la nouvelle version sur la page GitHub. Les builds de développement ne recherchent pas de mise à jour.

Les Releases du dépôt `raymondthibault88-ai/Youtube-Download` doivent être accessibles publiquement. Aucun jeton GitHub n’est embarqué dans l’application. Le code hébergé sur GitHub ne suffit pas : chaque version doit inclure l’installateur et `latest.yml` sur Windows, le ZIP/DMG et `latest-mac.yml` sur macOS, ainsi que les fichiers `.blockmap` générés. La configuration `build.publish` produit ces métadonnées, même avec `--publish never`.

Pour préparer une version :

1. Mettre à jour `version` dans `package.json` et `package-lock.json` (`npm version patch --no-git-tag-version`, par exemple).
2. Commiter les changements puis pousser le commit et son tag, par exemple `v5.0.1` pour la version `5.0.1`.
3. Le workflow `Release` vérifie l’application et construit Windows x64 (Setup et portable), macOS Intel x64 et macOS Apple Silicon arm64 (DMG et ZIP). Les paquets Mac sont signés avec Developer ID et notariés. Il vérifie les tailles et empreintes des fichiers, puis fusionne les deux catalogues Mac avant de créer un **brouillon** de release contenant tous les artefacts. Une version déjà publiée ne peut pas être remplacée par ce workflow.
4. Vérifier les exécutables puis publier le brouillon dans GitHub Releases. Seules les versions stables publiées sont proposées aux utilisateurs.

Les anciens exécutables sans ce système doivent être remplacés une première fois par une version qui l’intègre. Les prochaines versions pourront ensuite être installées depuis l’application.

La construction locale (`dist`, `dist:win`, `dist:mac`) ne publie rien. Le workflow utilise uniquement le `GITHUB_TOKEN` fourni par GitHub Actions pour créer le brouillon. La signature Windows peut être configurée avec les secrets `WIN_CSC_LINK` et `WIN_CSC_KEY_PASSWORD`.

Pour les versions officielles macOS, configurer les secrets `MAC_CSC_LINK` (certificat `.p12` encodé en base64 avec sa clé privée et sa chaîne Apple), `MAC_CSC_KEY_PASSWORD`, `APPLE_ID`, `APPLE_APP_SPECIFIC_PASSWORD` et `APPLE_TEAM_ID`, ainsi que la variable `MAC_SIGNING_IDENTITY` contenant le nom du titulaire et son identifiant d’équipe. Le workflow accepte aussi le préfixe `Developer ID Application: ` et le retire avant de transmettre le nom à electron-builder. Ne jamais enregistrer ces secrets dans Git.

Le workflow exige ces paramètres et définit `MAC_AUTO_UPDATE_REQUIRED=true` : une signature de développement, une mauvaise équipe Apple ou une notarisation refusée bloque la livraison. Le hook `electron/notarize.cjs` effectue la notarisation une seule fois et vérifie le ticket joint à l’application ; `mac.notarize=false` désactive seulement la deuxième notarisation automatique d’electron-builder. Les builds locaux sans identifiants Apple restent disponibles avec signature ad hoc et mise à jour manuelle. Voir la [documentation electron-builder](https://www.electron.build/v26/docs/features/auto-update/).

Pour passer d’une ancienne version Mac ad hoc à la distribution Developer ID, installer manuellement une première version signée depuis le DMG adapté au Mac. Les versions signées suivantes se téléchargent dans l’application puis s’installent avec « Redémarrer et installer ». La vérification de version reste automatique, le téléchargement et le redémarrage restent des actions explicites.

### Signature et notarisation macOS

Le build local utilise une signature ad hoc vérifiable, afin de ne pas sélectionner par erreur un certificat `Apple Development` non distribuable. Pour une distribution publique, fournis explicitement ton identité `Developer ID Application` avec `--config.mac.identity`, puis définis :

- `APPLE_ID`
- `APPLE_APP_SPECIFIC_PASSWORD`
- `APPLE_TEAM_ID`

Sans ces identifiants, un DMG local non notarisé peut être produit sur macOS. Une génération et une vérification sur macOS restent nécessaires pour cette plateforme.

## Correctifs V5

- validation des IPC corrigée pour les chemins Windows, y compris les espaces et accents ;
- collage via le bridge Electron, sans autorisation générale du presse-papiers ;
- encodage UTF-8 explicite de yt-dlp pour retrouver les fichiers aux noms accentués sous Windows ;
- invalidation des formats et rejet des réponses périmées quand le lien change ;
- annulation de l’analyse et arrêt des tâches à la fermeture ;
- verrou de traitement commun aux deux espaces ;
- progression continue entre vidéo, audio, fusion et conversion ;
- reprise logicielle si l’encodage matériel échoue ;
- messages d’erreur compréhensibles, avec détails techniques repliés ;
- dépendances de développement corrigées et logo d’origine conservé.

## Dépendances binaires

- yt-dlp 2026.12.12 est téléchargé au premier lancement sur des hôtes GitHub HTTPS. L’application vérifie son empreinte SHA-256 et affiche la version épinglée.
- FFmpeg 9.0.2 est intégré au paquet pour l’architecture cible. Le script de préparation vérifie les empreintes SHA-256 de l’archive et de l’exécutable. L’application teste l’encodeur matériel avant la conversion et utilise libx264 en secours.

## Légal

Le code du projet est sous licence MIT. Les composants tiers conservent leurs licences, notamment les binaires GPL. Les avis, les sources référencées et les informations de compilation se trouvent dans [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) et `licenses/`. Pour une redistribution publique, conserver ces informations et rendre disponible le code source correspondant aux binaires GPL distribués.

Respecter les droits sur les médias et les conditions des plateformes utilisées.
