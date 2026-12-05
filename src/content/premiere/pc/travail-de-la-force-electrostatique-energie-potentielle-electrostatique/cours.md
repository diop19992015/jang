---
titre: P6. Travail de la force électrostatique. Énergie potentielle électrostatique
accroche: Potentiel et différence de potentiel · Énergie potentielle électrostatique · L’électronvolt
series: S1, S2, S3, S4, S5
ordre: 17
duree: 50
demo: false
objectifs:
  - Potentiel et différence de potentiel
  - Énergie potentielle électrostatique
  - L’électronvolt
---

:::remarque À quoi ça sert au BAC ?
Ce chapitre relie champ, travail et énergie en électricité statique : on vous demande de calculer le **travail** de la force électrostatique ($W = F \\cdot x \\cdot \\cos\\theta$ en champ uniforme), de définir le **potentiel électrique** $V$ et la différence de potentiel $U_{AB}$, puis de convertir les énergies en **électronvolts** ($\\mathrm{eV}$). Ces grandeurs reviennent dans la pile (chimie), le condensateur et les questions d’accélération de particules chargées.
:::

## Le travail de la force électrostatique

:::definition Travail d’une force
Le travail $W$ d’une force constante est le produit scalaire de la force par le déplacement : $W = \\vec{F} \\cdot \\vec{AB} = F \\cdot AB \\cdot \\cos\\theta$.
:::

:::formule Travail en champ électrostatique uniforme
$$
\boxed{W_{A \rightarrow B} = F \cdot x \cdot \cos\theta = q_0 E \cdot x \cdot \cos\theta}
$$

| Grandeur | Unité SI |
| --- | --- |
| Travail $W$ | $\\mathrm{J}$ (joule) |
| Force $F = q_0E$ | $\\mathrm{N}$ |
| Déplacement $x$ | $\\mathrm{m}$ |
| $\\theta$ (angle force/déplacement) | degré ou radian |
:::

:::methode Calculer un travail en champ uniforme
1. Calculer la force : $F = q_0E$ (constante en valeur et en direction).
2. Repérer le **déplacement** $x$ et l’angle $\\theta$ entre $\\vec{F}$ et $\\vec{x}$.
3. Appliquer $W = Fx\\cos\\theta$ : si force et déplacement ont le même sens, $W > 0$ (la force accélère) ; sens contraires, $W < 0$ (la force freine).
4. Donner le résultat en joules.
:::

:::exemple Ion $\\mathrm{Na^+}$ ($q = 1{,}6 \\times 10^{-19}\\ \\mathrm{C}$) déplacé de $x = 2{,}0 \\times 10^{-2}\\ \\mathrm{m}$ dans $E = 500\\ \\mathrm{V \\cdot m^{-1}}$, force et déplacement de même sens
$$
W = qEx = 1{,}6 \times 10^{-19} \times 500 \times 2{,}0 \times 10^{-2} = 1{,}6 \times 10^{-18}\ \mathrm{J}
$$
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier $\\cos\\theta$ : travail nul si $\\vec{F} \\perp \\vec{x}$ (déplacement circulaire, force centripète).
2. Confondre travail **positif** (force motrice) et **négatif** (force résistante).
3. Utiliser la formule du champ variable ($F$ constante uniquement en champ **uniforme**) sans le préciser.
:::

## Potentiel et différence de potentiel

:::definition Potentiel électrique
Le **potentiel électrique** $V$ en un point est l’énergie potentielle électrostatique possédée par une charge unitaire $q_0 = +1\\ \\mathrm{C}$ en ce point :

$$
V = \frac{E_p}{q_0}
$$
:::

:::formule Différence de potentiel (tension)
$$
\boxed{U_{AB} = V_A - V_B = \frac{W_{A \rightarrow B}}{q_0}}
$$

| Grandeur | Unité SI |
| --- | --- |
| Potentiel $V$, tension $U$ | $\\mathrm{V}$ (volt) |
| Travail $W$ | $\\mathrm{J}$ |
| Charge $q_0$ | $\\mathrm{C}$ |
| $1\\ \\mathrm{V} = 1\\ \\mathrm{J \\cdot C^{-1}}$ | |
:::

:::methode Passer de $W$ à $U$ (et inversement)
1. $U_{AB} = W_{A \\rightarrow B} / q_0$ : travail effectué **par la force électrique** quand la charge $q_0$ va de A à B.
2. $W_{A \\rightarrow B} = q_0 \\cdot U_{AB}$ : travail négatif si la charge va vers un potentiel plus élevé.
3. Attention au signe de la charge : pour un électron ($q = -e$), $W = -e \\cdot U_{AB}$.
:::

:::formule Champ uniforme et tension
$$
U_{AB} = E \cdot x \cdot \cos\theta \qquad \text{et donc } E = \frac{U}{d}
$$

La différence de potentiel liée au déplacement $x$ dans un champ uniforme est $U = Ex$ (si déplacement parallèle au champ) : c’est la même formule que le condensateur.
:::

:::exemple Tension entre deux points distants de $4{,}0\\ \\mathrm{cm}$ dans $E = 300\\ \\mathrm{V \\cdot m^{-1}}$ (déplacement parallèle)
$$
U = E \cdot x = 300 \times 4{,}0 \times 10^{-2} = 12\ \mathrm{V}
$$
:::

