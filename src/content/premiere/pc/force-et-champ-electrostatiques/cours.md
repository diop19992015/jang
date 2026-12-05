---
titre: P5. Force et champ électrostatiques
accroche: Loi de Coulomb · Champ électrostatique, lignes de champ · Champ uniforme
series: S1, S2, S3, S4, S5
ordre: 16
duree: 60
demo: false
objectifs:
  - Loi de Coulomb
  - Champ électrostatique, lignes de champ
  - Champ uniforme
---

:::remarque À quoi ça sert au BAC ?
Le champ électrostatique est le chapitre clé de l’électricité statique : on vous demande chaque année d’appliquer la **loi de Coulomb** (calcul de force entre deux charges), de définir le champ $\\vec{E}$, de dessiner les **lignes de champ** d’une charge ou d’un dipôle, puis de traiter le cas du **champ uniforme** (condensateur plan, forces égales et opposées). C’est aussi la porte d’entrée du chapitre suivant (travail et énergie potentielle électrostatique).
:::

## La loi de Coulomb

:::definition Force électrostatique
La force que deux charges électriques exercent l’une sur l’autre est appelée **force de Coulomb** : elle est attractive si les charges sont de signes contraires, répulsive si elles sont de même signe.
:::

:::formule Loi de Coulomb
$$
\boxed{F = k \frac{|q_1 \cdot q_2|}{d^{2}}}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Force électrostatique | $F$ | $\\mathrm{N}$ (newton) |
| Charges | $q_1$, $q_2$ | $\\mathrm{C}$ (coulomb) |
| Distance entre les charges | $d$ | $\\mathrm{m}$ |
| Constante de Coulomb | $k$ | $8{,}99 \\times 10^{9}\\ \\mathrm{N \\cdot m^{2} \\cdot C^{-2}} \\approx 9 \\times 10^{9}$ |
:::

:::methode Appliquer la loi de Coulomb
1. Convertir les charges en coulombs ($1\\ \\mathrm{\\mu C} = 10^{-6}\\ \\mathrm{C}$, $1\\ \\mathrm{nC} = 10^{-9}\\ \\mathrm{C}$).
2. Convertir la distance en mètres.
3. Appliquer $F = k|q_1q_2|/d^2$ (la valeur est **positive** : le sens est donné par le signe).
4. Préciser : **attraction** (signes contraires) ou **répulsion** (même signe).
:::

:::exemple Deux charges de $2\\ \\mathrm{\\mu C}$ et $-3\\ \\mathrm{\\mu C}$ séparées de $0{,}30\\ \\mathrm{m}$
$$
F = 9 \times 10^{9} \times \frac{2 \times 10^{-6} \times 3 \times 10^{-6}}{(0{,}30)^{2}} = 9 \times 10^{9} \times \frac{6 \times 10^{-12}}{0{,}09} = 0{,}6\ \mathrm{N}
$$

Signes contraires → force **attractive**.
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier le **carré** de la distance : c’est $d^2$, pas $d$.
2. Laisser les charges en $\\mathrm{\\mu C}$ sans convertir en $\\mathrm{C}$.
3. Oublier $k = 9 \\times 10^{9}$ (et ses unités $\\mathrm{N \\cdot m^2 \\cdot C^{-2}}$).
4. Confondre la **valeur** de $F$ (toujours $> 0$) et son **sens** (donné par les signes).
:::

## Le champ électrostatique

:::definition Champ électrostatique
Le **champ électrostatique** $\\vec{E}$ en un point est la force subie par une **charge test** $q_0$ positive, placée en ce point, rapportée à cette charge :

$$
\vec{E} = \frac{\vec{F}}{q_0}
$$

Le champ est une grandeur **vectorielle**, créée par les charges sources, indépendante de la charge test.
:::

:::formule Champ créé par une charge ponctuelle
$$
\boxed{E = k \frac{|q|}{d^{2}}}
$$

| Grandeur | Unité SI |
| --- | --- |
| $E$ (champ) | $\\mathrm{V \\cdot m^{-1}}$ ou $\\mathrm{N \\cdot C^{-1}}$ |
| $q$ | $\\mathrm{C}$ |
| $d$ (distance à la charge) | $\\mathrm{m}$ |
:::

:::methode Calculer et orienter un champ
1. Calculer la **valeur** : $E = k|q|/d^2$.
2. Donner le **sens** : radialement **extérieur** si $q > 0$, radialement **intérieur** si $q < 0$.
3. Utiliser ensuite $F = q_0 E$ pour la force sur une charge placée dans ce champ.
:::

:::exemple Champ à $0{,}20\\ \\mathrm{m}$ d’une charge $q = +4\\ \\mathrm{nC}$
$$
E = 9 \times 10^{9} \times \frac{4 \times 10^{-9}}{(0{,}20)^{2}} = \frac{36}{0{,}04} = 900\ \mathrm{V \cdot m^{-1}}
$$

Sens : radial, vers l’extérieur de $q$. La force sur $q_0 = +2\\ \\mathrm{nC}$ : $F = q_0E = 2 \\times 10^{-9} \\times 900 = 1{,}8 \\times 10^{-6}\\ \\mathrm{N}$.
:::

