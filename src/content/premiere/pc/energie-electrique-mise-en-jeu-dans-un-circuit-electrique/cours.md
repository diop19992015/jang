---
titre: P7. Énergie électrique mise en jeu dans un circuit électrique
accroche: Puissance reçue ou fournie par un dipôle · Effet Joule et rendement · Loi de Pouillet
series: S1, S2, S3, S4, S5, STIDD
ordre: 18
duree: 60
demo: false
objectifs:
  - Puissance reçue ou fournie par un dipôle
  - Effet Joule et rendement
  - Loi de Pouillet
---

:::remarque À quoi ça sert au BAC ?
Ce chapitre est la suite directe des circuits : on y calcule la **puissance** reçue ou fournie par un dipôle ($P = UI$), l’**énergie** consommée ($W = UIt$), l’**effet Joule** dans un conducteur ($P_J = RI^2$) et la **loi de Pouillet**, qui donne l’intensité dans un circuit série ($I = \dfrac{E - E'}{R + r + r'}$). Le calcul de **rendement** d’un récepteur (lampe, moteur, résistance de chauffage) tombe presque chaque année : c’est un exercice de points garantis si on maîtrise les trois formules de puissance.
:::

## Puissance et énergie électrique

:::definition Puissance électrique
La **puissance électrique** $P$ est l’énergie échangée par unité de temps entre un générateur et un récepteur : elle s’exprime en watts ($\mathrm{W}$).
:::

:::formule Puissance d’un dipôle
$$
\boxed{P = U \cdot I}
$$

| Grandeur | Unité SI |
| --- | --- |
| Puissance $P$ | $\mathrm{W}$ (watt) |
| Tension $U$ | $\mathrm{V}$ (volt) |
| Courant $I$ | $\mathrm{A}$ (ampère) |
:::

:::formule Énergie électrique échangée
$$
\boxed{W = P \cdot t = U \cdot I \cdot t}
$$

| Grandeur | Unité SI |
| --- | --- |
| Énergie $W$ | $\mathrm{J}$ (joule) |
| Temps $t$ | $\mathrm{s}$ (seconde) |

Autres unités pratiques : $1\ \mathrm{kWh} = 3{,}6 \times 10^{6}\ \mathrm{J}$ ; $1\ \mathrm{Wh} = 3600\ \mathrm{J}$.
:::

:::methode Calculer puissance et énergie
1. Repérer le dipôle et mesurer $U$ (aux bornes) et $I$ (traversé).
2. $P = UI$ (en $\mathrm{W}$) ; si on donne $P$ en kW, convertir : $1\ \mathrm{kW} = 1000\ \mathrm{W}$.
3. $W = UIt$ avec $t$ en secondes, ou $W = P \times t$ en $\mathrm{kWh}$ si $P$ en kW et $t$ en h.
4. Coût : multiplier $W$ (en kWh) par le prix du kWh.
:::

:::exemple Ampoule de $60\ \mathrm{W}$ sous $220\ \mathrm{V}$ utilisée $4\ \mathrm{h}$ par jour
$$
I = \frac{P}{U} = \frac{60}{220} \approx 0{,}27\ \mathrm{A}
$$

$$
W = P \times t = 0{,}06\ \mathrm{kW} \times 4\ \mathrm{h} = 0{,}24\ \mathrm{kWh/jour}
$$

Sur 30 jours : $7{,}2\ \mathrm{kWh}$ : sur la facture de la Senelec, c’est directement en francs CFA (prix du kWh).
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier de convertir : $t$ en secondes pour les joules, en heures pour les kWh ; $P$ en watts pour les joules.
2. Utiliser $P = UI$ sur un dipôle où l’on ne connaît que $R$ : utiliser plutôt $P = RI^2$ ou $P = U^2/R$.
3. Donner l’énergie en kWh sans préciser, ou confondre kWh (énergie) et kW (puissance).
:::

## Générateur, récepteur, rendement

:::definition Générateur et récepteur
- Un **générateur** (pile, alternateur, panneau solaire) **fournit** une puissance : $P_{\text{gén}} > 0$.
- Un **récepteur** (lampe, moteur, résistance) **reçoit** une puissance : $P_{\text{récep}} > 0$.
- Par conservation : dans un circuit, $\sum P_{\text{fournies}} = \sum P_{\text{reçues}}$ (idéal, sans perte).
:::

:::formule Puissance fournie et reçue
$$
P_{\text{gén}} = U_{\text{gén}} I \qquad P_{\text{récep}} = U_{\text{récep}} I
$$

Le courant $I$ est le même dans les deux (série) : la puissance est proportionnelle à la tension.
:::

:::formule Rendement
$$
\boxed{\eta = \frac{P_{\text{utile}}}{P_{\text{fournie}}} \times 100\ \mathrm{\%}}
$$

Un récepteur **mixte** (moteur, lampe) convertit l’énergie électrique en énergie utile (mécanique, lumineuse) **et** en chaleur : $P_{\text{fournie}} = P_{\text{utile}} + P_{\text{chaleur}}$.
:::

:::exemple Moteur : $P_{\text{fournie}} = 50\ \mathrm{W}$, $P_{\text{méca}} = 35\ \mathrm{W}$
$$
\eta = \frac{35}{50} \times 100 = 70\ \mathrm{\%}
$$

$15\ \mathrm{W}$ partent en chaleur : c’est la puissance dissipée par les frottements et la résistance du bobinage.
:::

