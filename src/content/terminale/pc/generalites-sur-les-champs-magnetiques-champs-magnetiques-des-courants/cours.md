---
titre: P5. Généralités sur les champs magnétiques – Champs magnétiques des courants
accroche: Vecteur champ magnétique · Champ d’un solénoïde · Champ magnétique terrestre
series: S1, S2, S3, S4, S5, STIDD
ordre: 15
duree: 60
demo: false
statut: publie
objectifs:
  - Vecteur champ magnétique
  - Champ d’un solénoïde
  - Champ magnétique terrestre
partie: Physique — Électromagnétisme
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque À quoi ça sert au BAC ?
Ce chapitre pose le vocabulaire de tout l’électromagnétisme : le **vecteur $\vec{B}$**, la force subie par une charge en mouvement, puis le champ produit par un courant (fil droit, solénoïde). Le BAC revient sur ces trois points chaque année : dessiner $\vec{B}$, calculer $B = \mu_0 n I$ ou $B = \mu_0 I / 2\pi r$, et relier le champ magnétique terrestre à la boussole. C’est aussi la porte d’entrée de la loi de Laplace et de l’induction.
:::

## Le vecteur champ magnétique

:::definition Champ magnétique
Le **champ magnétique** $\vec{B}$ est la grandeur vectorielle qui caractérise l’action magnétique en un point. Il se définit par la force qu’il exerce sur une charge en mouvement : c’est une grandeur mesurable par ses effets.

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Champ magnétique | $B$ | tesla (T) |
| Courant | $I$ | ampère (A) |
| Distance | $r$ | mètre (m) |
| Force magnétique | $F$ | newton (N) |
:::

:::formule Repères de valeur
$$
1 \ \text{T} = 1 \ \frac{\text{N}}{\text{A} \cdot \text{m}}
$$

| Situation | $B$ |
| --- | --- |
| Champ magnétique terrestre | $\approx 5 \times 10^{-5}$ T |
| Aimant de réfrigérateur | $\approx 5 \times 10^{-3}$ T |
| Aimant de laboratoire | 0,1 à 1 T |
| Résonance magnétique médicale | 1,5 à 3 T |
| Aimant de MRI de recherche | jusqu’à 11 T |
:::

:::formule Lignes de champ magnétique
- Elles partent du **pôle Nord** de l’aimant et rejoignent le **pôle Sud** à l’extérieur du corps.
- Elles sont **fermées** : à l’intérieur de l’aimant, elles reviennent du Sud au Nord (contrairement aux lignes de champ électrique qui s’échappent des charges positives).
- Leur densité représente l’**intensité** du champ : plus elles sont serrées, plus $B$ est grand.
- En un point, $\vec{B}$ est **tangente** à la ligne de champ.
:::

:::methode Déterminer le sens de $\vec{B}$ autour d’un fil
1. **Règle de la main droite** : le pouce prend le sens du courant, les doigts s’enroulent dans le sens des lignes de champ.
2. Autour d’une bobine : les doigts suivent le courant qui parcourt les spires, le pouce donne le sens de $\vec{B}$ **à l’intérieur** de la bobine (sens Nord magnétique).
3. Toujours noter le sens sur le schéma : un $\vec{B}$ sans flèche ne rapporte rien au BAC.
:::

:::erreur Les erreurs qui coûtent des points
1. Confondre le **pôle géographique Nord** et le **pôle Nord magnétique** : la boussole pointe vers le Nord géographique parce que son pôle Nord magnétique est en fait un pôle Sud magnétique !
2. Oublier le sens : $\vec{B}$ est un vecteur, il faut le flécher.
3. Écrire $\vec{B}$ tangent aux lignes **à l’intérieur** d’un aimant sans préciser qu’elles y vont du Sud au Nord.
:::

## Force magnétique sur une charge en mouvement

:::formule Force de Lorentz (partie magnétique)
Une particule de charge $q$ se déplaçant avec la vitesse $\vec{v}$ dans un champ $\vec{B}$ subit :

$$
\vec{F} = q\,\vec{v} \wedge \vec{B}
$$

$$
F = q\,v\,B\,\sin\theta
$$

où $\theta$ est l’angle entre $\vec{v}$ et $\vec{B}$.

| Cas | Résultat |
| --- | --- |
| $\vec{v} \parallel \vec{B}$ ($\theta = 0$) | $F = 0$ : pas de force |
| $\vec{v} \perp \vec{B}$ ($\theta = 90°$) | $F = qvB$ : force maximale |
| Charge au repos ($v = 0$) | $F = 0$ : le champ magnétique n’agit pas sur une charge immobile |
:::

:::formule Sens de la force : règle de la main gauche (charge positive)
1. Le champ $\vec{B}$ entre par la **paume**.
2. Le pouce indique la vitesse $\vec{v}$ (ou le courant $I$).
3. L’index donne la force $\vec{F}$.

Pour une charge **négative** (électron), la force est **inversée** : il suffit d’appliquer la règle puis d’orienter la force à l’opposé.
:::

:::remarque La force magnétique ne travaille jamais
$\vec{F} \perp \vec{v}$ à chaque instant : la force est toujours perpendiculaire au déplacement, elle ne fournit donc **aucun travail** et ne modifie pas l’énergie cinétique de la particule (elle change seulement le sens de la vitesse). C’est le principe des trajectoires circulaires utilisées dans les accélérateurs de particules.
:::

## Force sur un conducteur parcouru par un courant

:::formule Force de Laplace sur un fil droit
Un conducteur de longueur $L$, parcouru par un courant $I$, placé dans un champ magnétique uniforme $\vec{B}$ :

