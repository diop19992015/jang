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

## L’essentiel du chapitre

:::formule Second degré
$$
ax^2 + bx + c = 0 \ (a \neq 0), \quad \Delta = b^2 - 4ac
$$

- $\Delta > 0$ : $x = \dfrac{-b \pm \sqrt{\Delta}}{2a}$ ; $\Delta = 0$ : $x = -\dfrac{b}{2a}$ ; $\Delta < 0$ : aucune solution réelle.
:::

:::formule Signe du trinôme
Si $a > 0$ et $\Delta > 0$ : $ax^2 + bx + c$ est **positif en dehors** des racines, **négatif entre** elles (et inversement si $a < 0$).
:::

:::formule Équation irrationnelle
Isoler un radicand → élever au carré (condition : radicand $\geq 0$) → résoudre → **vérifier** (anti-parasites).
:::

:::formule Pivot de Gauss
Éliminer successivement les inconnues par combinaisons linéaires, puis remonter. Conclusion : solution **unique**, **impossible** ($0 = 1$) ou **infinité**.
:::

:::formule Programmation linéaire
$$
\text{Max/min } z = ax + by \text{ sous contraintes linéaires} \Rightarrow \text{toujours atteint à un sommet du domaine}
$$
:::

## Méthode express

1. **Identifier** : second degré ? irrationnelle ? paramétrée ? système ? optimisation ?
2. **Second degré** : tout à gauche, $\Delta$, solutions, vérifier les contraintes.
3. **Irrationnelle** : isoler le radical, carré avec condition, vérifier chaque solution.
4. **Paramètre** : traiter $a = 0$ (ou degré réduit) **puis** $a \neq 0$ avec $\Delta(a)$.
5. **Système** : pivot ou combinaison, remonter, vérifier dans les équations de départ.
6. **Optimisation** : tracer le domaine, lister les sommets, calculer $z$ partout, conclure.
7. **Vérifier** toujours la (ou les) solution(s) dans l’équation initiale.

:::erreur Les erreurs qui coûtent des points
1. $2a$ oublié ou signe perdu dans la formule des racines.
2. Division par une inconnue sans traiter le cas nul.
3. Solutions parasites d’une équation irrationnelle non vérifiées.
4. Cas $a = 0$ oublié dans une équation paramétrée.
5. Domaine admissible incomplet ou maximum cherché en un point non sommet.
6. Solution de système non vérifiée dans les deux équations.
:::

## Vocabulaire

- **Discriminant** $\Delta$ : nombre de racines réelles.
- **Racine / solution** : valeur vérifiant l’équation.
- **Équation irrationnelle** : contenant des radicales.
- **Paramètre** : lettre traitée comme une donnée (on raisonne par cas).
- **Système linéaire** : ensemble d’équations du premier degré à résoudre simultanément.
- **Pivot / pivot de Gauss** : élimination d’une inconnue par combinaison linéaire.
- **Matrice du système** : tableau des coefficients.
- **Domaine admissible** : ensemble des points vérifiant toutes les contraintes.
- **Polygone admissible** : domaine délimité par des demi-droites (convexe).
- **Solution optimale** : point où $z$ atteint son max ou min.
