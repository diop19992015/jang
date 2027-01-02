---
titre: Méthodes de résolution d’un système d’équations ou d’inéquations du premier degré à deux inconnues
accroche: Substitution, addition, méthode graphique · Inéquations et régions du plan
series: L1a, L1b, L'1, L2, LA, STEG
ordre: 6
duree: 45
demo: false
statut: publie
objectifs:
  - Substitution, addition, méthode graphique
  - Inéquations et régions du plan
partie: Les huit chapitres du programme
source: https://samacours.com/programmes/seconde/mathematiques
---

:::remarque À quoi ça sert au BAC ?
Résoudre un système de deux équations à deux inconnues est un classique du BAC de série L : mélange de deux alliages, bilan d’une association, rencontre de deux voitures. La méthode graphique, elle, permet de résoudre un problème sans calcul lourd et de visualiser les régions définies par des inéquations.
:::

## Résoudre un système par substitution

:::definition Système
Un système de deux équations à deux inconnues $x$ et $y$ s’écrit :

$$
\begin{cases} a_1x+b_1y=c_1 \\ a_2x+b_2y=c_2 \end{cases}
$$

Une **solution** est un couple $(x\,;y)$ vérifiant les deux équations simultanément.
:::

:::methode Méthode de substitution
1. Résoudre l’une des équations par rapport à une inconnue (la plus simple).
2. Remplacer cette expression dans la seconde équation.
3. Résoudre l’équation à une inconnue obtenue.
4. Revenir à la première équation pour trouver l’autre inconnue.
5. Vérifier le couple dans le système.
:::

:::exemple Substitution
$$
\begin{cases} x+y=10 \\ 2x+y=15 \end{cases}
$$

De la première : $y=10-x$. En substituant : $2x+(10-x)=15$, donc $x=5$, puis $y=10-5=5$.

Solution : $(5\,;5)$.
:::

## Résoudre un système par addition

:::methode Méthode d’addition (ou d’élimination)
1. Multiplier les équations par des coefficients convenables pour qu’une inconnue ait des coefficients opposés.
2. Ajouter ou soustraire les équations : l’inconnue disparaît.
3. Résoudre l’équation obtenue, puis revenir à l’autre inconnue.
4. Vérifier la solution.
:::

:::exemple Addition
$$
\begin{cases} 3x+2y=12 \\ 3x-y=3 \end{cases}
$$

On soustrait la seconde à la première : $(3x+2y)-(3x-y)=12-3$, donc $3y=9$ et $y=3$. Puis $3x-3=3$ donne $x=2$.

Solution : $(2\,;3)$.
:::

:::erreur Attention
Un système n’a pas toujours une solution unique : si après élimination on obtient une égalité fausse ($0=5$), le système est **incompatible** (aucune solution). Si on obtient $0=0$, le système a une infinité de solutions (les deux équations sont proportionnelles).
:::

## Méthode graphique

:::methode Résoudre graphiquement
1. Tracer la droite $D_1$ de la première équation (deux points suffisent).
2. Tracer la droite $D_2$ de la seconde équation.
3. Lire les coordonnées du point d’intersection : c’est la solution.
4. Si les droites sont parallèles : pas de solution. Si elles sont confondues : infinité de solutions.
:::

:::exemple Lecture graphique
Les droites $y=2x+1$ et $y=-x+7$ se croisent au point $(2\,;5)$ : c’est la solution du système correspondant.
:::

:::remarque Précision
La méthode graphique n’est exacte que si l’intersection tombe sur des graduations. Sinon, on la confirme par le calcul : c’est souvent ce qu’on demande au BAC (« vérifier par le calcul la lecture graphique »).
:::

## Inéquations et régions du plan

:::definition Région du plan
L’ensemble des points $(x\,;y)$ vérifiant une inéquation du premier degré est un **demi-plan** : il est délimité par la droite d’équation associée (l’égalité).

- **Ligne pleine** : la droite appartient à la solution ($\leq$ ou $\geq$).
- **Ligne pointillée** : la droite est exclue ($<$ ou $>$).
:::

:::methode Représenter une inéquation
1. Tracer la droite $ax+by=c$ (pleine ou pointillée selon le signe).
2. Choisir un point test non sur la droite, par exemple l’origine $(0\,;0)$.
3. Vérifier si ce point vérifie l’inéquation : si oui, la région solution contient l’origine ; sinon, c’est l’autre côté.
:::

:::exemple Tracer $2x+y\leq 6$
On trace la droite $2x+y=6$ (pleine, car $\leq$). Avec $(0\,;0)$ : $0\leq 6$ est vrai, donc la région solution est celle qui contient l’origine.
:::

:::piege Point test sur la droite
Si le point choisi est sur la droite (par exemple $(3\,;0)$ pour $2x+y=6$), il ne permet pas de décider : il faut en choisir un autre, comme l’origine.
:::

:::methode Système d’inéquations
1. Tracer chaque demi-plan.
2. La solution du système est l’**intersection** des demi-plans : la zone commune à toutes les régions.
3. Si la zone est fermée et bornée, on parle de polygone de contraintes (utile en programmation linéaire).
:::

:::exemple Système
$$
\begin{cases} x\geq 0 \\ y\geq 0 \\ x+y\leq 5 \end{cases}
$$

La région est le triangle de sommets $(0\,;0)$, $(5\,;0)$ et $(0\,;5)$, côtés compris, situé dans le premier quadrant.
:::

## Vocabulaire du chapitre

- **Système** : ensemble de plusieurs équations à satisfaire simultanément.
- **Substitution** : remplacer une inconnue par son expression.
- **Élimination** : faire disparaître une inconnue par addition.
- **Système compatible** : admet au moins une solution.
- **Système incompatible** : n’admet aucune solution.
- **Demi-plan** : ensemble des points d’un côté d’une droite.

## Ce qu’il faut retenir

- Deux méthodes algébriques : substitution et addition (élimination).
- Vérifier toujours la solution dans les deux équations.
- Système incompatible : égalité fausse après élimination ; infinité de solutions : $0=0$.
- Graphiquement, la solution est l’intersection des deux droites.
- Une inéquation définit un demi-plan ; le système correspond à l’intersection des demi-plans.
- Ligne pleine si $\leq$ ou $\geq$, ligne pointillée si $<$ ou $>$.
