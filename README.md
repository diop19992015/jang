# Kayjang — Réviser, réussir le BAC et le BFEM

Application web de révision avec IA intégrée pour les élèves du Sénégal, de la
3ème à la Terminale : 770 chapitres du programme officiel (10 matières, séries
L et S1–S5), 1 550 exercices corrigés, 3 080 questions de quiz, annales BFEM/BAC
2021–2026, fiches imprimables, assistant IA et bloc-notes — pensés d'abord pour
le téléphone.

Modèle SaaS : compte gratuit (tout le cours), pass **Premium** prépayé
(30 ou 90 jours) payé avec Wave. Voir [`docs/analyse-saas.md`](docs/analyse-saas.md)
pour l'analyse de la valeur, l'économie de l'IA et les risques, et
[`docs/audit-contenu.md`](docs/audit-contenu.md) pour l'état du contenu.

> **Contenu à relire avant de vendre** : un chapitre relu (Terminale maths,
> suites) est correct ; le reste n'a pas été vérifié par un enseignant.
> Priorité : premiers exercices corrigés (gratuits) et annales (voir l'analyse, § 7).

---

## Sommaire

1. [Démarrage rapide](#démarrage-rapide)
2. [Variables d'environnement](#variables-denvironnement)
3. [Passage en SaaS : comptes, offres, quota, paiement](#passage-en-saas--comptes-offres-quota-paiement)
4. [Espace administrateur](#espace-administrateur)
5. [Structure du projet](#structure-du-projet)
6. [Écrire un chapitre](#écrire-un-chapitre)
7. [Format des fichiers](#format-des-fichiers)
8. [Base de données Supabase](#base-de-données-supabase)
9. [Déploiement](#déploiement)
10. [Choix techniques](#choix-techniques)
11. [Accessibilité et performance](#accessibilité-et-performance)
12. [Confidentialité](#confidentialité)
13. [Internationalisation](#internationalisation)
14. [Scripts](#scripts)

---

## Démarrage rapide

Prérequis : **Node.js 20.9 ou plus** (Next.js 16), npm.

```bash
# 1. Installer les dépendances
npm install

# 2. Créer le fichier d'environnement
cp .env.example .env.local     # Windows : copy .env.example .env.local

# 3. Lancer le serveur de développement
npm run dev
```

Ouvrir <http://localhost:3000>. Aucune clé n'est nécessaire : l'IA répond en
mode `mock`, les contenus viennent des fichiers Markdown, et les comptes
fonctionnent en mémoire (le code de connexion s'affiche dans la console du
serveur). Pour essayer le parcours d'achat : `PAYMENT_PROVIDER=simulation`.

```bash
npm run build     # build de production
npm run start     # serveur de production
npm run content:check   # valide les fichiers de src/content
```

---

## Variables d'environnement

Copier `.env.example` en `.env.local` ; chaque variable y est commentée.
En développement, tout est optionnel. **En production, l'application refuse de
démarrer** (`src/instrumentation.ts` → `src/lib/env.ts`) si :

- `ADMIN_SECRET`, `AI_SESSION_SECRET` ou `ACCOUNT_SESSION_SECRET` manque, fait
  moins de 32 caractères, ou si deux d'entre eux sont identiques ;
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` (12 caractères minimum) manquent — sauf si
  l'espace administrateur est fermé avec `ADMIN_DISABLED=1` ;
- `AI_PROVIDER=gemini` sans `GEMINI_API_KEY` ;
- Gemini ou un paiement est activé sans Supabase (`SUPABASE_URL`,
  `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`) ;
- `PAYMENT_PROVIDER=wave` sans `WAVE_API_KEY`, `WAVE_WEBHOOK_SECRET` ou
  `APP_URL` en https ; `PAYMENT_PROVIDER=simulation` est interdit.

Il n'existe plus **aucun identifiant ni secret par défaut** dans le code : les
valeurs de repli ne servent qu'en développement.

| Variable | Rôle |
| --- | --- |
| `APP_URL` | URL publique https (retours de paiement et de connexion Google / Apple) |
| `ADMIN_SECRET`, `AI_SESSION_SECRET`, `ACCOUNT_SESSION_SECRET` | Secrets HMAC des cookies auteur, appareil et compte |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `ADMIN_DISABLED` | Espace administrateur |
| `CONTENT_EDITING` | `disk` / `off` ; par défaut, écriture autorisée en développement seulement |
| `AI_PROVIDER`, `GEMINI_API_KEY`, `GEMINI_MODEL`, `GEMINI_MODEL_LITE` | Assistant IA |
| `AI_ESSAI_*`, `AI_GRATUIT_*`, `AI_COUT_PHOTO` | Quotas IA (jour, mois) du compte gratuit et du mode sans comptes ; `AI_PREMIUM_*` pour Premium |
| `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` | Base (comptes, quota, abonnements) |
| `AUTH_SMS`, `AUTH_EMAIL` | `1` pour autoriser la connexion par code SMS ou e-mail (e-mail : SMTP requis) |
| `PAYMENT_PROVIDER`, `WAVE_API_KEY`, `WAVE_WEBHOOK_SECRET` | Paiement |
| `PRIX_PREMIUM_30`, `PRIX_PREMIUM_90`, `PAYWALL` | Offres |

> **Sécurité** : ne préfixez jamais une clé secrète par `NEXT_PUBLIC_`. Les
> secrets, `GEMINI_API_KEY`, `WAVE_*` et `SUPABASE_SERVICE_ROLE_KEY` ne sont lus
> que côté serveur.

---

## Passage en SaaS : comptes, offres, quota, paiement

### Offres (`src/lib/billing/plans.ts`)

| Offre | Accès | IA (jour / mois) |
| --- | --- | --- |
| Compte gratuit | cours, résumés, formules, quiz, énoncés et indices de son niveau et de sa série ; corrigé du premier exercice de chaque chapitre, sauf dans les annales (sujet seul) ; synchronisation entre appareils | 5 / 60 |
| Premium 30 j (1 500 FCFA) ou 90 j (4 000 FCFA) | tous les corrigés, annales comprises | 30 / 600 |

Principe : **apprendre gratuitement, s'entraîner avec Premium**. Il n'y a pas de
mode invité : sans connexion, aucun contenu n'est envoyé. Une photo d'exercice
compte pour 3 messages. Prix et quotas se règlent par variable d'environnement.

Le **paywall** ne s'active que si un moyen de paiement est configuré (sinon
tout reste accessible, comme avant). Il est appliqué **côté serveur** :
`src/lib/content/access.ts` retire les corrigés avant l'envoi au
navigateur ; ils ne sont pas simplement masqués.

### Un compte, un niveau, une série (`src/lib/account/parcours.ts`)

Le niveau et la série se choisissent une seule fois, à l'ouverture du compte
(`POST /api/compte/parcours`), et ne changent plus : la synchronisation ignore
ceux qu'un appareil enverrait. Le serveur ferme tout chapitre d'un autre niveau
ou d'une autre série, même en Premium et même par son adresse directe. En cas
d'erreur ou de passage en classe supérieure, seul l'administrateur peut changer
la classe d'un élève, depuis sa fiche.

La page `/admin/eleves` liste tous les élèves par niveau puis par série, avec
des filtres et une recherche par nom, adresse e-mail, téléphone ou numéro
d'élève (celui de sa page Compte, pour départager deux élèves du même nom). La
fiche `/admin/eleves/<identifiant>` réunit ce que l'application sait de
l'élève ; toute rubrique ajoutée doit être annoncée dans la page de
confidentialité (`src/lib/legal/textes.ts`).

Un téléphone partagé ne mélange pas les élèves (`src/lib/sync/proprietaire.ts`) :
quand un autre compte se connecte, les données locales du précédent sont mises
de côté et lui reviennent à sa prochaine connexion. Chaque envoi annonce son
compte ; le serveur refuse (409) celui d'une page ouverte par un autre élève.

### Comptes (`src/lib/account/`)

Connexion avec Google ou Apple (ci-dessous), ou sans mot de passe : code à 6
chiffres envoyé par Supabase Auth (e-mail si `AUTH_EMAIL=1`, SMS si
`AUTH_SMS=1`). Après vérification, le serveur émet son propre
cookie signé `jang_compte` (60 jours) ; aucun jeton Supabase n'est stocké dans
le navigateur. Envoi et vérification des codes sont limités par IP et par
identifiant.

**Code par e-mail** : l'envoi intégré de Supabase n'écrit qu'aux membres du
projet et interdit de modifier les modèles. Il faut donc d'abord un serveur
SMTP (Resend, Brevo… : Authentication → Emails → SMTP Settings, avec un nom de
domaine vérifié chez le service d'envoi). Ensuite, dans les modèles
**Confirmer l'inscription** (nouvel élève) et **Magic Link** (élève déjà
inscrit), remplacer le lien par le code `{{ .Token }}`, puis mettre
`AUTH_EMAIL=1`. Sans cela, le formulaire e-mail n'est pas affiché.

#### Connexion Google et Apple (`src/lib/account/oauth.ts`)

La page Compte propose **Continuer avec Google** et **Continuer avec Apple**
(compte iCloud), Apple en premier sur iPhone et iPad, puis l'e-mail. Un bouton
n'apparaît que si son fournisseur est activé dans Supabase.
Le flux passe par Supabase Auth en PKCE, côté serveur : `/api/compte/oauth/google`
(ou `apple`) → Google ou Apple → `/api/compte/oauth/retour` → cookie
`jang_compte`. Le profil est créé par le trigger `on_auth_user_created`.
Aucune simulation : sans Supabase configuré (y compris en développement), la
création de compte est fermée et l'application s'ouvre alors sans connexion
(développement local).

Configuration (tableau de bord Supabase, aucune variable à ajouter) :

0. Exécuter `supabase/schema.sql` dans le SQL Editor du projet, puis renseigner
   `SUPABASE_URL`, `SUPABASE_ANON_KEY` et `SUPABASE_SERVICE_ROLE_KEY` dans
   `.env.local` (Project Settings → API) et redémarrer `npm run dev`.
1. **Authentication → URL Configuration → Redirect URLs** : ajouter
   `<APP_URL>/api/compte/oauth/retour` ; pour les essais,
   `http://localhost:3000/api/compte/oauth/retour` et
   `https://*.trycloudflare.com/api/compte/oauth/retour` (le lien du tunnel
   change à chaque relance). En développement, l'adresse de retour suit celle
   de la requête, même si `APP_URL` est définie.
2. **Google** : dans Google Cloud Console → APIs & Services, configurer l'écran
   de consentement (*External* ; tant qu'il est en mode *Testing*, ajouter les
   adresses Gmail des testeurs), puis dans Credentials créer un *OAuth client
   ID* de type *Web application* avec pour URI de redirection autorisée
   `https://<projet>.supabase.co/auth/v1/callback`. Coller le Client ID et le
   Client Secret dans Supabase → Authentication → Providers → Google. Le bouton
   apparaît dans l'application sous 5 minutes (ou au redémarrage).
3. **Apple** (compte Apple Developer payant) : créer un *App ID* avec *Sign in
   with Apple*, puis un *Services ID* rattaché à cet App ID (domaine
   `<projet>.supabase.co`, retour `https://<projet>.supabase.co/auth/v1/callback`)
   et une clé *.p8*, téléchargeable une seule fois (ne jamais la commiter). Avec
   l'outil de la page
   [Login with Apple](https://supabase.com/docs/guides/auth/social-login/auth-apple),
   générer la clé secrète à partir du Team ID, du Services ID, du Key ID et du
   fichier. Dans Supabase → Authentication → Providers → Apple : *Client IDs* =
   Services ID, puis la clé secrète. **Elle expire au bout de 6 mois** : la
   renouveler avant, sinon la connexion Apple s'arrête.

En production, définir `APP_URL` : l'adresse de retour en dépend.

Une fois connecté, progression, notes
(suppressions comprises) et profil sont fusionnés entre appareils
(`src/lib/sync/merge.ts`, côté client **et** côté serveur, pour que deux
téléphones ne s'écrasent pas).

### Quota IA (`src/lib/ai/quota.ts`)

Compteurs en base, consommés atomiquement par la fonction SQL
`consume_ai_quota` : jour + mois par compte ; là où les comptes sont fermés, par appareil + un
plafond journalier par adresse IP hachée (effacer le cookie ne remet plus le
quota à zéro). Une seule réponse à la fois par élève.

### Paiement Wave (`src/lib/billing/`)

1. `POST /api/paiement/checkout` crée le paiement (montant fixé par le serveur)
   puis une session Wave Checkout (`client_reference` = identifiant du paiement),
   et renvoie `wave_launch_url`.
2. Wave appelle `POST /api/paiement/wave` : signature `Wave-Signature`
   vérifiée sur le corps brut (HMAC-SHA256, 5 minutes de tolérance), session
   relue chez Wave, puis `apply_payment` (SQL, idempotent, vérifie montant et
   devise, prolonge le pass depuis sa date de fin).
3. Au retour, la page Compte appelle `GET /api/paiement/statut`, qui rapproche
   aussi le paiement si le webhook est en retard.

Configuration Wave Business : créer une clé API, puis un webhook vers
`<APP_URL>/api/paiement/wave` avec un **signing secret** (`WAVE_WEBHOOK_SECRET`).
Il n'y a pas de prélèvement automatique : le pass se renouvelle à la main.
Orange Money / Free Money : ajouter un fournisseur (agrégateur type PayDunya
ou CinetPay) implémentant `PaymentProvider`.

### Poids des pages

L'index de contenu envoyé à chaque page ne contient plus les énoncés ni les
corrigés (7,3 Mo → 1,1 Mo de JSON, −85 %). Les exercices se chargent à la demande
(`GET /api/exercices?ids=…`), 12 par 12.

---

## Espace administrateur

| URL | Rôle |
| --- | --- |
| `/admin/login` | Connexion |
| `/admin` | Tableau de bord et statistiques de contenu |
| `/admin/contenu` | Liste, recherche et création de chapitres |
| `/admin/contenu/<niveau>/<matiere>/<slug>` | Éditeur Markdown avec aperçu direct |
| `/admin/import` | Import en lot de fichiers `.md` |

**Identifiants** : `ADMIN_EMAIL` / `ADMIN_PASSWORD`. Il n'y a pas de compte par
défaut ; sans ces variables, la connexion est fermée. Cinq échecs par IP
bloquent la connexion 15 minutes. `ADMIN_DISABLED=1` renvoie 404 sur `/admin`.

L'accès est protégé par `src/proxy.ts` (Proxy Next.js 16, runtime Node.js) et
chaque Server Action revérifie la session : un cookie signé HMAC-SHA256, valable
8 heures, `httpOnly` et `SameSite=Lax`.

**Écriture sur le disque.** L'éditeur écrit dans `src/content/` : c'est un outil
local. Flux recommandé : éditer avec `npm run dev`, vérifier
(`npm run content:check`, `npm run content:audit`), commiter, redéployer. En
production ou sur Vercel, toute écriture est refusée avec un message explicite,
sauf `CONTENT_EDITING=disk` (conteneur avec volume inscriptible sur
`src/content`).

---

## Structure du projet

```text
src/
├─ app/
│  ├─ (app)/                 # Pages avec barre latérale et navigation
│  │  ├─ tableau-de-bord/
│  │  ├─ cours/
│  │  ├─ resumes/
│  │  ├─ exercices/
│  │  ├─ notes/
│  │  ├─ reglages/
│  │  ├─ matiere/[niveau]/[matiere]/
│  │  └─ chapitre/[niveau]/[matiere]/[slug]/
│  ├─ admin/                 # Espace administrateur (hors shell élève)
│  ├─ api/ai/                # chat (flux), session anonyme, feedback
│  ├─ resumes/…/[slug]/      # Fiche imprimable (pleine page)
│  ├─ commencer/             # Premier lancement
│  ├─ layout.tsx             # Polices, providers, thème
│  ├─ manifest.ts            # Manifeste PWA
│  └─ globals.css            # Design system
├─ components/
│  ├─ ai/ notes/ chapter/   # Panneaux et vues
│  ├─ admin/                 # Éditeur, import, connexion
│  ├─ effects/               # Reveal, compteurs, Lenis
│  ├─ markdown/              # Rendu + encadrés pédagogiques
│  ├─ providers/             # Profil, progression, notes, réglages…
│  ├─ shell/                 # Barre latérale, en-tête, navigation mobile
│  └─ ui/                    # Boutons, verre dépoli, modales, toasts
├─ content/                  # Contenus Markdown (voir ci-dessous)
├─ lib/
│  ├─ admin/                 # Auth, jeton, accès fichiers
│  ├─ ai/                    # Fournisseur, schéma, limites, prompt système
│  ├─ content/               # Loader et frontmatter
│  ├─ i18n/fr.ts             # Tous les textes de l'interface
│  ├─ markdown/              # Découpage des sections et encadrés
│  └─ types.ts               # Modèle de données
├─ proxy.ts                  # Protection de /admin
└─ public/
   ├─ sw.js                  # Service worker (hors ligne)
   └─ icon.svg
supabase/schema.sql          # Schéma Postgres + RLS (optionnel)
scripts/check-content.mjs    # Validation des contenus
scripts/ai-smoke.mjs         # Essai manuel des 10 exercices types
```

---

## Écrire un chapitre

Un chapitre = un dossier dans `src/content` :

```text
src/content/<niveau>/<matiere>/<slug>/
├─ chapitre.md                     # métadonnées (frontmatter uniquement)
├─ resume.md                       # fiche de révision
├─ cours.md                        # cours complet
├─ formules.md                     # formulaire
├─ quiz.md                         # questions à choix multiples
└─ exercices/
   ├─ 01-premier-exercice.md
   └─ 02-sujet-bac.md
```

- `niveau` : `3eme`, `seconde`, `premiere`, `terminale`
- `matiere` : `maths`, `pc`, `svt`, `francais`, `histoire`, `geographie`, `anglais`, `philosophie`, `economie`, `annales`
- `slug` : minuscules, chiffres et tirets (`derivation`, `cinematique`…)

### Contenu livré

| Niveau | Chapitres |
| --- | --- |
| 3ème | 137 |
| 2nde | 165 |
| 1ère | 219 |
| Terminale | 249 |

Chaque chapitre contient un résumé, un cours, un formulaire, un quiz de 4
questions et 2 exercices corrigés. Les titres proches d'une série à l'autre
(ex. `nombres-complexes` pour S2/S4/S5 et deux chapitres de complexes pour
S1/S3) sont **voulus** : les programmes diffèrent par série. L'audit
(`npm run content:audit`) n'a trouvé aucun texte de cours dupliqué.

--- | --- | --- |
| Terminale S1/S2 | Mathématiques | Dérivation |
| Terminale S1/S2 | Physique-Chimie | Cinématique du point matériel |
| Terminale S1/S2 | SVT | Génétique et transmission des caractères |
| 3ème | Mathématiques | Théorème de Thalès |
| 3ème | Physique-Chimie | Les combustions |
| 3ème | SVT | Digestion et absorption intestinale |

Chaque chapitre contient un résumé, un cours complet, un formulaire, un quiz de
3 questions et 2 exercices corrigés (dont un sujet type BAC ou BFEM).

---

## Format des fichiers

### `chapitre.md`

```markdown
---
titre: Dérivation
accroche: Nombre dérivé, tangente, dérivées usuelles et variations.
series: S1, S2
ordre: 1
duree: 50
coefficient: 3
demo: true
objectifs:
  - Calculer un nombre dérivé avec la définition.
prerequis:
  - Limites de fonctions.
---
```

`series` est ignoré pour la 3ème (pas de série au collège).

### `quiz.md`

```markdown
## Question

Quelle est la dérivée de $x^3$ ?

- [ ] $3x$
- [x] $3x^2$
- [ ] $x^2$

> On applique $(x^n)' = nx^{n-1}$.
```

Une seule case cochée `[x]` par question, et une explication après `>`.

### `exercices/*.md`

```markdown
---
titre: Tangente et variations
difficulte: 1          # 1 à 3
type: entrainement     # entrainement | bac | bfem
annee: 2024
demo: true
indices:
  - Commence par dériver terme à terme.
---

## Énoncé

…

## Solution

…
```

### Encadrés pédagogiques

Dans `resume.md` et `cours.md`, les blocs suivants sont mis en forme
automatiquement :

```markdown
:::formule Titre du bloc
Contenu Markdown, formules LaTeX autorisées.
:::
```

Directives disponibles : `formule`, `methode`, `exemple`, `remarque`, `erreur`,
`piege`, `definition`, `demo`.

Markdown pris en charge : **GFM** (tableaux, listes de tâches) et **LaTeX**
(`$…$` en ligne, `$$…$$` en bloc), avec `mhchem` pour la chimie
(`\ce{CH4 + 2O2 -> CO2 + 2H2O}`).

> Pour qu'une formule soit rendue en bloc, les délimiteurs `$$` doivent être
> seuls sur leur ligne :
>
> ```markdown
> $$
> f'(a) = \lim_{h \to 0} \frac{f(a+h)-f(a)}{h}
> $$
> ```
>
> Écrire `$$…$$` sur une seule ligne produit une formule en ligne (minuscule).
> `npm run content:check` le signale.

---

## Base de données Supabase

Optionnelle en développement, **obligatoire en production** dès que Gemini ou
le paiement est activé. Les contenus restent dans les fichiers Markdown.

```bash
# 1. Créer un projet sur https://supabase.com (région la plus proche)
# 2. Coller supabase/schema.sql dans l'éditeur SQL (script idempotent)
# 3. Authentication → Email Templates → Magic Link : utiliser {{ .Token }}
# 4. Renseigner les variables d'environnement
SUPABASE_URL=https://xxxx.supabase.co
SUPABASE_ANON_KEY=...
SUPABASE_SERVICE_ROLE_KEY=...
```

Tables SaaS : `subscriptions`, `payments`, `ai_quota`, `user_data`, plus les
fonctions `consume_ai_quota` et `apply_payment` (exécutables uniquement par
`service_role`). **RLS est activé partout** ; ces tables n'ont aucune politique
d'écriture : un élève ne peut ni s'offrir un abonnement ni remettre son quota à
zéro (l'ancienne politique de `ai_usage` le permettait ; elle est corrigée).
Purger de temps en temps : `delete from ai_quota where expire_le < current_date;`.

---

## Déploiement

### Vercel

1. Importer le dépôt dans Vercel.
2. Ajouter les variables d'environnement (liste des obligatoires plus haut :
   sans elles, l'instance refuse de démarrer et l'erreur dit ce qui manque).
3. Déployer, puis déclarer le webhook Wave.

> L'éditeur auteur ne peut pas écrire sur le disque Vercel : éditez en local et
> redéployez. `ADMIN_DISABLED=1` est conseillé sur le site public.

### Docker

```dockerfile
FROM node:22-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

FROM node:22-alpine AS build
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

FROM node:22-alpine AS run
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/.next ./.next
COPY --from=build /app/public ./public
COPY --from=build /app/package.json ./package.json
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/src/content ./src/content
EXPOSE 3000
CMD ["npm", "run", "start"]
```

Pour rendre l'éditeur inscriptible, montez un volume sur `/app/src/content`.

---

## Choix techniques

| Besoin | Choix |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack, React 19) |
| Styles | Tailwind CSS v4 via `@tailwindcss/turbopack` |
| Animations | Motion + GSAP ScrollTrigger + Lenis |
| Formules | KaTeX, remark-math, rehype-katex, mhchem |
| Icônes | lucide-react |
| Contenus | Markdown + frontmatter, lus côté serveur |
| IA | Gemini via `@google/genai` (API Interactions, `store: false`), route serveur en streaming (`/api/ai/chat`), fournisseur interchangeable |
| Stockage élève | `localStorage` (profil, progression, notes, réglages) |
| PWA | `manifest.ts` + service worker `public/sw.js` |

Le profil est **local au navigateur** : aucune inscription n'est demandée. Un
« seam » de synchronisation est prévu pour brancher Supabase plus tard.

---

## Accessibilité et performance

- Contrastes conformes **WCAG AA** en thème sombre et clair.
- Navigation clavier complète : palette `Ctrl+K`, piège de focus dans les
  panneaux, fermeture par `Échap`, liens d'évitement.
- `prefers-reduced-motion` respecté ; réglage manuel des animations.
- **Mode léger** activé automatiquement sur les appareils modestes
  (`deviceMemory`, `saveData`, `effectiveType`) et désactivable à la main.
- Flou d'arrière-plan limité, images vectorielles, polices `next/font`.
- Cible : **360 px de large**, premier rendu utile **< 3 s en 4G**.
- Impression : feuille de style dédiée pour les fiches (fond blanc, pas de
  navigation, sauts de page maîtrisés).

---

## Confidentialité

- **Compte gratuit requis** pour réviser : une adresse e-mail suffit.
- Aucune publicité, aucun traceur, aucun cookie analytique ou publicitaire.
  Cookies techniques : `jang_eleve` (identifiant d'appareil anonyme, signé,
  `httpOnly`, pour l'assistant) et `jang_compte` (session de compte,
  signé, `httpOnly`, seulement après connexion).
- Progression, notes et profil sont gardés dans le `localStorage` de l'appareil
  et copiés dans la base pour la synchronisation.
- Données de compte : une adresse e-mail (ou un numéro), rien d'autre. Beaucoup
  d'élèves sont mineurs : ne pas collecter davantage.
- Avis des élèves (`/avis`) : table `avis` (`supabase/avis.sql`), lus avec l'identité
  de l'élève et répondus dans `/admin/avis`.
- Pages légales `/legal/mentions`, `/legal/confidentialite` et `/legal/conditions`
  (textes dans `src/lib/legal/textes.ts`, à mettre à jour avec toute nouvelle
  donnée). Nom, adresse et contacts viennent des variables `LEGAL_*`.
- L'adresse IP n'est jamais stockée en clair : seule une empreinte HMAC sert de
  clé de quota journalier, là où les comptes sont fermés.
- Les appels à l'IA envoient uniquement la question, les images d'exercice, le
  mode et le contexte pédagogique choisi — jamais le nom, l'e-mail ou
  l'identifiant de l'élève. Les images ne sont pas conservées après la réponse ;
  l'API est appelée en mode sans état (`store: false`). Les journaux ne gardent
  qu'un identifiant anonymisé, le mode, la durée, les jetons et le code d'erreur.
  Les votes (pouce haut/bas) n'enregistrent que le vote et le mode.

---

## Internationalisation

Tous les textes de l'interface sont centralisés dans `src/lib/i18n/fr.ts`.
Pour ajouter le wolof :

1. dupliquer le fichier en `wo.ts` ;
2. exposer le même objet depuis `src/lib/i18n/index.ts` ;
3. remplacer les imports `@/lib/i18n/fr` par le sélecteur de langue.

Les contenus pédagogiques sont en français avec le vocabulaire du programme
sénégalais.

---

## Scripts

| Commande | Effet |
| --- | --- |
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm run start` | Serveur de production |
| `npm run lint` | ESLint |
| `npm test` | Tous les tests unitaires (IA, offres, quota, paiement, comptes, synchronisation, secrets) |
| `npm run test:ai` | Tests de l'assistant seulement |
| `npm run content:audit` | Audit du contenu (chevauchements, doublons, coquilles, citations) ; `-- --md` écrit `docs/audit-contenu.md` |
| `npm run ai:smoke` | Envoie 10 exercices types à l'assistant (serveur lancé) |
| `npm run content:check` | Vérifie les contenus Markdown |

`content:check` contrôle : frontmatter, présence des fichiers obligatoires,
structure des quiz (une bonne réponse, explication), sections « Énoncé » et
« Solution » des exercices, et détecte les fichiers UTF-8 corrompus.

---

## Licence

Projet privé. Avant toute vente : relecture humaine des contenus (exactitude),
vérification de l'origine des corrigés d'annales, déclaration à la CDP et
relecture des pages légales par un juriste (voir `docs/analyse-saas.md`).
