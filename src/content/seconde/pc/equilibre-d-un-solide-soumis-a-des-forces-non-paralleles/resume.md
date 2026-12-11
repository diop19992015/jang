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

## L’essentiel du chapitre

:::formule Composition de forces
| Cas | Résultante |
| --- | --- |
| Alignées, même sens | $R = F_1 + F_2$ |
| Alignées, sens opposés | $R = \vert F_1 - F_2\vert$ |
| Perpendiculaires | $R = \sqrt{F_1^2 + F_2^2}$ |
| Quelconques | parallélogramme (graphique à l’échelle) |

Ex. : $F_1 = 30\ \mathrm{N}$, $F_2 = 40\ \mathrm{N}$ perpendiculaires $\Rightarrow R = 50\ \mathrm{N}$.
:::

:::formule Conditions d’équilibre
1. $\sum \vec{F} = \vec{0}$ (équilibre de **translation**).
2. $\sum M = 0$ (équilibre de **rotation**).

Les deux sont nécessaires pour l’équilibre complet du solide.
:::

:::formule Décomposition sur deux axes
$$
F_x = F\cos\theta \qquad F_y = F\sin\theta
$$

$\theta$ = angle entre la force et l’axe de référence.
:::

:::formule Exemple type : deux cordes symétriques
Objet de poids $P$ suspendu par deux cordes à $\theta$ de la verticale :

$$
2T\cos\theta = P \Rightarrow T = \frac{P}{2\cos\theta}
$$

Ex. : $P = 19{,}6\ \mathrm{N}$, $\theta = 30°$ → $T \approx 11{,}3\ \mathrm{N}$.
:::

## Méthode express

1. **Isoler** le solide : dessiner toutes les forces qui s’y appliquent.
2. Choisir deux axes ($x$ horizontal, $y$ vertical) et décomposer chaque force.
3. Écrire $\sum F_x = 0$ et $\sum F_y = 0$.
4. Si un moment est demandé : $\sum M = 0$ autour d’un point éliminant une inconnue.
5. Résoudre, vérifier unités ($\mathrm{N}$) et cohérence ($T \ge 0$).

:::erreur Les erreurs qui coûtent des points
1. Oublier d’isoler le solide (forces d’autres corps dans le bilan).
2. Additionner des forces non alignées : $30 + 40 \neq 70\ \mathrm{N}$.
3. N’écrire qu’une seule des deux conditions d’équilibre.
4. Mélanger cosinus et sinus selon l’angle choisi.
:::

## Vocabulaire

- **Composition de forces** : remplacer plusieurs forces par leur résultante.
- **Résultante** $\vec{R}$ : force équivalente unique.
- **Règle du triangle / du parallélogramme** : construction graphique de $\vec{R}$.
- **Équilibre de translation** : $\sum \vec{F} = \vec{0}$.
- **Équilibre de rotation** : $\sum M = 0$.
- **Décomposition** : composantes $F_x$, $F_y$ selon deux axes.
- **Solide isolé** : corps choisi pour le bilan des forces.
