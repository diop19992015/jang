---
titre: Équations, inéquations, systèmes
accroche: Équations se ramenant au second degré · Équations irrationnelles et avec paramètre · Systèmes linéaires (pivot de Gauss) · Programmation linéaire
series: S1, S2, S3, S4, S5, STIDD
ordre: 28
duree: 45
demo: false
objectifs:
  - Équations se ramenant au second degré
  - Équations irrationnelles et avec paramètre
  - Systèmes linéaires (pivot de Gauss)
  - Programmation linéaire
---

:::remarque À quoi ça sert au BAC ?
Ce chapitre regroupe les trois types d'algèbre qui reviennent partout : les équations du second degré (racines, discriminant, signe du trinôme), les systèmes linéaires (pivot de Gauss, indispensable en géométrie et en physique) et la programmation linéaire (optimisation sous contraintes, objet des sujets « modèle de BAC »). Chaque partie vaut des points indépendants et méthodiques : la méthode est toujours la même, seule la technique change. Les séries S et L y trouvent chacune leurs exercices.

:::

## Équations se ramenant au second degré

:::formule Résolution complète
Pour $ax^2 + bx + c = 0$ avec $a \neq 0$ :
- $\Delta = b^2 - 4ac$ ;
- $\Delta > 0$ : $x_1 = \dfrac{-b - \sqrt{\Delta}}{2a}$ et $x_2 = \dfrac{-b + \sqrt{\Delta}}{2a}$ ;
- $\Delta = 0$ : une solution double $x_0 = -\dfrac{b}{2a}$ ;
- $\Delta < 0$ : **aucune solution réelle**.
:::

:::methode Traiter une équation « qui ressemble au second degré »
1. **Mettre tout d'un côté** : $= 0$ ;
2. **repérer la structure** : second degré en $x$, ou ramenable (division par une puissance de $x$ — vérifier que $x \neq 0$) ;
3. calculer $\Delta$ ;
4. donner les solutions **sans oublier les contraintes** (dénominateurs non nuls, racines positives).
:::

:::exemple Équation réciproque
$$
2x^2 - 5x + 2 = 0 \qquad \Delta = 25 - 16 = 9 > 0
$$
$$
x = \frac{5 \pm 3}{4} \quad \Rightarrow \quad x_1 = \frac{1}{2}, \quad x_2 = 2.
$$
:::

