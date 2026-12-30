# Kayjang — analyse de la valeur SaaS

*Rédigée le 9 décembre 2026, à partir du code et du contenu du dépôt. Les chiffres de marché et de
prix marqués « à vérifier » viennent de sources publiques non officielles et doivent être confirmés
avant de servir à une décision.*

## 1. En une phrase

Kayjang a déjà ce qui coûte le plus cher à produire (un programme complet 3ème → Terminale, aligné sur les
séries sénégalaises, avec exercices corrigés, quiz et un tuteur IA en français) ; il lui manquait ce qui
transforme un site en produit payant : des comptes, un quota fiable, un paiement local et un contenu dont
on peut garantir l'exactitude et l'origine.

## 2. Ce qui a de la valeur

| Atout | Pourquoi c'est vendable |
|---|---|
| **Couverture du programme** : 770 chapitres, 1 550 exercices, 3 080 questions de quiz, 10 matières, 4 niveaux, séries L/S1–S5 | Un élève trouve *son* programme, pas un programme français approximatif. La différenciation par série (S1/S3 vs S2/S4/S5 vs L) est rare et coûteuse à refaire. |
| **Annales BFEM/BAC 2021–2026** (78 chapitres) | C'est ce que les élèves cherchent en priorité avant l'examen ; forte intention d'achat en février–juillet. |
| **Tuteur IA contextualisé** (4 modes, correction sur photo, indices progressifs) | La correction d'un exercice photographié remplace une partie du « cours de renforcement » payant. C'est la fonction qui justifie un abonnement récurrent. |
| **PWA légère, hors ligne partiel** | Adaptée aux téléphones Android d'entrée de gamme et aux forfaits data limités. |
| **Garde-fous IA déjà écrits** (validation zod, filtres de sécurité, pas de données personnelles envoyées, journaux anonymisés, tests unitaires) | Réduit le risque réputationnel auprès des parents et des établissements. |

## 3. Ce qui bloquait la vente (constat avant les travaux)

1. **Pas de compte élève** : progression et notes en `localStorage`, perdues au changement de téléphone ;
   impossible d'attacher un abonnement à une personne.
2. **Quota IA en mémoire** : remis à zéro à chaque démarrage d'instance et contourné en effaçant le
   cookie. Sur un fournisseur payant, c'est une fuite d'argent directe.
3. **Aucun paiement**, aucune notion d'offre, aucun contrôle d'accès.
4. **Identifiants admin et secrets par défaut** dans le code (`auteur@jang.sn` / `jang-demo-2026`) :
   tout déploiement oublié donnait l'espace auteur à n'importe qui.
5. **7,3 Mo de contenu envoyés au navigateur à chaque premier chargement** : le layout racine passait au
   client *tous* les exercices avec leurs énoncés (1,6 Mo) et leurs corrigés (4,2 Mo). C'est à la fois un
   problème de coût data pour l'élève (chaque visite coûte des mégaoctets de forfait) et une fuite
   totale de tout contenu qu'on voudrait réserver aux abonnés.
6. **Éditeur admin qui écrit sur le disque** : inutilisable sur un hébergement serverless.
7. **Supabase décrit mais non branché**, et la politique RLS de `ai_usage` laissait l'élève écrire son
   propre compteur (il aurait pu remettre son quota à zéro).

## 4. Le marché (ordres de grandeur, à vérifier)

