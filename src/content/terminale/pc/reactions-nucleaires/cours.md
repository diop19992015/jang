---
titre: P15. Réactions nucléaires
accroche: Énergie de liaison, équivalence masse-énergie · Radioactivité et loi de décroissance · Fission et fusion · Protection contre les rayonnements
series: S1, S2, S3, S4, S5, STIDD
ordre: 25
duree: 80
demo: false
statut: publie
objectifs:
  - Énergie de liaison, équivalence masse-énergie
  - Radioactivité et loi de décroissance
  - Fission et fusion
  - Protection contre les rayonnements
partie: Physique — Phénomènes corpusculaires
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque À quoi ça sert au BAC ?
Les réactions nucléaires regroupent les questions les plus « modernes » du programme : **$E = \Delta m\,c^2$**, **loi de décroissance radioactive** $N = N_0 e^{-\lambda t}$, **fission/fusion** et **protection**. Le BAC alterne calculs (énergie de liaison, activité, demi-vie) et questions de rédaction (sources d’énergie, gestion des déchets, radioprotection). C’est un chapitre généreux : les formules sont peu nombreuses, les points de méthode bien balisés.

:::

## Noyaux, masse et énergie de liaison

:::formule Notation nucléaire
Un noyau est noté ${}^{A}_{Z}\text{X}$ :
- $Z$ = nombre de protons (numéro atomique) ;
- $N$ = nombre de neutrons ;
- $A = Z + N$ = nombre de nucléons (masse atomique).

Exemple : ${}^{14}_{7}\text{N}$ a $Z = 7$, $A = 14$, donc $N = 7$.
:::

:::formule Équivalence masse-énergétique (Einstein)
$$
\boxed{E = \Delta m\,c^{2}}
$$

| Grandeur | Unité SI |
| --- | --- |
| $\Delta m$ (défaut de masse) | kg |
| $c$ | $3{,}00 \times 10^{8}$ m·s$^{-1}$ |
| $E$ | joule (J) |

En unités nucléaires :
$$
1\ \text{u} = 1{,}66 \times 10^{-27}\ \text{kg} = 931{,}5\ \text{MeV}/c^{2}
\qquad
1\ \text{MeV} = 1{,}60 \times 10^{-13}\ \text{J}
$$

Donc : **1 u de masse « disparue » libère 931,5 MeV**.
:::

:::formule Énergie de liaison
L’énergie de liaison $E_b$ est l’énergie qu’il faut fournir pour séparer totalement un noyau en ses nucléons :

$$
\boxed{E_b = \left[Z\,m_p + N\,m_n - m_{\text{noyau}}\right]c^{2}}
$$

$$
\text{Énergie de liaison par nucléon : } \varepsilon = \frac{E_b}{A}
$$

Plus $\varepsilon$ est grand, plus le noyau est **stable**.
:::

:::formule Courbe de stabilité
- $\varepsilon$ croît rapidement jusqu’à $A \approx 60$ (maximum autour de 8,8 MeV par nucléon : fer, nickel).
- Au-delà, $\varepsilon$ diminue lentement : les noyaux lourds (uranium) sont moins stables → ils peuvent **fissionner**.
- Les noyaux légers (hydrogène, hélium) ont aussi une faible $\varepsilon$ : leur **fusion** libère de l’énergie.
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier de convertir $\Delta m$ en kg avant $E = \Delta m c^2$ (ou utiliser directement 931,5 MeV par u).
2. Confondre $\Delta m$ (défaut de masse) et $A$ (nombre de nucléons).
3. Croire que les masses s’ajoutent dans une réaction nucléaire : les défauts de masse se transforment en énergie.
4. Donner $E_b/A$ en MeV alors que la question demande joules (ou l’inverse).
:::

:::exemple Fission d’un uranium
La fission de ${}^{235}\text{U}$ libère environ **200 MeV** par noyau, soit
$$
200 \times 1{,}60 \times 10^{-13} = 3{,}2 \times 10^{-11}\ \text{J}
$$
C’est environ **un million de fois** l’énergie d’une réaction chimique (quelques eV) : d’où l’intérêt du nucléaire.
:::