$$
\vec{F} = I\,\vec{L} \wedge \vec{B}, \qquad F = B\,I\,L\,\sin\theta
$$

$\theta$ = angle entre le conducteur et $\vec{B}$. Cette force est la base des **moteurs électriques** et des **haut-parleurs** (chapitre suivant).
:::

:::exemple Calcul rapide
Un fil de 10 cm ($L = 0{,}10$ m) portant $I = 2$ A, perpendiculaire à un champ $B = 0{,}5$ T :
$$
F = BIL = 0{,}5 \times 2 \times 0{,}10 = 0{,}10 \ \text{N}.
$$
Force modeste, mais multipliable par le nombre de spires : c’est ainsi qu’on obtient des forces utiles dans les machines.
:::

## Champ magnétique créé par un courant

### Le fil droit

:::formule Champ d’un fil conducteur infini
autour d’un fil droit parcouru par un courant $I$, à une distance $r$ :

$$
B = \frac{\mu_0\,I}{2\pi\,r}
$$

avec $\mu_0 = 4\pi \times 10^{-7}$ T·m·A$^{-1}$ (perméabilité du vide).

Les lignes de champ sont des **cercles concentriques** centrés sur le fil, dans un plan perpendiculaire au fil.
:::

:::exemple Fil de haute tension
Pour $I = 100$ A à $r = 1$ m :
$$
B = \frac{4\pi \times 10^{-7} \times 100}{2\pi \times 1} = 2{,}0 \times 10^{-5} \ \text{T}.
$$
Cette valeur est du même ordre que le champ magnétique terrestre : les lignes électriques modifient peu l’environnement magnétique à cette distance.
:::

### Le solénoïde (bobine)

:::formule Champ d’un solénoïde long
Un solénoïde de longueur $L$ comportant $N$ spires parcouru par un courant $I$ :

$$
n = \frac{N}{L} \quad (\text{nombre de spires par unité de longueur, en m}^{-1})
$$

$$
\boxed{B = \mu_0\,n\,I}
$$

- À l’**intérieur** : $\vec{B}$ est **uniforme**, parallèle à l’axe et orienté selon la règle de la main droite.
- Aux **extrémités** : $B$ vaut environ la moitié de la valeur interne.
- À l’**extérieur** : le champ est faible et se comporte comme celui d’un aimant en barre.
:::

:::methode Calculer le champ d’une bobine
1. Calculer $n = N/L$ en **spires par mètre** (convertir cm en m !).
2. Appliquer $B = \mu_0 n I$.
3. Vérifier l’unité : $[\mu_0][n][I] = (\text{T·m·A}^{-1})(\text{m}^{-1})(\text{A}) = \text{T}$. ✓
4. Donner le sens de $\vec{B}$ avec la règle de la main droite.
:::

:::exemple Bobine de laboratoire
$N = 500$ spires sur $L = 0{,}25$ m, $I = 4$ A :
$$
n = \frac{500}{0{,}25} = 2\,000 \ \text{m}^{-1}, \qquad
B = 4\pi \times 10^{-7} \times 2\,000 \times 4 = 1{,}0 \times 10^{-2} \ \text{T}.
$$
Soit $B = 10$ mT : un champ mille fois plus intense que le champ terrestre.
:::

:::piege L’unité de $n$
$n$ s’exprime en **spires par mètre**, pas par centimètre. Convertir 25 cm en 0,25 m avant de calculer est la source d’erreur n°1 de ce chapitre.
:::

## Le champ magnétique terrestre

:::definition Magnétisme terrestre
La Terre se comporte comme un immense aimant dont l’axe est légèrement incliné par rapport à l’axe de rotation :

- $B \approx 5 \times 10^{-5}$ T à l’équateur, $\approx 6{,}5 \times 10^{-5}$ T aux pôles ;
- le **pôle Nord magnétique** se trouve en réalité dans l’Arctique canadien, non loin du pôle géographique ;
- la boussole s’aligne sur $\vec{B}$ : son pôle Nord magnétique est attiré par le pôle Sud magnétique terrestre, donc elle pointe vers le Nord géographique ;
- l’angle entre $\vec{B}$ et l’horizontale est l’**inclinaison magnétique** (0° à l’équateur, 90° aux pôles).
:::

:::remarque Pourquoi la boussole sert-elle de navigation ?
Le champ terrestre est suffisamment intense et stable pour orienter une aiguille aimantée. Au Sénégal comme ailleurs, la boussole reste un outil de repérage de base pour les relevés, la navigation côtière et l’orientation en zone rurale — même si les téléphones intègrent aujourd’hui des capteurs magnétiques numériques (magnétomètres).
:::

## Ce qu’il faut retenir

- $\vec{B}$ est un vecteur, mesuré en **tesla** : $1 \ \text{T} = 1 \ \text{N}/(\text{A} \cdot \text{m})$ ; champ terrestre $\approx 5 \times 10^{-5}$ T.
- Force sur une charge : $\vec{F} = q\vec{v} \wedge \vec{B}$, $F = qvB\sin\theta$ ; nulle si $\vec{v} \parallel \vec{B}$ ou $v = 0$, et **ne fournit jamais de travail**.
- Force sur un fil : $F = BIL\sin\theta$ (base des moteurs et haut-parleurs).
- Fil droit : $B = \mu_0 I / 2\pi r$ ; lignes circulaires, règle de la main droite.
- Solénoïde : $B = \mu_0 n I$ avec $n = N/L$ en m$^{-1}$ ; champ intérieur uniforme.
- Magnétisme terrestre : $B \approx 5 \times 10^{-5}$ T, boussole alignée sur $\vec{B}$.