:::remarque Repère de signes
- $U_{AB} > 0$ : A est à un potentiel **plus élevé** que B ($V_A > V_B$).
- Une charge **positive** placée de A vers B avec $U_{AB} > 0$ voit son énergie potentielle **diminuer** (elle accélère).
- Le courant conventionnel circule dans le sens des potentiels **décroissants** (de + vers −) dans un générateur… et des potentiels croissants dans un récepteur : à relier aux circuits.
:::

## Énergie potentielle électrostatique

:::formule Énergie potentielle électrostatique
$$
\boxed{E_p = q_0 \cdot V}
$$

$$
W_{A \rightarrow B} = E_{p,A} - E_{p,B} = q_0 (V_A - V_B) = q_0 U_{AB}
$$

La force électrostatique est **conservative** : le travail dépend uniquement des points de départ et d’arrivée, pas du chemin.
:::

:::methode Utiliser la conservation de l’énergie
1. Écrire $E_{m,A} = E_{m,B}$ ou ici : $E_{p,A} + E_{c,A} = E_{p,B} + E_{c,B}$ (champ conservatif).
2. Remplacer $E_p = q_0V$ et $E_c = \\frac{1}{2}m_0v^2$.
3. Si la charge part du repos en A : $q_0V_A = q_0V_B + \\frac{1}{2}m_0v_B^2$.
4. Résoudre $v_B$ ou $V_A - V_B$.
:::

:::exemple Électron accéléré entre deux armatures ($U = 100\\ \\mathrm{V}$, $v_A = 0$)
$$
eU = \frac{1}{2}m_e v_B^{2} \Rightarrow v_B = \sqrt{\frac{2eU}{m_e}} = \sqrt{\frac{2 \times 1{,}6 \times 10^{-19} \times 100}{9{,}1 \times 10^{-31}}} \approx 5{,}9 \times 10^{6}\ \mathrm{m \cdot s^{-1}}
$$

L’énergie potentielle perdue ($eU$) devient intégralement de l’énergie cinétique.
:::

:::piege « Le travail de la force électrique ne dépend pas du chemin »
C’est vrai **uniquement** parce que la force électrostatique est conservative (champ conservatif) : dans un champ variable, on utilise $W = q_0U_{AB}$, jamais $F \\cdot x$ avec $F$ constant. Le résultat final ne dépend que de $V_A$ et $V_B$.
:::

## L’électronvolt

:::definition Électronvolt
L’**électronvolt** ($\\mathrm{eV}$) est l’énergie gagnée (ou perdue) par une charge élémentaire $e = 1{,}6 \\times 10^{-19}\\ \\mathrm{C}$ en traversant une différence de potentiel de $1\\ \\mathrm{V}$.
:::

:::formule Conversion eV ↔ joule
$$
\boxed{1\ \mathrm{eV} = 1{,}6 \times 10^{-19}\ \mathrm{J}}
$$

| Grandeur | Conversion |
| --- | --- |
| Énergie | $1\\ \\mathrm{eV} = 1{,}6 \\times 10^{-19}\\ \\mathrm{J}$ ; $1\\ \\mathrm{keV} = 10^{3}\\ \\mathrm{eV}$ ; $1\\ \\mathrm{MeV} = 10^{6}\\ \\mathrm{eV}$ |
| Masse de l’électron | $m_e = 0{,}511\\ \\mathrm{MeV \\cdot c^{-2}}$ (physique) |
:::

:::methode Convertir une énergie en eV
1. Énergie en $\\mathrm{J}$ : diviser par $1{,}6 \\times 10^{-19}$ pour obtenir les $\\mathrm{eV}$.
2. Multiplier par $1{,}6 \\times 10^{-19}$ pour passer des $\\mathrm{eV}$ aux $\\mathrm{J}$.
3. Astuce : l’énergie en eV d’une charge $n e$ traversant $U$ volts vaut $nU$ eV directement.
:::

:::exemple Électron traversant $U = 25\\ \\mathrm{V}$
$$
W = eU = 1{,}6 \times 10^{-19} \times 25 = 4{,}0 \times 10^{-18}\ \mathrm{J} = 25\ \mathrm{eV}
$$

Règle simple : $n$ charges élémentaires sous $U$ volts → $nU$ eV.
:::

:::remarque Où trouve-t-on l’eV ?
L’eV est l’unité habituelle de la **physique nucléaire et des particules** (rayons cosmiques, accélérateurs) et elle apparaît dans les barres d’énergie des diodes LED : une LED verte $\\approx 2{,}2\\ \\mathrm{eV}$, rouge $\\approx 1{,}8\\ \\mathrm{eV}$. Au Sénégal, les laboratoires de physique nucléaire et les détecteurs de rayonnement utilisent ces unités.
:::

## Ce qu’il faut retenir

- Travail en champ uniforme : $W = q_0Ex\\cos\\theta$ ($\\mathrm{J}$) ; $W > 0$ si force motrice.
- $U_{AB} = V_A - V_B = W_{A \\rightarrow B}/q_0$ ; $W_{A \\rightarrow B} = q_0U_{AB}$ ; unité : le volt ($1\\ \\mathrm{V} = 1\\ \\mathrm{J \\cdot C^{-1}}$).
- $E_p = q_0V$ ; force conservative : le travail ne dépend que des points A et B.
- Conservation : $q_0V_A + \\frac{1}{2}m_0v_A^2 = q_0V_B + \\frac{1}{2}m_0v_B^2$.
- $1\\ \\mathrm{eV} = 1{,}6 \\times 10^{-19}\\ \\mathrm{J}$ ; charge $ne$ sous $U$ volts → $nU$ eV.
