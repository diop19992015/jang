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

:::remarque Objectif du chapitre
Décrire le noyau et sa stabilité (défaut de masse, **énergie de liaison**, équivalence $E = \Delta m\,c^2$), écrire les équations des désintégrations **radioactives** ($\alpha$, $\beta^-$, $\beta^+$, $\gamma$) avec les lois de conservation, exploiter la **loi de décroissance** $N = N_0 e^{-\lambda t}$ (demi-vie, activité, datation), puis étudier les réactions provoquées de **fission** et de **fusion** et les règles de **radioprotection**.
:::

## Noyaux, masse et énergie de liaison

:::formule Notation nucléaire
Un noyau est noté ${}^{A}_{Z}\text{X}$ :
- $Z$ = nombre de protons (numéro atomique) ;
- $N$ = nombre de neutrons ;
- $A = Z + N$ = nombre de nucléons (**nombre de masse**).

Exemple : ${}^{14}_{7}\text{N}$ a $Z = 7$, $A = 14$, donc $N = 7$. Des noyaux de même $Z$ mais de $A$ différents sont des **isotopes** (${}^{12}_{6}\text{C}$, ${}^{14}_{6}\text{C}$).
:::

:::formule Équivalence masse-énergie (Einstein)
Toute masse $m$ au repos correspond à une énergie $E = mc^2$. Lors d’une réaction nucléaire, la masse des produits est inférieure à celle des réactifs : la perte de masse $\Delta m$ est libérée sous forme d’énergie :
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
La masse d’un noyau est inférieure à la somme des masses de ses nucléons isolés ; la différence est le **défaut de masse** $\Delta m = Zm_p + Nm_n - m_{\text{noyau}} > 0$. L’énergie de liaison $E_b$ est l’énergie qu’il faut fournir au noyau au repos pour le séparer en ses nucléons isolés et immobiles :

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
3. Croire que la masse se conserve dans une réaction nucléaire : ce sont le nombre de masse $A$ et la charge $Z$ qui se conservent, pas la masse.
4. Donner $E_b/A$ en MeV alors que la question demande joules (ou l’inverse).
:::

:::exemple Fission d’un uranium
La fission de ${}^{235}\text{U}$ libère environ **200 MeV** par noyau, soit
$$
200 \times 1{,}60 \times 10^{-13} = 3{,}2 \times 10^{-11}\ \text{J}
$$
C’est plusieurs **dizaines de millions de fois** l’énergie mise en jeu par molécule dans une réaction chimique (quelques eV) : d’où l’intérêt du nucléaire.
:::

## Radioactivité et loi de décroissance

:::definition Radioactivité
La **radioactivité** est la transformation spontanée d’un noyau instable (le noyau **père**) en un noyau plus stable (le noyau **fils**), avec émission d’une particule et souvent d’un rayonnement $\gamma$. Elle est **aléatoire** (on ne peut pas prévoir quand un noyau donné se désintègre), **spontanée** et indépendante des conditions extérieures (température, pression, état chimique).

| Rayonnement | Nature | Pouvoir de pénétration | Arrêt |
| --- | --- | --- | --- |
| $\alpha$ (${}^{4}_{2}\text{He}$) | noyau d’hélium, chargé $+2e$ | faible | une feuille de papier |
| $\beta^-$ (${}^{\;0}_{-1}\text{e}$) | électron, chargé $-e$ | moyen | quelques mm d’aluminium |
| $\beta^+$ (${}^{0}_{1}\text{e}$) | positon, chargé $+e$ | moyen | quelques mm d’aluminium |
| $\gamma$ | photon de grande énergie | très élevé | plusieurs cm de plomb, béton |
:::

:::formule Lois de conservation (Soddy) et équations
Au cours d’une réaction nucléaire, il y a conservation du **nombre de masse** $A$ et du **nombre de charge** $Z$.

