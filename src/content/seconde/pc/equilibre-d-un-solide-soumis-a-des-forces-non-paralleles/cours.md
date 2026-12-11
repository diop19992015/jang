---
titre: P11. Équilibre d’un solide soumis à des forces non parallèles
accroche: Composition de forces · Conditions d’équilibre d’un solide
series: S1, S2, S3, S4, S5, STIDD
ordre: 21
duree: 60
demo: false
objectifs:
  - Composition de forces
  - Conditions d’équilibre d’un solide
---

:::remarque À quoi ça sert au BAC ?
Les conditions d’équilibre d’un solide sous forces non parallèles sont le cœur des sujets de mécanique au BAC S : le pont, le tir d’arc, le plateau de jeu, la balance de Roberval… Savoir composer des forces et écrire $\sum \vec{F} = \vec{0}$ dans chaque direction permet de gagner les points de dynamique et de préparer les exercices de moments.
:::

## Composition de forces

:::definition Composition de forces
La **composition** de forces consiste à remplacer plusieurs forces appliquées à un même solide par une seule force équivalente, la **résultante**, qui produit le même effet.
:::

:::formule Résultante de deux forces
- Forces de **même direction** : $R = F_1 + F_2$ (même sens) ou $R = |F_1 - F_2|$ (sens opposés).
- Forces **perpendiculaires** : théorème de Pythagore :

$$
R = \sqrt{F_1^2 + F_2^2}
$$

- Forces **quelconques** : règle du parallélogramme (ou de la triangle des forces), construction graphique à une échelle donnée.
:::

:::exemple Deux forces perpendiculaires
$\vec{F_1} = 30\ \mathrm{N}$ vers l’est, $\vec{F_2} = 40\ \mathrm{N}$ vers le nord :

$$
R = \sqrt{30^2 + 40^2} = \sqrt{2500} = 50\ \mathrm{N}
$$

La résultante fait un angle avec l’est : $\tan\alpha = 40/30$, soit $\alpha \approx 53{,}1^\circ$ vers le nord-est.
:::

:::methode Construire la résultante graphiquement
1. Choisir une échelle ($1\ \mathrm{cm} \leftrightarrow 20\ \mathrm{N}$).
2. Tracer $\vec{F_1}$ depuis le point O, puis $\vec{F_2}$ **à partir de l’extrémité** de $\vec{F_1}$ (règle du triangle).
3. Relier O à l’extrémité de $\vec{F_2}$ : ce vecteur est la **résultante** $\vec{R}$.
4. Mesurer sa longueur et la convertir avec l’échelle ; donner le sens.
:::

:::erreur Les erreurs qui coûtent des points
1. Additionner algébriquement deux forces **non alignées** : $30 + 40 = 70\ \mathrm{N}$ est faux, c’est $50\ \mathrm{N}$.
2. Oublier l’échelle ou le sens de la résultante.
3. Confondre la résultante (une force) et la somme vectorielle (opération).
:::

## Conditions d’équilibre d’un solide

:::formule Conditions d’équilibre
Un solide est en **équilibre** dans un référentiel si les deux conditions sont réunies :

1. **Équilibre de translation** : la résultante des forces est nulle,

$$
\sum \vec{F} = \vec{0}
$$

2. **Équilibre de rotation** : la somme des moments est nulle (autour de n’importe quel axe),

$$
\sum M = 0
$$

:::

:::remarque Deux conditions indépendantes
Un solide peut vérifier l’une sans l’autre : une roue libre (résultante nulle mais moment non nul) tourne ; un levier bloqué à l’axe peut avoir des forces qui ne s’équilibrent pas en translation. Au BAC, on écrit **toujours les deux** quand l’énoncé demande l’équilibre complet.
:::

:::methode Résoudre un problème d’équilibre
1. **Choisir le solide** à étudier et **isoler** le diagramme : tracer toutes les forces qui s’y appliquent (poids, tensions, réactions).
2. Décomposer chaque force selon deux axes (horizontal $x$ et vertical $y$).
3. Écrire $\sum F_x = 0$ et $\sum F_y = 0$.
4. Si besoin, écrire $\sum M = 0$ autour d’un point bien choisi (celui qui élimine une inconnue).
5. Résoudre le système, vérifier les unités et la cohérence.
:::

:::exemple Le plateau suspendu
Un plateau de masse $m = 2\ \mathrm{kg}$ est suspendu par deux cordes à $30^\circ$ de la verticale. $P = 2 \times 9{,}8 = 19{,}6\ \mathrm{N}$.

Équilibre vertical : $2T\cos30° = P$ car les deux tensions ont une composante verticale $T\cos30°$.

$$
T = \frac{P}{2\cos30°} = \frac{19{,}6}{2 \times 0{,}866} \approx 11{,}3\ \mathrm{N}
$$

Les composantes horizontales ($T\sin30°$ opposées) se compensent : $\sum F_x = 0$ vérifié.
:::

:::exemple Le tir d’arc
L’archer tire la corde avec $F = 80\ \mathrm{N}$ à $60^\circ$ de la flèche. La flèche avance grâce à la composante **longitudinale** : $F_x = F\cos60° = 40\ \mathrm{N}$. La composante perpendiculaire ($F\sin60° \approx 69\ \mathrm{N}$) est compensée par la main : $\sum F_y = 0$.
:::

:::piege Le solide à isoler
Avant tout calcul, demande-toi **quel corps** tu étudies : le nœud où se rejoignent les fils, le point d’application des forces, ou l’objet entier. Les forces qui s’appliquent **ailleurs** n’entrent pas dans le bilan du solide choisi.
:::

## Applications classiques

:::formule Forces en équilibre : tableau
| Situation | Forces | Conditions utilisées |
| --- | --- | --- |
| Objet suspendu à un fil vertical | $P$ (bas), $T$ (haut) | $T = P$ |
| Objet posé sur un plan | $P$ (bas), réaction (perpendiculaire), frottement | $\sum F_x = 0$, $\sum F_y = 0$ |
| Cordes symétriques | tensions égales par symétrie | $2T\cos\theta = P$ |
| Forces concourantes en un point | $F_1$, $F_2$, $F_3$ | triangle des forces fermé |
:::

:::remarque Le pont de Dakar
Les câbles d’un pont en arc exercent des tensions **inclinées** sur le tablier : leurs composantes verticales soutiennent le poids du pont, leurs composantes horizontales se compensent de part et d’autre. C’est exactement $\sum F_x = 0$ et $\sum F_y = 0$ appliqués à chaque pylône.
:::

## Ce qu’il faut retenir

- **Composition** : forces alignées → addition/soustraction ; perpendiculaires → Pythagore ; quelconques → parallélogramme (graphique, à l’échelle).
- **Équilibre** : $\sum \vec{F} = \vec{0}$ (translation) **et** $\sum M = 0$ (rotation).
- Méthode : isoler le solide → décomposer les forces sur deux axes → écrire les deux équations → résoudre.
- Décomposition : $F_x = F\cos\theta$, $F_y = F\sin\theta$ (avec $\theta$ l’angle à l’axe).
- Symétrie = forces égales ; ne jamais additionner des forces non alignées.
- Toujours écrire les unités ($\mathrm{N}$, $\mathrm{N \cdot m}$) et vérifier la cohérence des ordres de grandeur.
