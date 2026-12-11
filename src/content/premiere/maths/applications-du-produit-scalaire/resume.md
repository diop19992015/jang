---
titre: Applications du produit scalaire
accroche: Distance d’un point à une droite · Lignes de niveau
series: S1, S3, STIDD
ordre: 15
duree: 45
demo: false
objectifs:
  - Distance d’un point à une droite
  - Lignes de niveau
---

## L’essentiel du chapitre

:::formule Distance d’un point à une droite
Pour $(D): ax+by+c=0$ et $M(x_M\,;\,y_M)$ :
$$
\boxed{d\big(M\,;(D)\big) = \frac{|a x_M + b y_M + c|}{\sqrt{a^2+b^2}}}
$$
:::

:::formule Version vectorielle
Avec $A \in (D)$ et $\vec{n}$ normal non nul à $(D)$ :
$$
d\big(M\,;(D)\big) = \frac{|\vec{AM}\cdot\vec{n}|}{\|\vec{n}\|}
$$
:::

:::formule Repères dans la droite $ax+by+c=0$
- vecteur **normal** : $\vec{n}(a\,;\,b)$ ;
- vecteur **directeur** : $\vec{d}(-b\,;\,a)$ ;
- $\vec{u}\perp\vec{v} \iff \vec{u}\cdot\vec{v}=0$.
:::

:::formule Lignes de niveau
Pour $f$ définie sur le plan, la ligne de niveau d’ordre $k$ est l’ensemble des points où $f(x\,;\,y)=k$.

| $f(x\,;\,y)$ | Ligne de niveau | Courbe |
| --- | --- | --- |
| $x^2+y^2$ | $x^2+y^2=k$ | cercle de rayon $\sqrt{k}$ |
| $xy$ | $xy=k$ | hyperbole |
| $ax+by$ | $ax+by=k$ | droite parallèle à $ax+by=0$ |
:::

## Méthode express

1. **Ramener** l’équation de la droite à $ax+by+c=0$ (tout à gauche, développé et réduit).
2. **Lire** $a$, $b$, $c$ en vérifiant les signes.
3. **Calculer** $ax_M+by_M+c$, puis prendre la **valeur absolue**.
4. **Diviser** par $\sqrt{a^2+b^2}$ et simplifier la racine.
5. Vérifier : distance nulle si et seulement si $M \in (D)$ ; réponse positive.
6. Pour une ligne de niveau : fixer $k$, identifier la courbe, puis chercher la tangence avec la contrainte si c’est un problème d’optimum.

:::erreur Les erreurs qui coûtent des points
1. Oublier la valeur absolue : une distance ne peut pas être négative.
2. Oublier de diviser par $\sqrt{a^2+b^2}$ (le facteur $1/5$ pour $3x-4y+c=0$).
3. Utiliser $y=mx+p$ directement dans la formule sans tout ramener à $ax+by+c=0$.
4. Écrire $x^2+y^2=k$ avec $k<0$ (ensemble vide).
5. Confondre ligne de niveau et trace de la courbe $y=f(x)$.
:::

## Vocabulaire

- **Projeté orthogonal** : point $H$ de $(D)$ tel que $(MH) \perp (D)$.
- **Distance point–droite** : longueur de $[MH]$, minimum des distances aux points de $(D)$.
- **Vecteur normal** : perpendiculaire à la droite, $\vec{n}(a\,;\,b)$ pour $ax+by+c=0$.
- **Vecteur directeur** : parallèle à la droite, $\vec{d}(-b\,;\,a)$.
- **Ligne de niveau** : courbe des points où une fonction de deux variables prend une valeur fixe $k$.
- **Tangence** : contact en un seul point ; elle signale l’extremum d’un problème contraint.