:::remarque Rendement et facture d’énergie
Plus $\eta$ est faible, plus on paie pour de la chaleur perdue : d’où l’intérêt des lampes à LED ($\eta$ élevé) et des moteurs à haut rendement dans les pompes d’irrigation solaire du Sénégal.
:::

## L’effet Joule

:::definition Effet Joule
Tout conducteur traversé par un courant **dissipe de l’énergie sous forme de chaleur** : c’est l’**effet Joule**. Cette puissance dissipée s’ajoute à l’énergie utile du récepteur.
:::

:::formule Puissance dissipée par effet Joule
$$
\boxed{P_J = R I^{2}}
$$

Formes équivalentes (grâce à la loi d’Ohm $U = RI$) :

$$
P_J = RI^{2} = UI = \frac{U^{2}}{R}
$$
:::

:::remarque Une dépendance au carré
La puissance dissipée dans une résistance est proportionnelle au **carré** de l’intensité : doubler $I$ quadruple la chaleur.
:::

:::formule Loi de Pouillet
$$
\boxed{I = \frac{E - E'}{R + r + r'}}
$$

Dans un circuit **série** formé d’un générateur ($E$, $r$), d’un récepteur ($E'$, $r'$) et d’un conducteur ohmique $R$, l’intensité est la même partout. Sans récepteur ($E' = 0$) : $I = \dfrac{E}{R + r}$. Avec plusieurs dipôles : $I = \dfrac{\sum E - \sum E'}{\sum R}$.
:::

:::methode Choisir la bonne forme de la puissance
1. $P = RI^2$ si l’on connaît $R$ et $I$ (fil sous courant, chaîne de résistors en série).
2. $P = U^2/R$ si l’on connaît $U$ et $R$ (résistance aux bornes d’un générateur).
3. $P = UI$ si l’on connaît $U$ et $I$ (mesures directes).
4. Vérifier la cohérence : les trois sont équivalentes via la loi d’Ohm $U = RI$.
:::

:::exemple Fil de cuivre $R = 0{,}5\ \mathrm{\Omega}$ parcouru par $I = 10\ \mathrm{A}$
$$
P_J = RI^{2} = 0{,}5 \times 10^{2} = 50\ \mathrm{W}
$$

Sur $t = 60\ \mathrm{s}$ : $W = P_Jt = 3000\ \mathrm{J}$ : le fil chauffe. Si l’intensité passe à $20\ \mathrm{A}$ : $P_J = 0{,}5 \times 400 = 200\ \mathrm{W}$ : **4 fois plus** de chaleur.
:::

:::piege $P = U^2/R$ : « plus $R$ est grand, moins ça chauffe » ?
Vrai **si $U$ est imposé** (tension fixe) : $P$ diminue avec $R$. Mais si $I$ est imposé (courant fixe), $P = RI^2$ **augmente** avec $R$. Lire l’énoncé pour savoir quelle grandeur est fixe : c’est la question piège classique du BAC.
:::

## Puissance et circuits

:::formule Association de dipôles
| Configuration | Tension | Courant | Puissance |
| --- | --- | --- | --- |
| Résistors en **série** | $U = U_1 + U_2$ | $I$ commun | $P = P_1 + P_2$ |
| Résistors en **dérivation** | $U$ commun | $I = I_1 + I_2$ | $P = P_1 + P_2$ |
:::

:::formule Bilan de puissance d’un circuit
$$
P_{\text{gén}} = \sum P_{\text{récepteurs}} \qquad U_{\text{gén}} I = U_1 I_1 + U_2 I_2 + \dots
$$

Ex. : $U_{\text{gén}} = 12\ \mathrm{V}$, $I = 2\ \mathrm{A}$ : $P_{\text{gén}} = 24\ \mathrm{W}$ : les récepteurs consomment en tout $24\ \mathrm{W}$.
:::

:::remarque Câblage et pertes (contexte)
L’effet Joule explique les pertes des lignes électriques : pour transporter $P$ sur une grande distance, on augmente $U$ (donc on diminue $I = P/U$), ce qui réduit $RI^2$ dans les câbles. C’est le principe des **hautes tensions** du réseau de la Senelec : moins de pertes, donc meilleur rendement du réseau.
:::

:::exemple Chauffage : $R = 44\ \mathrm{\Omega}$ sous $220\ \mathrm{V}$
$$
P = \frac{U^{2}}{R} = \frac{220^{2}}{44} = \frac{48\,400}{44} = 1100\ \mathrm{W} = 1{,}1\ \mathrm{kW}
$$

En $2\ \mathrm{h}$ : $W = 1{,}1 \times 2 = 2{,}2\ \mathrm{kWh}$.
:::

## Ce qu’il faut retenir

- Puissance : $P = UI$ ($\mathrm{W}$) ; énergie : $W = UIt = Pt$ ($\mathrm{J}$ ou $\mathrm{kWh}$ ; $1\ \mathrm{kWh} = 3{,}6 \times 10^{6}\ \mathrm{J}$).
- Générateur fournit, récepteur reçoit ; dans un circuit : $\sum P_{\text{fournies}} = \sum P_{\text{reçues}}$.
- Rendement : $\eta = P_{\text{utile}}/P_{\text{fournie}} \times 100\ \mathrm{\%} < 100\ \mathrm{\%}$.
- Effet Joule : $P_J = RI^2 = U^2/R$ ; **loi de Pouillet** (circuit série) : $I = \dfrac{E - E'}{R + r + r'}$.
- Choisir la forme de la puissance selon les grandeurs connues ; $t$ en secondes (J) ou heures (kWh).
