---
titre: Systèmes d’équations et d’inéquations
accroche: Systèmes de 3 ou 4 équations (pivot de Gauss) · Systèmes d’inéquations à 2 inconnues · Problèmes d’optimisation
series: L1a, L1b, L'1, L2, LA, STEG
ordre: 1
duree: 45
demo: false
objectifs:
  - Systèmes de 3 ou 4 équations (pivot de Gauss)
  - Systèmes d’inéquations à 2 inconnues
  - Problèmes d’optimisation
---

## L’essentiel du chapitre

:::formule Solution d’un système
Un couple $(x\,;\,y)$ est solution d’un système s’il vérifie **toutes** les équations simultanément. Trois cas possibles : une solution unique, une infinité, aucune.
:::

:::formule Opérations élémentaires (pivot de Gauss)
- Permuter deux équations ;
- Multiplier une équation par un réel non nul ;
- Ajouter à une équation un multiple d’une autre.

Ces opérations ne changent pas l’ensemble des solutions.
:::

:::formule Système de 2 inconnues
$$
\begin{cases}
a_1 x + b_1 y = c_1 \\
a_2 x + b_2 y = c_2
\end{cases}
$$

- $a_1 b_2 - a_2 b_1 \neq 0$ : une **solution unique** (les droites sont sécantes) ;
- $a_1 b_2 - a_2 b_1 = 0$ : les droites sont parallèles ; **infinité** de solutions si les équations sont proportionnelles (droites confondues), **aucune** sinon (système incompatible).
:::

**Zone admissible.** Pour un système d’inéquations à deux inconnues, on trace chaque droite frontière (pleine pour $\leq$ ou $\geq$, pointillée pour $<$ ou $>$), on teste un point (souvent $O$) et on garde l’**intersection** des zones.

:::formule Fonction objectif
Pour maximiser ou minimiser $S(x\,;\,y) = ax + by$ sur un polygone convexe, on calcule $S$ **à chaque sommet** : l’extremum est atteint à l’un d’eux.
:::

## Méthode express

1. Traduire l’énoncé en système : variables nommées, unités, contraintes.
2. Petit système (2 ou 3 équations) : combinaison linéaire ; grand système (3–4 équations) : pivot de Gauss sur tableau augmenté.
3. Repérer les cas particuliers : ligne « $0 \mid c$ » avec $c \neq 0$ → incompatible ; ligne « $0 \mid 0$ » → infinité avec paramètre $t$.
4. Inéquations à deux inconnues : tracer, tester un point, intersection des zones (frontières strictes en pointillé).
5. Optimisation : écrire $S$, calculer $S$ à tous les sommets, comparer, conclure en phrase avec unités.
6. **Vérifier** la solution candidate dans les équations initiales.

:::erreur Les erreurs qui coûtent des points
1. Agir sur une partie d’une équation au lieu de la ligne entière du tableau.
2. Oublier le second membre lors d’une opération élémentaire.
3. Tracer une frontière en trait plein alors que l’inéquation est stricte ($<$ ou $>$).
4. Conclure sans phrase ni unités, ou sans tester tous les sommets en optimisation.
:::

## Vocabulaire

- **Système linéaire** : ensemble d’équations du premier degré par rapport aux inconnues.
- **Pivot de Gauss** : méthode d’élimination par opérations élémentaires sur lignes.
- **Tableau augmenté** : tableau des coefficients avec le second membre.
- **Compatible** : admet au moins une solution ; **déterminé** : une seule solution.
- **Incompatible** : aucune solution.
- **Zone admissible** : intersection des zones définies par les inéquations.
- **Fonction objectif** : grandeur à maximiser ou minimiser dans un problème d’optimisation.
- **Sommets du polygone** : points de changement de direction de la zone admissible, candidats à l’extremum.