- $\alpha$ (noyaux lourds) : ${}^{A}_{Z}\text{X} \rightarrow {}^{A-4}_{Z-2}\text{Y} + {}^{4}_{2}\text{He}$ ; ex. ${}^{226}_{88}\text{Ra} \rightarrow {}^{222}_{86}\text{Rn} + {}^{4}_{2}\text{He}$.
- $\beta^-$ (excès de neutrons) : un neutron devient un proton, ${}^{1}_{0}\text{n} \rightarrow {}^{1}_{1}\text{p} + {}^{\;0}_{-1}\text{e} + \bar{\nu}$ ; ${}^{A}_{Z}\text{X} \rightarrow {}^{A}_{Z+1}\text{Y} + {}^{\;0}_{-1}\text{e} + \bar{\nu}$ ; ex. ${}^{14}_{6}\text{C} \rightarrow {}^{14}_{7}\text{N} + {}^{\;0}_{-1}\text{e} + \bar{\nu}$.
- $\beta^+$ (excès de protons) : un proton devient un neutron ; ${}^{A}_{Z}\text{X} \rightarrow {}^{A}_{Z-1}\text{Y} + {}^{0}_{1}\text{e} + \nu$.
- $\gamma$ : le noyau fils, formé dans un état excité, se désexcite : ${}^{A}_{Z}\text{Y}^{*} \rightarrow {}^{A}_{Z}\text{Y} + \gamma$ ($A$ et $Z$ inchangés).

$\nu$ et $\bar{\nu}$ sont le neutrino et l’antineutrino, de charge nulle et de masse quasi nulle.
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

Exemple : le ${}^{14}\text{C}$ a $T_{1/2} = 5\,730$ ans — base de la **datation au carbone 14**.

$\tau = 1/\lambda$ est la **constante de temps** : au bout de $\tau$, il reste $N_0/e \approx 37\,\%$ des noyaux.
:::

:::formule Datation
Un organisme vivant renouvelle son carbone : la proportion de ${}^{14}\text{C}$ y reste constante. Après sa mort, le ${}^{14}\text{C}$ n’est plus renouvelé et se désintègre. En comparant l’activité $A$ d’un échantillon à celle, $A_0$, d’un échantillon vivant de même masse :
$$
A = A_0\,e^{-\lambda t}
\quad\Longrightarrow\quad
\boxed{t = \frac{1}{\lambda}\ln\frac{A_0}{A} = \frac{T_{1/2}}{\ln 2}\ln\frac{A_0}{A}}
$$
Exemple : un bois ancien a une activité égale à 25 % de celle du bois vivant : $t = 2T_{1/2} = 11\,460$ ans.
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

- Libère $\approx 200$ MeV par noyau, emportés surtout par l’énergie cinétique des fragments (transformée en chaleur).
- L’uranium 235 fissionne surtout avec des neutrons **lents** : un **modérateur** (eau, graphite) ralentit les neutrons émis.
- Les **neutrons émis** peuvent provoquer de nouvelles fissions : c’est la **réaction en chaîne**.
- Si, en moyenne, un seul des neutrons émis provoque une nouvelle fission, la réaction s’entretient sans s’emballer : c’est le principe des **réacteurs**. Si plusieurs le font, elle s’emballe (bombe).
:::

:::formule Réaction en chaîne et facteur de multiplication
- $k < 1$ : réaction **s’éteint**.
- $k = 1$ : régime **critique** (réacteur stable).
- $k > 1$ : réaction **surcritique** : le nombre de fissions croît très vite (emballement, explosion s’il n’est pas maîtrisé).

$k$ est le nombre moyen de neutrons d’une génération qui provoquent une fission à la génération suivante.

Le contrôle se fait avec des **barres de commande** (cadmium, bore) qui absorbent les neutrons.
:::

:::formule Fusion nucléaire
La **fusion** est l’assemblage de noyaux légers pour former un noyau plus lourd :

$$
{}^{2}_{1}\text{H} + {}^{3}_{1}\text{H} \rightarrow {}^{4}_{2}\text{He} + {}^{1}_{0}\text{n} + 17{,}6\ \text{MeV}
$$

- Les noyaux, chargés positivement, se repoussent : il faut une **température très élevée** pour qu’ils se rapprochent (environ 15 millions de kelvins au cœur du Soleil, plus de 100 millions de kelvins dans les réacteurs expérimentaux).
- Au cœur des étoiles, la fusion de l’hydrogène en hélium est la source de leur énergie.
- La fusion D-T libère environ **quatre fois plus d’énergie par kilogramme** de combustible que la fission de l’uranium 235.
- Défi technologique : confiner le plasma (tokamak, fusion par inertie).
:::

