---
titre: Limites et continuité
accroche: Limites et opérations · Continuité et prolongement · Théorème des valeurs intermédiaires
series: L1a, L1b, L'1, L2, LA, S1, S3, STEG, STIDD
ordre: 4
duree: 45
demo: false
objectifs:
  - Limites et opérations
  - Continuité et prolongement
  - Théorème des valeurs intermédiaires
---

## L’essentiel du chapitre

:::formule Limite en un point
$$
\lim_{x \to a} f(x) = l \iff \lim_{x \to a^-} f(x) = \lim_{x \to a^+} f(x) = l
$$
:::

:::formule Limites de base
$$
\lim_{x \to a} c = c \qquad \lim_{x \to a} x = a \qquad \lim_{x \to +\infty} \frac{1}{x} = 0
$$
$$
\lim_{x \to 0^+} \frac{1}{x} = +\infty \qquad \lim_{x \to 0^-} \frac{1}{x} = -\infty
$$
:::

:::formule Algorithme pour $\dfrac{P(x)}{Q(x)}$ quand $x \to \pm\infty$
- $\deg P < \deg Q$ : $0$ ;
- $\deg P = \deg Q$ : $\dfrac{a_n}{b_m}$ (rapport des coefficients principaux) ;
- $\deg P > \deg Q$ : $\pm\infty$ à préciser.
:::

:::formule Formes indéterminées à traiter
| Forme | Méthode |
| --- | --- |
| $\dfrac{0}{0}$ (racines) | multiplier par le **conjugué** |
| $\dfrac{0}{0}$ (produits) | **factoriser** puis simplifier |
| $\dfrac{\infty}{\infty}$ | diviser numérateur et dénominateur par $x^n$ |
| $\infty - \infty$ | regrouper, ramener à un quotient |
:::

:::formule Continuité
$f$ continue en $a$ $\iff$ $a \in D_f$, $\lim_{x \to a} f(x)$ existe finie, et
$$
\lim_{x \to a} f(x) = f(a).
$$
:::

:::formule Prolongement par continuité
Si $\lim_{x \to a} f(x) = l$ (mais $f$ mal définie en $a$), poser $f(a) := l$ rend $f$ continue en $a$.
:::

:::formule Théorème des valeurs intermédiaires
$f$ continue sur $[a\,;\,b]$ et $k$ compris entre $f(a)$ et $f(b)$ $\Rightarrow$ il existe $c \in [a\,;\,b]$ tel que $f(c) = k$ (et $c \in \,]a\,;\,b[$ si $k$ est strictement entre les deux).

**Cas $f(a) \times f(b) < 0$ :** il existe $c \in \,]a\,;\,b[$ tel que $f(c) = 0$.
:::

## Méthode express

1. **Reconnaître la forme** : finie, $\dfrac{0}{0}$, $\dfrac{\infty}{\infty}$, $\infty - \infty$, limite à gauche/droite.
2. **Calculer** : simplification directe, conjugué, factorisation ou division par $x^n$.
3. **Conclure sur l’existence** : la limite en $a$ existe $\iff$ limites latérales égales.
4. **Continuité** : vérifier les trois conditions ($f(a)$, limite, égalité) ; sinon, prolonger en posant $f(a) = \lim f$.
5. **TVI** : écrire la continuité, calculer $f(a)$ et $f(b)$ avec leurs signes, conclure l’existence, puis l’unicité seulement si monotonie démontrée.

:::erreur Les erreurs qui coûtent des points
1. Écrire $\dfrac{+\infty}{+\infty} = 1$ ou $\infty - \infty = 0$ : ce sont des formes **indéterminées**.
2. Simplifier un facteur sans préciser que $x \to a$ implique $x \neq a$.
3. Conclure « la fonction est continue » sans vérifier $\lim_{x \to a} f(x) = f(a)$.
4. Utiliser le TVI sans dire que $f$ est **continue** sur l’intervalle : le théorème ne s’applique pas sinon.
5. Annoncer une solution **unique** avec le seul TVI (il ne prouve que l’existence).
:::

## Vocabulaire

- **Limite** : valeur approchée par $f(x)$ quand $x$ tend vers $a$.
- **Limite à droite / à gauche** : comportement depuis les valeurs $> a$ ou $< a$.
- **Forme indéterminée** : situation où les règles ne permettent pas de conclure directement, comme $\dfrac{0}{0}$, $\dfrac{\infty}{\infty}$, $\infty - \infty$.
- **Discontinuité (saut / trou)** : limites latérales différentes (saut) ; limite finie mais valeur absente ou différente (trou).
- **Prolongement par continuité** : définir $f(a)$ comme la limite pour combler un trou.
- **Continue sur un intervalle** : continue en tout point de l’intervalle (au sens convenable aux bornes).
- **TVI** : existence d’une valeur intermédiaire pour une fonction continue.