:::erreur Erreurs classiques
1. Oublier le signe de $a$ dans $\dfrac{-b \pm \sqrt{\Delta}}{2a}$ (le dénominateur est $2a$, pas $2$).
2. Diviser une équation par $x$ sans traiter le cas $x = 0$ (solution perdue !).
3. Accepter une solution qui vérifie une contrainte (dénominateur nul, racine d'un négatif).
:::

## Équations irrationnelles et avec paramètre

:::methode Équation irrationnelle
Lever les radicales **en précisant les conditions** :
1. isoler un radical ;
2. élever au carré (en imposant la condition de validité : radicande $\geq 0$) ;
3. résoudre l'équation obtenue ;
4. **vérifier** les solutions dans l'équation initiale (le carré peut créer des solutions parasites).

*Exemple :* $\sqrt{x + 5} = x - 1$ impose $x \geq 1$ ; en élevant au carré : $x + 5 = x^2 - 2x + 1$, donc $x^2 - 3x - 4 = 0$, $x = 4$ ou $x = -1$. Seul $x = 4$ vérifie $x \geq 1$ et l'équation ($\sqrt{9} = 3 = 4 - 1$ $ \checkmark$).
:::

:::methode Équation avec paramètre
Traiter selon la valeur du paramètre (souvent $a$ ou $m$) :
1. identifier le **degré** selon le paramètre (ex. $ax^2 + x - 1 = 0$ : second degré si $a \neq 0$, premier si $a = 0$) ;
2. traiter **chaque cas** : $a = 0$ séparément, puis $a \neq 0$ avec $\Delta(a)$ ;
3. donner les solutions **en fonction du paramètre** avec la condition associée.
:::

:::exemple Équation paramétrée
$$
ax^2 + 2x + 1 = 0
$$
- si $a = 0$ : $2x + 1 = 0$, donc $x = -\dfrac{1}{2}$ ;
- si $a \neq 0$ : $\Delta = 4 - 4a = 4(1 - a)$ :
  - $a < 1$ : deux solutions $x = \dfrac{-1 \pm \sqrt{1 - a}}{a}$ ;
  - $a = 1$ : une solution $x = -1$ ;
  - $a > 1$ : aucune solution réelle.
:::

## Systèmes linéaires : pivot de Gauss

:::definition Système linéaire
Un système linéaire à $n$ inconnues est une suite de $m$ équations du premier degré en les inconnues. Le **pivot** consiste à éliminer successivement les inconnues par combinaisons linéaires d'équations.
:::

:::methode Pivot de Gauss (algorithme)
1. Ranger le système sous **forme échelonnée** (les inconnues en escalier).
2. **Pivoter** : choisir une équation dont le coefficient de l'inconnue à éliminer est non nul ; remplacer les autres équations par (elles) $-$ (coefficient) × (équation pivot).
3. Remonter ensuite : résoudre la dernière équation, puis remonter en substituant.
4. Conclure : solution **unique**, **impossible** (ex. $0 = 1$) ou **infinie** (relation libre).
:::

:::exemple Système $2 \times 2$
$$
\begin{cases} 2x + y = 7 \\ 3x - y = 8 \end{cases}
$$
Addition des deux équations : $5x = 15$, donc $x = 3$ ; puis $y = 7 - 6 = 1$.

Solution : $(x\,;y) = (3\,;1)$, vérification : $2 \times 3 + 1 = 7$ $ \checkmark$ et $3 \times 3 - 1 = 8$ $ \checkmark$
:::

:::remarque Matrice et rang
On peut noter le système sous forme matricielle $AX = B$ : le système admet une solution **unique** si et seulement si la matrice $A$ est **carrée inversible** (rang complet). Sinon : pas de solution ou infinité de solutions.
:::

## Programmation linéaire

:::definition Problème de programmation linéaire
**Maximiser (ou minimiser) une fonction linéaire** $z = ax + by$ sous des **contraintes linéaires** (inéquations), c'est-à-dire dans un domaine polygonal appelé **polygone admissible**.
:::

:::methode Méthode graphique (pas à pas)
1. **Traduire** chaque contrainte en inégalité et tracer la droite frontière (en pointillé si la borne est stricte).
2. **Déterminer le domaine admissible** : intersection des demi-plans (tester un point, souvent $(0\,;0)$).
3. Le domaine est un **polygone** (convexe) : ses sommets sont les **points candidats**.
4. **Calculer $z$ en chaque sommet** et comparer.
5. Le **maximum et le minimum** s'atteignent à des sommets (théorème) : conclure avec l'interprétation.
:::

:::exemple Mini-exemple
Maximiser $z = 3x + 2y$ sous $x + y \leq 4$, $x \geq 0$, $y \geq 0$. Les sommets sont $(0\,;0)$, $(4\,;0)$, $(0\,;4)$, $(2\,;2)$… selon les contraintes ; on calcule $z$ en chacun et on retient le plus grand.
:::

:::erreur Erreurs classiques
1. Oublier une contrainte (souvent $x \geq 0$, $y \geq 0$) : le domaine est incomplet.
2. Tracer le mauvais demi-plan (ne pas tester un point).
3. Chercher le maximum **au milieu** du domaine : il est toujours sur un **sommet**.
4. Donner la valeur de $z$ sans donner les **coordonnées** du point optimal.
:::

## Ce qu'il faut retenir

- Second degré : $\Delta = b^2 - 4ac$ ; solutions $\dfrac{-b \pm \sqrt{\Delta}}{2a}$ ; $\Delta < 0 \Rightarrow$ aucune solution réelle.
- Équations irrationnelles : isoler, élever au carré (avec condition), **vérifier** les solutions.
- Équations avec paramètre : distinguer les cas selon le degré **et** selon $\Delta$.
- Pivot de Gauss : éliminer une inconnue à la fois, remonter, conclure (unique / impossible / infinité).
- Programmation linéaire : domaine admissible, sommets, calcul de $z$ en chaque sommet, conclusion.
- Maximum/minimum d'une fonction linéaire : toujours **atteints à un sommet** du domaine.