## Radioactivité et loi de décroissance

:::definition Radioactivité
La **radioactivité** est la transformation spontanée d’un noyau instable (radioactif) qui émet un rayonnement pour devenir plus stable. Trois familles :

| Rayonnement | Nature | Pouvoir de pénétration | Arrêt |
| --- | --- | --- | --- |
| $\alpha$ (${}^{4}_{2}\text{He}$) | noyau d’hélium, chargé $+2e$ | faible | une feuille de papier |
| $\beta^-$ (électron) | électron, chargé $-e$ | moyen | quelques mm d’aluminium |
| $\gamma$ | photon | très élevé | plusieurs cm de plomb, béton |
:::

:::formule Loi de décroissance
Le nombre de noyaux $N$ restants décroît exponentiellement :

$$
\boxed{N(t) = N_{0}\,e^{-\lambda t}}
$$

$$
\text{Activité : } A(t) = \lambda\,N(t) = A_{0}\,e^{-\lambda t}
$$

| Grandeur | Unité SI |
| --- | --- |
| $N$ | sans unité (nombre de noyaux) |
| $\lambda$ (constante de décroissance) | s$^{-1}$ |
| $A$ (activité) | becquerel (Bq) = s$^{-1}$ |
:::

:::formule Demi-vie
$$
\boxed{T_{1/2} = \frac{\ln 2}{\lambda} = \frac{0{,}693}{\lambda}}
$$

Après une demi-vie : la moitié des noyaux a disparu.
Après $n$ demi-vies : $N = N_{0}/2^{n}$.

Exemple : l’${}^{14}\text{C}$ a $T_{1/2} = 5\,730$ ans — base du **datation au carbone 14**.
:::

:::methode Résoudre un problème de décroissance
1. Identifier $\lambda$ ou $T_{1/2}$ et convertir les temps dans la même unité.
2. Calculer $\lambda = 0{,}693/T_{1/2}$ si nécessaire.
3. Appliquer $N = N_0 e^{-\lambda t}$ (ou $A = A_0 e^{-\lambda t}$).
4. Si le nombre de demi-vies est entier : $N = N_0/2^n$ (plus rapide).
5. Vérifier : $N(t) < N_0$, et $N(T_{1/2}) = N_0/2$.
:::

:::exemple Activité
Une source a $A_0 = 1\,000$ Bq et $T_{1/2} = 10$ min. Après 30 min ($n = 3$ demi-vies) :
$$
A = \frac{1\,000}{2^{3}} = 125\ \text{Bq}
$$
:::

:::erreur Les erreurs qui coûtent des points
1. Utiliser une décroissance linéaire au lieu de l’exponentielle.
2. Oublier $\ln 2 = 0{,}693$ dans $T_{1/2} = \ln 2/\lambda$.
3. Mélanger les unités de temps (années et secondes) sans conversion.
4. Confondre activité (Bq) et énergie du rayonnement (MeV).
:::

## Fission et fusion

:::formule Fission nucléaire
La **fission** est la division d’un noyau lourd en noyaux plus légers, généralement sous l’effet d’un neutron :

$$
{}^{235}_{92}\text{U} + {}^{1}_{0}\text{n} \rightarrow \text{produits de fission} + 2\text{ à }3\ {}^{1}_{0}\text{n} + \text{énergie}
$$

- Libère $\approx 200$ MeV par noyau.
- Les **neutrons émis** enchaînent la réaction : c’est la **réaction en chaîne**.
- Un seul neutron par fission suffit à entretenir la chaîne : c’est le principe des **réacteurs** et des armes nucléaires.
:::

:::formule Réaction en chaîne et facteur de multiplication
- $k < 1$ : réaction **s’éteint**.
- $k = 1$ : régime **critique** (réacteur stable).
- $k > 1$ : réaction **surcritique** (explosion).

Le contrôle se fait avec des **barres de commande** (cadmium, bore) qui absorbent les neutrons.
:::

