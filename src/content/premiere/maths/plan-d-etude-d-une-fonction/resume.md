---
titre: Plan d’étude d’une fonction
accroche: Ensemble de définition, limites, parité · Tableau de variation et tracé
series: L1a, L1b, L'1, L2, LA, STEG
ordre: 7
duree: 45
demo: false
objectifs:
  - Ensemble de définition, limites, parité
  - Tableau de variation et tracé
---

## L’essentiel du chapitre

:::formule Le plan d’étude en 7 étapes
1. Domaine $D_f$ ;
2. Parité / symétries ;
3. Limites aux bornes du domaine et aux discontinuités ;
4. $f'(x)$ factorisée et son signe ;
5. Tableau de variations (avec les **limites**) ;
6. Tracé (asymptotes en pointillé, points remarquables) ;
7. Lecture : équations, inéquations, comparaisons.
:::

:::formule Domaine
$$
\dfrac{1}{g} : g \neq 0 \qquad \sqrt{g} : g \geq 0 \qquad \ln g : g > 0
$$

Intersection de **toutes** les conditions.
:::

:::formule Limites types à connaître
$$
\lim_{x \to 3^+} \frac{1}{x - 3} = +\infty \qquad \lim_{x \to 3^-} \frac{1}{x - 3} = -\infty
$$
$$
\text{En } \pm\infty : \ \deg P < \deg Q \Rightarrow 0 \qquad \deg P = \deg Q \Rightarrow \frac{a_n}{b_m}
$$
:::

:::formule Asymptotes
- $\lim_{x \to a^\pm} f(x) = \pm\infty$ $\Rightarrow$ asymptote **verticale** $x = a$ ;
- $\lim_{x \to \pm\infty} f(x) = \ell$ finie $\Rightarrow$ asymptote **horizontale** $y = \ell$.
:::

:::formule Tableau de variations complet
| $x$ | $a$ (borne) | | $b$ ($f' = 0$) | | $c$ (borne) |
| --- | --- | --- | --- | --- | --- |
| $f'(x)$ | | $+$ | $0$ | $-$ | |
| $f(x)$ | $\lim_a$ | $\nearrow$ | $f(b)$ | $\searrow$ | $\lim_c$ |

Les **limites** figurent dans la ligne $f(x)$ aux bornes.
:::

:::formule Lecture graphique
- $f(x) = k$ : intersections avec $y = k$ ;
- $f(x) \geq k$ : abscisses où la courbe est au-dessus ou sur $y = k$ ;
- $f(x) > g(x)$ : abscisses où $\mathcal{C}_f$ est au-dessus de $\mathcal{C}_g$.
:::

## Méthode express

1. **Domaine** : écrire $D_f$ avec justification (dénominateur, racine, logarithme en Terminale).
2. **Parité** : si domaine symétrique, calculer $f(-x)$ ; sinon « ni paire ni impaire ».
3. **Limites** : bornes du domaine + points exclus + $\pm\infty$ ; en déduire les asymptotes.
4. **Dérivée** : calculer, factoriser, faire le tableau de signes.
5. **Variations** : un seul tableau avec signes, valeurs et limites.
6. **Tracé** : asymptotes pointillées, branches conformes au tableau, points clés.
7. **Conclusions** : nombre de solutions, intervalles de signe, tangentes horizontales.

:::erreur Les erreurs qui coûtent des points
1. Sauter le domaine ou les limites : le tableau est alors incomplet.
2. Oublier les limites dans la ligne $f(x)$ du tableau.
3. Tracer une asymptote en trait plein ou une branche du mauvais côté.
4. Représenter un point exclu (trou) par un point plein.
5. Ne pas exploiter la parité (perte de temps et de points).
:::

## Vocabulaire

- **Plan d’étude** : succession ordonnée d’étapes décrivant entièrement une fonction.
- **Asymptote verticale** : droite $x = a$ quand $f$ tend vers $\pm\infty$ en $a$ ; **asymptote horizontale** : droite $y = \ell$ quand $f$ tend vers $\ell$ (finie) en $\pm\infty$.
- **Branche** : morceau de courbe entre deux discontinuités.
- **Tangente horizontale** : tangente de pente $0$ (en un point où $f'(x) = 0$).
- **Point remarquable** : extrême, intersection avec les axes.
- **Lecture graphique** : déduire solutions et signes de la position de la courbe par rapport à une horizontale.
