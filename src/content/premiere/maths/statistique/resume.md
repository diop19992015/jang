---
titre: Statistique
accroche: "Série à une variable · Série à deux variables : nuage et point moyen · Ajustement à main levée et méthode de Mayer"
series: S2, S4, S5
ordre: 42
duree: 45
demo: false
objectifs:
  - Série à une variable
  - "Série à deux variables : nuage et point moyen"
  - Ajustement à main levée et méthode de Mayer
---

## L’essentiel du chapitre

:::formule Série à une variable
$$
f_i = \frac{n_i}{N} \qquad \sum n_i = N \qquad \sum f_i = 1
$$

- **Moyenne** : $\bar{x} = \dfrac{\sum n_i x_i}{N}$ ;
- **Mode** : valeur de plus fort effectif ;
- **Médiane** : valeur à la position $N/2$ dans la série **ordonnée** ;
- **Étendue** : $\max - \min$.
:::

:::formule Point moyen d'un nuage
$$
M(\bar{x}\,;\bar{y}), \qquad \bar{x} = \frac{\sum n_i x_i}{N}, \quad \bar{y} = \frac{\sum n_i y_i}{N}
$$

$M$ est le centre de gravité du nuage et appartient à la droite d'ajustement.
:::

:::formule Droite d'ajustement
$$
y = ax + b \qquad a = \frac{y_2 - y_1}{x_2 - x_1} \ (\text{lus sur la droite}) \qquad b = y_1 - a x_1 = \bar{y} - a\bar{x}
$$
:::

:::formule Méthode de Mayer
1. Ordonner et couper le nuage en **deux moitiés** (même effectif) ;
2. points moyens des moitiés : $A(\bar{x}_1\,;\bar{y}_1)$ et $B(\bar{x}_2\,;\bar{y}_2)$ ;
3. $$
   a = \frac{\bar{y}_2 - \bar{y}_1}{\bar{x}_2 - \bar{x}_1}, \qquad b = \bar{y}_1 - a\bar{x}_1
   $$
4. droite $y = ax + b$ (contrôle : elle passe près de $M$).
:::

## Méthode express

1. **Tableau** : effectifs cumulés, fréquences ; vérifier les totaux.
2. **Moyenne** : $\sum n_i x_i \div N$ ; **mode** : max effectif ; **médiane** : position $N/2$ → valeur ; **étendue** : écart des extrêmes.
3. **Nuage** : tracer, repérer la tendance (croissant/décroissant).
4. **Point moyen** : $\bar{x}$ et $\bar{y}$ séparément → $M$ ; vérifier qu'il est dans le nuage.
5. **Ajustement à main levée** : droite passant par $M$ et proche des points ; lire 2 points sur la droite ; $a$ puis $b$.
6. **Méthode de Mayer** : deux moitiés → $A$, $B$ → $a = \dfrac{\Delta \bar{y}}{\Delta \bar{x}}$ → $b$.
7. **Interpréter** : $a$ = variation moyenne de $y$ quand $x$ augmente de 1 (avec unités).

:::erreur Les erreurs qui coûtent des points
1. Moyenne calculée sans multiplier par les effectifs.
2. Médiane lue sans ordonner la série (ou sans repérer la position).
3. Droite d'ajustement ne passant pas par le point moyen.
4. $a$ et $b$ donnés sans **interprétation** ni unités quand elle est demandée.
5. Confondre la méthode de Mayer (deux moitiés) et l'ajustement libre à main levée.
:::

## Vocabulaire

- **Effectif** $n_i$ : nombre d'occurrences d'une valeur.
- **Fréquence** $f_i = n_i / N$ ; **fréquence cumulée**.
- **Moyenne, mode, médiane, étendue** : indicateurs d'une série.
- **Nuage de points** : représentation d'une série à deux variables.
- **Point moyen** $M(\bar{x}\,;\bar{y})$ : centre de gravité du nuage.
- **Droite d'ajustement** : droite résumant la tendance du nuage.
- **Coefficient directeur** $a$ : pente, variation moyenne de $y$.
- **Ordonnée à l'origine** $b$ : valeur théorique de $y$ en $x = 0$.
- **Corrélation** : force de la relation linéaire (nuage serré ou non).