:::formule Fusion nucléaire
La **fusion** est l’assemblage de noyaux légers pour former un noyau plus lourd :

$$
{}^{2}_{1}\text{H} + {}^{3}_{1}\text{H} \rightarrow {}^{4}_{2}\text{He} + {}^{1}_{0}\text{n} + 17{,}6\ \text{MeV}
$$

- Nécessite des **températures de plusieurs millions de degrés** (plasma) : c’est le processus du Soleil.
- Libère beaucoup plus d’énergie **par kilogramme** de combustible que la fission.
- Défi technologique : confiner le plasma (tokamak, fusion par inertie).
:::

:::remarque Fission ou fusion : comparer
| | Fission | Fusion |
| --- | --- | --- |
| Combustible | uranium, plutonium | hydrogène (deutérium, tritium) |
| Température | modérée | plusieurs $10^{8}$ K |
| Déchets | produits de fission radioactifs | peu de déchets à longue période |
| Maîtrise | réacteurs actuels | en recherche (ITER) |
| Énergie / kg | $\sim 10^{13}$ J/kg | $\sim 10^{14}$ J/kg |
:::

:::remarque Le Soleil et l’énergie au Sénégal
Le Soleil produit son énergie par **fusion** de l’hydrogène en hélium : c’est cette même lumière qui alimente les centrales solaires du Sénégal. Le pays, riche en ensoleillement, développe le photovoltaïque plutôt que le nucléaire, mais la physique des réactions nucléaires reste au cœur de l’astrophysique et de la radioactivité naturelle des sols.
:::

## Protection contre les rayonnements

:::formule Les trois facteurs de protection
Le débit de dose diminue avec :
1. le **temps** d’exposition (réduire la durée) ;
2. la **distance** (loi en $1/d^{2}$ : doubler la distance divise le débit par 4) ;
3. l’**écran** absorbant (épaisseur et densité du matériau).
:::

:::formule Loi inverse du carré des distances
$$
\boxed{\Phi = \frac{\Phi_{0}}{d^{2}}}
$$

Le flux de rayonnement décroît en $1/d^{2}$ : s’éloigner est la première mesure de protection.
:::

:::remarque Matériaux adaptés
| Rayonnement | Écran adapté |
| --- | --- |
| $\alpha$ | peau, une feuille de papier (dangereux seulement inhalé) |
| $\beta$ | quelques mm d’aluminium |
| $\gamma$ | plomb, béton, eau (cuvine des piscines de stockage) |
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier la loi en $1/d^{2}$ pour la distance.
2. Proposer du plomb contre un rayonnement $\alpha$ alors qu’une feuille suffit.
3. Confondre dose absorbée (Gy) et dose équivalente (Sv) : la seconde tient compte du **type** de rayonnement (facteur de pondération).
:::

:::remarque Au Sénégal
Les services de santé utilisent des sources scellées pour la **stérilisation** des instruments et la **radiothérapie** ; les mesures de radioactivité naturelle (radon dans les logements, radium des sols) relèvent de l’Agence de sûreté nucléaire. La radioprotection repose sur les trois principes : **justification, optimisation, limitation de dose**.
:::

## Ce qu’il faut retenir

- Équivalence : $E = \Delta m\,c^{2}$ ; $1\ \text{u} = 931{,}5$ MeV/$c^{2}$ ; $1\ \text{MeV} = 1{,}6 \times 10^{-13}$ J.
- Énergie de liaison : $E_b = (Zm_p + Nm_n - m_{\text{noyau}})c^2$ ; $E_b/A$ max autour de $A \approx 60$.
- Radioactivité : $\alpha$, $\beta$, $\gamma$ ; loi $N = N_0 e^{-\lambda t}$, $A = \lambda N$, $T_{1/2} = \ln 2/\lambda$.
- Fission : noyau lourd → noyaux légers + neutrons, $\approx 200$ MeV, réaction en chaîne.
- Fusion : noyaux légers → noyau plus lourd, nécessite une température extrême, source du Soleil.
- Protection : temps, distance ($1/d^{2}$), écran adapté ; doses en Gy et Sv.
