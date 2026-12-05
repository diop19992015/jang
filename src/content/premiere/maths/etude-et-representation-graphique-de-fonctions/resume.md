---
titre: Étude et représentation graphique de fonctions
accroche: Fonctions polynômes, rationnelles, irrationnelles, trigonométriques · Asymptotes et branches · Résolution graphique avec paramètre
series: S2, S4, S5
ordre: 39
duree: 45
demo: false
objectifs:
  - Fonctions polynômes, rationnelles, irrationnelles, trigonométriques
  - Asymptotes et branches
  - Résolution graphique avec paramètre
---

## L’essentiel du chapitre

:::formule Ce que le tableau donne sur la courbe
- $\lim_{x \to a^+} f = +\infty$ → la courbe part vers le haut en $a$ ; $-\infty$ → vers le bas.
- $\lim_{x \to \pm\infty} f = L$ → asymptote horizontale $y = L$ ; comportement $\alpha x + \beta$ → asymptote oblique.
- $f' > 0$ (resp. $< 0$) → la courbe **monte** (resp. **descend**) ; $f' = 0$ avec changement de signe → extremum.
- $f(a) = 0$ → intersection avec l’axe des abscisses ; limite finie mais point exclu → **trou**.
:::

:::formule Les trois asymptotes (rappel)
| Type | Condition |
| --- | --- |
| Verticale $x = a$ | $\lim_{x \to a^\pm} f = \pm\infty$ |
| Horizontale $y = L$ | $\lim_{x \to \pm\infty} f = L$ |
| Oblique $y = \alpha x + \beta$ | $f(x) - (\alpha x + \beta) \to 0$ (division euclidienne) |
:::

:::formule Résolution graphique de $f(x) = k$
Les solutions sont les abscisses des intersections de $\mathcal{C}_f$ avec la droite $y = k$.

Méthode : écrire l’**ensemble des valeurs prises** par chaque branche (limites aux bornes + extremum de la branche), puis compter les branches qui contiennent $k$. Exemple d’une fonction à deux branches, de ranges $]-\infty\,;\,-4]$ et $[4\,;\,+\infty[$ :
- $k < -4$ ou $k > 4$ : **2** solutions ;
- $k = -4$ ou $k = 4$ : **1** solution (tangence) ;
- $-4 < k < 4$ : **0** solution.
:::

## Méthode express

1. **Étudier** : domaine, limites aux bornes et aux infinis, asymptotes, dérivée, variations.
2. **Tracer** : asymptotes en pointillé → extremums, zéros, trous → trait plein → équations écrites.
3. **Résoudre graphiquement** : placer l’horizontale $y = k$ et compter les intersections, cas d’égalité compris.
4. **Classer** selon le paramètre : tableau complet « valeur du paramètre → nombre de solutions ».
5. **Conclure** par une phrase complète avec les valeurs exactes du paramètre.

:::erreur Les erreurs qui coûtent des points
1. Courbe traversant une asymptote verticale ou s’arrêtant sans limite justifiée.
2. Asymptote non écrite, point remarquable non marqué, trou non indiqué.
3. Classement du paramètre sans les cas d’égalité (la tangence est une solution unique).
4. Compter les intersections du mauvais côté ($x \to 3^-$ et $x \to 3^+$ inversés).
5. Répondre « 2 solutions » sans préciser **pour quelles valeurs** de $k$.
:::

## Vocabulaire

- **Branche** : portion infinie de courbe entre deux limites (bornes du domaine ou infinis).
- **Tangence** : intersection unique d’une horizontale avec un extremum.
- **Tracé** : représentation visuelle respectant asymptotes, limites et variations.
- **Point remarquable** : extremum, zéro, point d’exclusion, point d’entrée de domaine.
- **Résolution graphique** : dénombrement de solutions par lecture des intersections.
- **Paramètre** : réel $a$ ou $k$ dont dépend la position de la courbe ou de la droite.