:::remarque Superposition des champs
Si plusieurs charges créent un champ en un point, le champ total est la **somme vectorielle** des champs individuels : $\\vec{E} = \\vec{E_1} + \\vec{E_2} + \\dots$ (en dessinant les vecteurs, pas en additionnant les valeurs).
:::

## Lignes de champ

:::definition Lignes de champ
Les **lignes de champ** sont des courbes dont la tangente en chaque point donne la direction du champ. Elles partent des charges **positives** et arrivent sur les charges **négatives**.
:::

:::formule Propriétés des lignes de champ
| Propriétés | Signification |
| --- | --- |
| Sens : de $+$ vers $-$ | sens du vecteur $\\vec{E}$ |
| Jamais deux lignes qui se croisent | $\\vec{E}$ a une direction unique |
| Plus elles sont **serrées**, plus $E$ est **grand** | densité ∝ intensité du champ |
| Perpendiculaires aux conducteurs | champ nul à l’intérieur d’un conducteur au repos |
| Radiales autour d’une charge ponctuelle | $\\vec{E}$ est radial |
:::

:::methode Dessiner le champ d’un dipôle
1. Tracer les lignes partant du $+$ et arrivant au $-$ (courbes fermées le long de l’axe puis en dehors).
2. En **milieu** du dipôle : les deux champs s’ajoutent dans le même sens (grand $E$).
3. À l’extérieur sur l’axe : les champs s’opposent (petit $E$).
4. Jamais de croisement, densité cohérente.
:::

:::exemple Trois configurations classiques
- Charge $+$ : lignes radiales **sortantes**.
- Charge $-$ : lignes radiales **entrantes**.
- Condensateur plan : lignes **parallèles, régulièrement espacées** (champ uniforme) entre les armatures.
:::

:::piege Ne pas confondre « lignes denses » et « lignes parallèles »
Des lignes parallèles (champ **uniforme**) ont toutes la même densité : $E$ est partout égal. Des lignes parallèles mais qui se resserrent indiqueraient un champ qui **augmente** : au programme, seul le cas uniforme (condensateur) est utilisé.
:::

## Le champ uniforme

:::definition Champ électrostatique uniforme
Un champ est **uniforme** lorsque son vecteur $\\vec{E}$ a la **même norme et la même direction** en tous points de la région étudiée (lignes de champ parallèles et équidistantes).
:::

:::formule Champ uniforme entre deux armatures planes
$$
\boxed{E = \frac{U}{d}}
$$

| Grandeur | Unité SI |
| --- | --- |
| $E$ | $\\mathrm{V \\cdot m^{-1}}$ |
| $U$ (tension entre les armatures) | $\\mathrm{V}$ |
| $d$ (distance entre les armatures) | $\\mathrm{m}$ |
:::

:::formule Force dans un champ uniforme
$$
F = q_0 E \qquad \text{et} \qquad W = F \cdot x \cdot \cos\theta
$$

La force est **constante** (car $E$ est constant) : le travail se calcule simplement, c’est la base du chapitre suivant.
:::

:::exemple Condensateur plan : $U = 12\\ \\mathrm{V}$, $d = 2{,}0\\ \\mathrm{cm} = 0{,}02\\ \\mathrm{m}$
$$
E = \frac{U}{d} = \frac{12}{0{,}02} = 600\ \mathrm{V \cdot m^{-1}}
$$

Force sur un ion $\\mathrm{Na^+}$ ($q = 1{,}6 \\times 10^{-19}\\ \\mathrm{C}$) :

$$
F = qE = 1{,}6 \times 10^{-19} \times 600 = 9{,}6 \times 10^{-17}\ \mathrm{N}
$$
:::

:::remarque Pourquoi parler de condensateur ?
Entre les deux armatures d’un **condensateur plan**, le champ est parfaitement uniforme : c’est le cas d’école idéal pour calculer $E = U/d$ puis $F = qE$ (ions dans un champ, étude des particules chargées). Le chapitre des condensateurs (P8) y revient avec l’énergie emmagasinée.
:::

## Ce qu’il faut retenir

- Loi de Coulomb : $F = k|q_1q_2|/d^2$ ($k = 9 \\times 10^{9}\\ \\mathrm{N \\cdot m^2 \\cdot C^{-2}}$), SI, $d$ en mètres.
- $\\vec{E} = \\vec{F}/q_0$ ; champ d’une charge : $E = k|q|/d^2$ ; sens radial ($+$ sortant, $-$ entrant).
- Superposition : $\\vec{E}$ total = somme **vectorielle**.
- Lignes de champ : de $+$ vers $-$, ne se croisent pas, densité ∝ intensité.
- Champ uniforme : $E = U/d$ ; force $F = q_0E$ constante.
- Unités : $F$ en $\\mathrm{N}$, $q$ en $\\mathrm{C}$, $E$ en $\\mathrm{V \\cdot m^{-1}}$, $d$ en $\\mathrm{m}$.
