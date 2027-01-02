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

:::remarque Objectif du chapitre
Ce chapitre pose le vocabulaire de l’électromagnétisme : le **vecteur champ magnétique $\vec{B}$**, les lignes de champ, le champ magnétique terrestre, puis les champs créés par des courants (fil droit, spire, solénoïde) et la force subie par une charge en mouvement. Il prépare la loi de Laplace, le mouvement des particules chargées et l’induction.
:::

## Sources et mise en évidence

Un champ magnétique est créé par un **aimant** ou par un **courant électrique** (expérience d’Œrsted, 1820 : un fil parcouru par un courant fait dévier une aiguille aimantée placée à proximité). On le met en évidence avec une **aiguille aimantée** (petite boussole), qui s’oriente selon $\vec{B}$, ou avec de la limaille de fer, qui dessine les lignes de champ.

## Le vecteur champ magnétique

:::definition Champ magnétique
Le **champ magnétique** $\vec{B}$ est la grandeur vectorielle qui caractérise l’action magnétique en un point. Ses caractéristiques :
- **direction** : celle de l’axe d’une petite aiguille aimantée placée en ce point ;
- **sens** : du pôle sud vers le pôle nord de l’aiguille ;
- **valeur** : mesurée en tesla avec un teslamètre (sonde à effet Hall).

Si plusieurs sources agissent, le champ résultant est la **somme vectorielle** des champs (superposition).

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
| Imagerie par résonance magnétique (IRM) médicale | 1,5 à 3 T |
| IRM de recherche | jusqu’à une dizaine de teslas |
:::

:::formule Lignes de champ magnétique
- À l’extérieur de l’aimant, elles sont orientées du **pôle nord** vers le **pôle sud**.
- Elles sont **fermées** : à l’intérieur de l’aimant, elles reviennent du Sud au Nord (contrairement aux lignes de champ électrique qui s’échappent des charges positives).
- Leur densité représente l’**intensité** du champ : plus elles sont serrées, plus $B$ est grand.
- En un point, $\vec{B}$ est **tangent** à la ligne de champ.
- Dans une région où les lignes de champ sont des droites parallèles et équidistantes, le champ est **uniforme** (entre les branches d’un aimant en U, à l’intérieur d’un solénoïde).
:::

:::methode Déterminer le sens de $\vec{B}$ autour d’un fil
1. **Règle de la main droite** : le pouce prend le sens du courant, les doigts s’enroulent dans le sens des lignes de champ. (On peut aussi utiliser le **bonhomme d’Ampère** : couché sur le fil, le courant lui entrant par les pieds et sortant par la tête, il regarde le point considéré ; son bras gauche tendu indique le sens de $\vec{B}$.)
2. Pour une spire ou une bobine : les doigts suivent le courant dans les spires, le pouce donne le sens de $\vec{B}$ **à l’intérieur**. Les lignes de champ sortent par la **face nord** : c’est la face devant laquelle le courant tourne dans le sens inverse des aiguilles d’une montre.
3. Toujours flécher $\vec{B}$ sur le schéma.
:::

:::erreur Les erreurs qui coûtent des points
1. Confondre pôle géographique et pôle magnétique : le pôle nord de l’aiguille d’une boussole est attiré vers le **Nord géographique** ; le pôle magnétique terrestre situé près du Nord géographique est donc, au sens physique, un **pôle sud** magnétique.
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

:::formule Sens de la force : règle des trois doigts de la main droite
Le trièdre $(q\vec{v}, \vec{B}, \vec{F})$ est direct :
1. le **pouce** indique $q\vec{v}$ (le sens de $\vec{v}$ si $q > 0$, le sens opposé si $q < 0$) ;
2. l’**index** indique $\vec{B}$ ;
3. le **majeur** donne le sens de $\vec{F}$.

Pour une charge **négative** (électron), la force est donc **opposée** à celle que subirait une charge positive de même vitesse.
:::

:::remarque La force magnétique ne travaille jamais
$\vec{F} \perp \vec{v}$ à chaque instant : la force est toujours perpendiculaire au déplacement, elle ne fournit donc **aucun travail** et ne modifie pas l’énergie cinétique de la particule : la valeur de la vitesse reste constante, seule sa **direction** change. Dans un champ uniforme, une particule lancée perpendiculairement à $\vec{B}$ décrit un cercle (cyclotron, spectrographe de masse : voir le chapitre sur le mouvement d’une particule chargée).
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

:::formule Champ d’un fil rectiligne très long
Autour d’un fil droit parcouru par un courant $I$, à une distance $r$ du fil :

$$
B = \frac{\mu_0\,I}{2\pi\,r}
$$

