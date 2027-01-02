## Systèmes d’équations

:::formule Écriture générale
$$
\begin{cases} a_1x+b_1y=c_1 \\ a_2x+b_2y=c_2 \end{cases}
$$
:::

| Méthode | Principe | Quand l’utiliser |
| --- | --- | --- |
| Substitution | isoler une inconnue, remplacer | une équation est simple ($x+y=k$) |
| Addition | rendre des coefficients opposés | coefficients faciles à combiner |
| Graphique | intersection des deux droites | lecture rapide, vérification |

:::formule Critère de compatibilité
Pour $\dfrac{a_1}{a_2}=\dfrac{b_1}{b_2}=\dfrac{c_1}{c_2}$ : infinité de solutions (droites confondues).

Pour $\dfrac{a_1}{a_2}=\dfrac{b_1}{b_2}\neq\dfrac{c_1}{c_2}$ : aucune solution (droites parallèles).

Sinon : une solution unique. Autrement dit, le système a une solution unique si et seulement si $a_1b_2-a_2b_1\neq0$ (cette écriture évite de diviser par un coefficient nul).
:::

:::remarque Vérification
Quelle que soit la méthode, reporter toujours le couple $(x\,;y)$ obtenu dans les **deux** équations du système.
:::

## Inéquations et demi-plans

:::formule Équation de la frontière
La droite $ax+by=c$ sépare le plan en deux demi-plans :
- l’un est l’ensemble des points vérifiant $ax+by\leq c$ ;
- l’autre est l’ensemble des points vérifiant $ax+by\geq c$.

Un point test (hors de la droite) indique lequel des deux côtés correspond à l’inéquation étudiée.
:::

| Inéquation | Droite | Inclusion de la droite |
| --- | --- | --- |
| $ax+by<c$ ou $>c$ | pointillée | non |
| $ax+by\leq c$ ou $\geq c$ | pleine | oui |

:::remarque Point test
L’origine $(0\,;0)$ est pratique **si elle n’est pas sur la droite**. On remplace $(x\,;y)$ par $(0\,;0)$ : si l’inégalité est vraie, la région solution contient l’origine.
:::

## Représentation d’un système d’inéquations

:::formule Étapes
1. Tracer chaque droite-frontière (pleine ou pointillée).
2. Tester un point pour chaque demi-plan.
3. Repérer la zone commune à tous les demi-plans.
4. Si besoin, décrire les sommets du polygone obtenu.
:::

:::remarque Programme linéaire
Une fonction linéaire $P=ax+by$ prend ses valeurs extrêmes aux **sommets** du polygone de contraintes : on teste $P$ en chaque sommet et on compare.
:::

## Synthèse des situations

| Situation algébrique | Situation graphique | Solution |
| --- | --- | --- |
| $x=5$, $y=3$ après élimination | deux droites qui se croisent | unique $(5\,;3)$ |
| Égalité fausse ($0=5$) | droites parallèles | aucune |
| Égalité vraie ($0=0$) | droites confondues | infinité |