:::remarque Fission ou fusion : comparer
| | Fission | Fusion |
| --- | --- | --- |
| Combustible | uranium, plutonium | hydrogène (deutérium, tritium) |
| Température | modérée | plusieurs $10^{8}$ K |
| Déchets | produits de fission radioactifs | peu de déchets à longue période |
| Maîtrise | réacteurs actuels | en recherche (ITER) |
| Énergie / kg | $\approx 8 \times 10^{13}$ J/kg (${}^{235}\text{U}$) | $\approx 3 \times 10^{14}$ J/kg (D-T) |
:::

:::remarque Le Soleil, un réacteur à fusion
Le Soleil produit son énergie par **fusion** de l’hydrogène en hélium ; il perd ainsi environ 4 millions de tonnes de masse par seconde. C’est cette énergie, transportée par la lumière, qu’exploitent les panneaux photovoltaïques.
:::

## Protection contre les rayonnements

:::formule Les trois facteurs de protection
Le débit de dose diminue avec :
1. le **temps** d’exposition (réduire la durée) ;
2. la **distance** (loi en $1/d^{2}$ : doubler la distance divise le débit par 4) ;
3. l’**écran** absorbant (épaisseur et densité du matériau).
:::

:::formule Loi inverse du carré des distances
Pour une source ponctuelle, le flux de rayonnement (et le débit de dose) est inversement proportionnel au carré de la distance :
$$
\boxed{\frac{\Phi_2}{\Phi_1} = \left(\frac{d_1}{d_2}\right)^{2}}
$$

S’éloigner est une mesure de protection simple et très efficace.
:::

:::remarque Matériaux adaptés
| Rayonnement | Écran adapté |
| --- | --- |
| $\alpha$ | peau, une feuille de papier (surtout dangereux s’il est inhalé ou ingéré) |
| $\beta$ | quelques mm d’aluminium ou de plexiglas |
| $\gamma$ | plomb, béton, eau (piscines d’entreposage du combustible usé) |
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier la loi en $1/d^{2}$ pour la distance.
2. Proposer du plomb contre un rayonnement $\alpha$ alors qu’une feuille suffit.
3. Confondre dose absorbée (Gy) et dose équivalente (Sv) : la seconde tient compte du **type** de rayonnement (facteur de pondération).
:::

:::remarque Applications et radioprotection
Les radioéléments servent en médecine (radiothérapie, scintigraphie, stérilisation du matériel médical), dans l’industrie (contrôle des soudures par rayons $\gamma$) et en archéologie (datation). Au Sénégal, l’**Autorité de radioprotection et de sûreté nucléaire** (ARSN) contrôle leur utilisation. La radioprotection repose sur trois principes : **justification, optimisation, limitation des doses**.
:::

## Ce qu’il faut retenir

- Équivalence : $E = \Delta m\,c^{2}$ ; $1\ \text{u} = 931{,}5$ MeV/$c^{2}$ ; $1\ \text{MeV} = 1{,}6 \times 10^{-13}$ J.
- Énergie de liaison : $E_b = (Zm_p + Nm_n - m_{\text{noyau}})c^2$ ; $E_b/A$ max autour de $A \approx 60$.
- Radioactivité : $\alpha$, $\beta^-$, $\beta^+$, $\gamma$ ; conservation de $A$ et de $Z$ ; loi $N = N_0 e^{-\lambda t}$, $A = \lambda N$, $T_{1/2} = \ln 2/\lambda$ ; datation $t = \frac{1}{\lambda}\ln\frac{A_0}{A}$.
- Fission : noyau lourd + neutron lent → noyaux moyens + neutrons, $\approx 200$ MeV, réaction en chaîne contrôlée ($k = 1$).
- Fusion : noyaux légers → noyau plus lourd, nécessite une température extrême, source du Soleil.
- Protection : temps, distance ($1/d^{2}$), écran adapté ; doses en Gy et Sv.