- **Volume** : le BAC et le BFEM réunissent chacun de l'ordre de 150 000 candidats par an au Sénégal
  (à confirmer auprès de l'Office du BAC et de la DEXCO). En comptant les classes sans examen
  (2nde, 1ère), la cible scolarisée dépasse le demi-million d'élèves.
- **Concurrence gratuite** : sites de cours et d'annales (samacours, officedubac…), chaînes YouTube,
  groupes WhatsApp de classe. Le contenu brut est donc **gratuit ailleurs** : on ne fait pas payer le
  cours, on fait payer **la correction personnalisée, la progression et le gain de temps**.
- **Concurrence payante** : cours de renforcement et répétiteurs à domicile, souvent plusieurs milliers à
  plusieurs dizaines de milliers de FCFA par mois. Un abonnement à 1 500 FCFA est un complément très
  accessible, pas un substitut complet.
- **Moyens de paiement** : le mobile money domine (Wave en tête, puis Orange Money et Free Money). Les
  cartes bancaires sont marginales chez les élèves et les parents. Wave ne propose pas de prélèvement
  automatique côté client : un « abonnement mensuel » est en pratique **un pass de 30 jours prépayé,
  renouvelé manuellement**, avec rappel avant échéance.
- **Saisonnalité forte** : l'intention d'achat culmine de février à juillet (examens blancs puis
  examens). Prévoir une offre « pass examen » et ne pas juger le produit sur les ventes d'octobre.

## 5. Offre recommandée

| Offre | Prix | Contenu |
|---|---|---|
| **Compte gratuit** | 0 | Cours, résumés, formules, quiz, énoncés et indices de son niveau et de sa série ; corrigé du premier exercice de chaque chapitre ; sauvegarde de la progression et des notes ; 5 messages IA/jour. |
| **Premium 30 jours** | **1 500 FCFA** | Tous les corrigés, annales comprises ; 30 messages IA/jour, plafonnés à 600/mois. |
| **Premium 90 jours** | **4 000 FCFA** | Idem, pour la période d'examens. |

Décision du 30 décembre 2026 : **apprendre gratuitement, s'entraîner avec Premium**, sans mode invité.

Une photo d'exercice compte pour 3 messages : c'est la fonction la plus coûteuse et la plus utile.
Tous ces paramètres sont dans `src/lib/billing/plans.ts` et surchargeables par variables d'environnement.

**Pourquoi 1 500 FCFA** : moins qu'un forfait data hebdomadaire courant, payable en une transaction Wave,
et assez pour couvrir le coût IA si le plafond mensuel est tenu (voir ci-dessous). Tester 1 000 et
2 000 FCFA dès qu'il y a du trafic.

## 6. Économie unitaire de l'IA

Le « Gemini modifié » est un prompt système + un extrait du cours injecté + des réglages : il n'y a pas de
coût d'entraînement, seulement un coût par message.

Hypothèses par message : ~3 000 à 8 000 jetons en entrée (prompt système, extrait de cours de 4 000
caractères, historique) et ~600 à 1 200 en sortie.

Les grilles publiques Gemini Flash trouvées sont contradictoires (de l'ordre de 0,75 $ / 3,75 $ par million
de jetons entrée/sortie en tarif d'introduction jusqu'au 31/12/2026, avec des hausses annoncées en 2027 —
**à vérifier sur la page tarifaire officielle avant de fixer les quotas**). Avec ces ordres de grandeur :

| | Coût / message | 300 messages / mois |
|---|---|---|
| Hypothèse basse (tarif d'intro, message court) | ≈ 0,005 $ ≈ 3 FCFA | ≈ 900 FCFA |
| Hypothèse haute (tarifs 2027 ×2, historique long) | ≈ 0,015 $ ≈ 9 FCFA | ≈ 2 700 FCFA |

Conséquences :

- Le quota historique de **30 messages/jour sans plafond mensuel** pouvait coûter plus que l'abonnement
  pour un élève assidu. D’où un plafond mensuel (300 au départ, 600 aujourd’hui) et le passage par défaut au modèle *lite* pour les
  questions courtes (déjà prévu dans `selectProfile`).
- L'usage réel moyen est en général bien inférieur au plafond ; le coût moyen attendu est de l'ordre de
  quelques centaines de FCFA par abonné. **Mesurer** : les journaux `ai` contiennent déjà les jetons
  entrée/sortie par appel.
- La version gratuite de l'API Gemini n'est pas utilisable en production (limites de débit, et données
  potentiellement utilisées par Google pour améliorer ses produits). Passer en facturation avant
  d'ouvrir au public.

Seuil de rentabilité indicatif (hébergement + Supabase + domaine ≈ 50 000 à 100 000 FCFA/mois au
démarrage, à affiner) : **≈ 60 à 100 abonnés payants** à 1 500 FCFA avec un coût IA moyen de 300 FCFA.

## 7. Risques à traiter avant d'encaisser

1. **Exactitude** — le contenu a été produit en masse. Un chapitre relu (Terminale maths, suites) est
   correct ; le reste ne l'est pas. Faire payer pour un corrigé faux détruit la confiance plus vite que
   n'importe quel bug. Priorité : relecture humaine des maths et de la physique-chimie de Terminale et de
   3ème (années d'examen), en commençant par les annales et le premier exercice de chaque chapitre (vitrine).
2. **Origine des textes** — 725 chapitres citent `samacours.com` comme `source:`. Pour les chapitres de
   cours, il s'agit du **référentiel** (titres, ordre, objectifs), qui relève du programme officiel : risque
   faible. Pour les **78 chapitres d'annales**, la source citée est la page du corrigé : il faut vérifier
   que les corrigés sont une rédaction propre et non une reprise. Les sujets officiels d'examen sont en
   principe réutilisables ; les corrigés d'un tiers ne le sont pas.
3. **Textes attribués** — certains sujets « d'après BAC » contiennent un texte rédigé pour l'occasion avec
   une mention « Après Amadou Hampâté Bâ… ». Un élève peut le citer comme une vraie citation. Remplacer
   par « texte rédigé pour l'entraînement, inspiré de… » ou par le vrai texte avec sa référence.
4. **Doublons apparents** — les titres répétés en Terminale sont **des variantes par série**
   (ex. `nombres-complexes` pour S2/S4/S5 et deux chapitres de complexes pour S1/S3), ce qui est voulu.
   L'audit (`npm run content:audit`) ne trouve **aucun texte de cours dupliqué** (similarité ≤ 2 %
   entre chapitres aux titres proches) ; il liste 45 paires de titres voisins pour une même série,
   presque toutes complémentaires (ex. « dipôle RC » / « dipôle RL »). Seuls cas à arbitrer à la
   relecture : `terminale/maths/derivation` et `fonctions-numeriques-derivation-…` pour S1/S3, et
   `terminale/svt/reponse-immunitaire` / `aides-a-la-reponse-immunitaire` pour S2/S4/S5.
5. **Données de mineurs** — beaucoup d'élèves de 3ème ont moins de 15 ans. Collecter le strict minimum
   (e-mail ou téléphone, prénom), pas de date de naissance, mentions légales et politique de
   confidentialité conformes à la loi sénégalaise sur les données personnelles (CDP).
6. **Dépendance à un seul fournisseur IA** — l'interface `AiProvider` permet déjà d'en changer.

## 8. Ce qui a été fait dans ce dépôt

Voir la section « Passage en SaaS » du README pour le détail technique et la mise en production.

- Production *fail-closed* : l'application refuse de démarrer sans secrets réels ; plus aucun identifiant
  admin par défaut.
- Comptes élèves par code envoyé par e-mail (Supabase Auth), Google ou Apple ; compte gratuit obligatoire.
- Un compte = un niveau et une série, choisis à l'ouverture et définitifs (appliqué par le serveur).
- Téléphone partagé : les données de chaque élève restent séparées.
- Synchronisation progression / notes / profil entre appareils.
- Quota IA en base, atomique, journalier + mensuel, par compte.
- Offres et droits d'accès vérifiés côté serveur ; corrigés Premium jamais envoyés au navigateur
  d'un non-abonné.
- Paiement Wave (Checkout API + webhook signé + rapprochement), pass prépayé de 30 ou 90 jours.
- Index de contenu allégé : le premier chargement passe de ~7,3 Mo à ~1,1 Mo de données (−85 %, avant compression).
- Outil d'audit de contenu (doublons réels par série, texte quasi identique, coquilles connues,
  textes attribués) et premières corrections : 2 formules qui cassaient l'affichage (2nde maths,
  Terminale économie), 7 coquilles, et 7 sujets d'annales dont le texte « inventé » est désormais
  présenté comme texte d'entraînement et non comme une citation d'auteur.

## 9. Prochaines étapes recommandées (dans l'ordre)

1. Créer le projet Supabase, exécuter `supabase/schema.sql`, configurer l'envoi d'e-mails (SMTP).
2. Ouvrir un compte Wave Business, créer la clé API et le webhook (secret de signature).
3. Relecture humaine des premiers exercices corrigés et des annales (vitrine payante).
4. Mentions légales, CGV, politique de confidentialité.
5. Lancer en bêta auprès de 2–3 classes de Terminale, mesurer : conversion gratuit → premium, messages IA
   par abonné, coût réel par abonné, chapitres les plus consultés.
6. Ensuite seulement : Orange Money / Free Money (via un agrégateur), offre établissements (licence par
   classe), parrainage, rappels de renouvellement par WhatsApp/SMS.
