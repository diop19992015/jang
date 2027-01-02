---
titre: Fonctions homographiques
accroche: Fonctions 1/x et k/x · Asymptotes parallèles aux axes
series: L1a, L1b, L'1, L2, LA, STEG
ordre: 9
duree: 45
demo: false
objectifs:
  - Fonctions 1/x et k/x
  - Asymptotes parallèles aux axes
---

## L’essentiel du chapitre

:::formule Fonctions de base
$$
f(x) = \frac{1}{x} \qquad g(x) = \frac{k}{x} \ (k \neq 0), \qquad D_f = \mathbb{R}^*
$$

Toutes deux sont **impaires** ($g(-x) = -g(x)$) et jamais nulles.
:::

:::formule Limites de $\dfrac{k}{x}$ (cas $k > 0$)
$$
\lim_{x \to 0^+} \frac{k}{x} = +\infty \qquad \lim_{x \to 0^-} \frac{k}{x} = -\infty \qquad \lim_{x \to \pm\infty} \frac{k}{x} = 0
$$

Pour $k < 0$, les signes des limites en $0$ sont **inversés**.
:::

:::formule Asymptotes
- $x = 0$ : asymptote **verticale** (limites $\pm\infty$ en $0$) ;
- $y = 0$ : asymptote **horizontale** (limites nulles à l’infini).
:::

:::formule Dérivée et variations
$$
\left(\frac{k}{x}\right)' = -\frac{k}{x^2}
$$

- $k > 0$ : dérivée strictement négative → **décroissante** sur $]-\infty\,;\,0[$ et sur $]0\,;\,+\infty[$ ;
- $k < 0$ : dérivée strictement positive → **croissante** sur chaque branche.

Jamais « sur $\mathbb{R}^*$ » : les deux branches se comportent indépendamment.
:::

:::formule Cas général $\dfrac{ax + b}{cx + d}$ ($c \neq 0$)
Domaine $\mathbb{R} \setminus \left\{-\dfrac{d}{c}\right\}$, asymptotes $x = -\dfrac{d}{c}$ et $y = \dfrac{a}{c}$, dérivée $\dfrac{ad - bc}{(cx + d)^2}$ de signe constant.
:::

:::formule Résolution de $\dfrac{k}{x} = c$
- $c \neq 0$ : une solution unique $x = \dfrac{k}{c}$ ;
- $c = 0$ : aucune solution.
:::

## Méthode express

1. **Domaine** : $\mathbb{R}^*$ (exclure $0$), et parité impaire (économie d’étude).
2. **Limites** : en $0^+$, $0^-$ et $\pm\infty$, avec le signe de $k$.
3. **Asymptotes** : $x = 0$ et $y = 0$, toujours justifiées par les limites.
4. **Dérivée** : $-\dfrac{k}{x^2}$, signe constant sur chaque branche.
5. **Tableau de variations** : deux colonnes séparées autour de $0$.
6. **Tracé** : les deux branches de l’hyperbole, qui s’approchent des asymptotes sans les toucher.
7. **Inéquations** : tout ramener à un seul quotient $\dfrac{N}{D}$ devant $0$, puis tableau de signes.

:::erreur Les erreurs qui coûtent des points
1. « $f$ décroissante sur $\mathbb{R}^*$ » : c’est faux, dire « sur chaque branche ».
2. Asymptotes affirmées sans limite justificative.
3. Oublier d’inverser les signes des limites quand $k < 0$.
4. Dans une inéquation, multiplier par $x$ sans connaître son signe : il faut un quotient unique.
5. Tracer la courbe en traversant une asymptote.
:::

## Vocabulaire

- **Fonction homographique** : quotient de deux fonctions du premier degré, $x \mapsto \dfrac{ax + b}{cx + d}$ (les modèles $\dfrac{k}{x}$ en sont le cas simple).
- **Asymptote verticale** : droite $x = a$ où la fonction diverge ($\pm\infty$).
- **Asymptote horizontale** : droite $y = \ell$ approchée à l’infini (limite finie).
- **Branche** : morceau de courbe sur un intervalle maximal du domaine.
- **Parité impaire** : $f(-x) = -f(x)$, symétrie par rapport à l’origine.
- **Hyperbole** : forme des deux branches de $\dfrac{k}{x}$.
