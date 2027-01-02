---
titre: Variations d’une fonction
accroche: Signe de la dérivée et sens de variation · Recherche d’un extremum
series: L1a, L1b, L'1, L2, LA, STEG
ordre: 6
duree: 45
demo: false
objectifs:
  - Signe de la dérivée et sens de variation
  - Recherche d’un extremum
---

## L’essentiel du chapitre

:::formule Signe de la dérivée et variations
Sur un intervalle $I$ où $f$ est dérivable :
- $f'(x) \geq 0$ sur $I$ $\Rightarrow$ $f$ croissante ;
- $f'(x) \leq 0$ sur $I$ $\Rightarrow$ $f$ décroissante ;
- $f'(x) = 0$ sur $I$ $\Rightarrow$ $f$ constante.
:::

:::formule Extremum local
$$
f \text{ dérivable en } a, \text{ extremum local en } a \Rightarrow f'(a) = 0
$$

Changement de signe de $f'$ : $+ \to -$ (maximum), $- \to +$ (minimum), aucun changement (pas d’extremum).
:::

:::formule Tableau de variations type
| $x$ | $\alpha_1$ | | $\alpha_2$ | | $\alpha_3$ |
| --- | --- | --- | --- | --- | --- |
| $f'(x)$ | | $+$ | $0$ | $-$ | |
| $f(x)$ | $f(\alpha_1)$ | $\nearrow$ | $f(\alpha_2)$ | $\searrow$ | $f(\alpha_3)$ |

Les bornes sont les points du **domaine** (zéros de $f'$, bornes de $D_f$).
:::

:::formule Nombre de solutions de $f(x) = k$
On croise la courbe avec l’horizontale $y = k$ : le nombre d’intersections est le nombre de solutions. Sur un intervalle de monotonie : au plus une solution.
:::

:::formule Inégalité des moyennes
Si $u + v = S$ est fixe :
$$
uv \leq \left(\frac{S}{2}\right)^2 \quad \text{avec égalité} \iff u = v.
$$
:::

## Méthode express

1. **Domaine** : écrire $D_f$ et l’intervalle de dérivabilité.
2. **Dériver** : $f'(x)$, puis factoriser complètement.
3. **Signe** : tableau de signes de $f'(x)$ (bornes croissantes, carrés toujours positifs).
4. **Variations** : un seul tableau avec signe de $f'$, valeurs de $f$ et **limites** aux bornes.
5. **Extremum** : repérer les changements de signe de $f'$, donner la valeur de l’extremum.
6. **Lecture** : nombre de solutions de $f(x) = k$, ou formulation d’un maximum/minimum.
7. **Optimisation** : phrase finale avec **unités** et vérification dans l’intervalle.

:::erreur Les erreurs qui coûtent des points
1. « $f'(a) = 0$ donc extremum » sans étudier le signe autour de $a$.
2. Tableau sans limites aux bornes ou avec des bornes non croissantes.
3. Flèches inversées ($f' < 0$ avec $\nearrow$).
4. Oublier le domaine ou conclure un extremum **global** à partir d’un extremum local.
5. Répondre sans phrase ni unités dans un problème d’optimisation.
:::

## Vocabulaire

- **Sens de variation** : croissance, décroissance, constance.
- **Extremum local** : maximum ou minimum au voisinage d’un point.
- **Point stationnaire** : point où $f'(a) = 0$ (tangente horizontale).
- **Maximum local / global** : plus grande valeur au voisinage / sur tout le domaine.
- **Tableau de variations** : synthèse du signe de $f'$, des valeurs et des limites.
- **Optimisation** : recherche d’un maximum ou d’un minimum sous contraintes.
- **Monotonie** : fonction croissante ou décroissante (strictement ou pas).