avec $\mu_0 = 4\pi \times 10^{-7}$ T·m·A$^{-1}$ (perméabilité du vide).

Les lignes de champ sont des **cercles concentriques** centrés sur le fil, dans des plans perpendiculaires au fil. $B$ est proportionnel à $I$ et inversement proportionnel à $r$.
:::

:::exemple Fil de haute tension
Pour $I = 100$ A à $r = 1$ m :
$$
B = \frac{4\pi \times 10^{-7} \times 100}{2\pi \times 1} = 2{,}0 \times 10^{-5} \ \text{T}.
$$
Cette valeur est du même ordre que le champ magnétique terrestre : les lignes électriques modifient peu l’environnement magnétique à cette distance.
:::

### La spire circulaire et la bobine plate

:::formule Champ au centre
Au centre d’une spire circulaire de rayon $R$ parcourue par un courant $I$, le champ est perpendiculaire au plan de la spire et vaut :
$$
B = \frac{\mu_0\,I}{2R}
$$
Pour une bobine plate de $N$ spires : $B = \dfrac{\mu_0\,N\,I}{2R}$.
:::

### Le solénoïde (bobine)

:::formule Champ d’un solénoïde long
Un solénoïde de longueur $L$ grande devant son rayon ($L \geq 10R$ environ) comportant $N$ spires, parcouru par un courant $I$ :

$$
n = \frac{N}{L} \quad (\text{nombre de spires par unité de longueur, en m}^{-1})
$$

$$
\boxed{B = \mu_0\,n\,I}
$$

- À l’**intérieur** : $\vec{B}$ est **uniforme**, parallèle à l’axe et orienté selon la règle de la main droite.
- Aux **extrémités** : $B$ vaut environ la moitié de la valeur interne.
- À l’**extérieur** : le champ est faible et a la même allure que celui d’un aimant droit ; le solénoïde présente une face nord et une face sud.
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
La Terre se comporte comme un immense aimant droit dont l’axe est incliné d’une dizaine de degrés par rapport à l’axe de rotation :

- $B$ varie d’environ $3 \times 10^{-5}$ T près de l’équateur à $6 \times 10^{-5}$ T près des pôles ;
- le pôle magnétique situé dans l’Arctique, près du pôle Nord géographique, est au sens physique un **pôle sud** : il attire le pôle nord des aiguilles aimantées ;
- on décompose $\vec{B}$ en une **composante horizontale** $\vec{B}_h$ (qui oriente la boussole) et une composante verticale ;
- l’angle entre $\vec{B}$ et l’horizontale est l’**inclinaison** (nulle à l’équateur magnétique, 90° aux pôles magnétiques) ; l’angle entre le nord magnétique indiqué par la boussole et le nord géographique est la **déclinaison**.
:::

:::remarque Pourquoi la boussole sert-elle de navigation ?
Le champ terrestre, bien que faible, suffit à orienter une aiguille aimantée mobile autour d’un axe vertical : elle s’aligne sur $\vec{B}_h$. La boussole reste un outil de repérage pour la navigation et l’orientation, et les téléphones intègrent aujourd’hui des capteurs magnétiques (magnétomètres). Au Sénégal, proche de l’équateur magnétique, l’inclinaison est faible : $\vec{B}$ est presque horizontal.
:::

## Ce qu’il faut retenir

- $\vec{B}$ est un vecteur, mesuré en **tesla** : $1 \ \text{T} = 1 \ \text{N}/(\text{A} \cdot \text{m})$ ; champ terrestre $\approx 5 \times 10^{-5}$ T.
- Force sur une charge : $\vec{F} = q\vec{v} \wedge \vec{B}$, $F = qvB\sin\theta$ ; nulle si $\vec{v} \parallel \vec{B}$ ou $v = 0$, et **ne fournit jamais de travail**.
- Force sur un fil : $F = BIL\sin\theta$ (base des moteurs et haut-parleurs).
- Fil droit : $B = \mu_0 I / 2\pi r$ ; lignes circulaires, règle de la main droite.
- Spire (centre) : $B = \mu_0 I / 2R$ ; bobine plate : $B = \mu_0 N I / 2R$.
- Solénoïde : $B = \mu_0 n I$ avec $n = N/L$ en m$^{-1}$ ; champ intérieur uniforme.
- Magnétisme terrestre : $B \approx 5 \times 10^{-5}$ T ; la boussole s’aligne sur la composante horizontale ; inclinaison et déclinaison.
- Sens de la force sur une charge : règle des trois doigts de la main droite ($q\vec{v}$, $\vec{B}$, $\vec{F}$).
