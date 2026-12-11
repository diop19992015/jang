---
titre: Dérivation
accroche: Nombre dérivé et tangente · Dérivées usuelles et opérations · Dérivée et sens de variation
series: S1, S2, S3, S4, S5, STIDD
ordre: 32
duree: 45
demo: false
objectifs:
  - Nombre dérivé et tangente
  - Dérivées usuelles et opérations
  - Dérivée et sens de variation
---

## L’essentiel du chapitre

:::formule Nombre dérivé
$$
f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}
$$

C’est le **taux d’accroissement** limite, et la **pente de la tangente** en $a$.
:::

:::formule Équation de la tangente
$$
y = f'(a)(x - a) + f(a)
$$
:::

:::formule Dérivées usuelles
| $f(x)$ | $f'(x)$ |
| --- | --- |
| $x^n$ | $n x^{n-1}$ |
| $\dfrac{1}{x}$ | $-\dfrac{1}{x^2}$ |
| $\sqrt{x}$ | $\dfrac{1}{2\sqrt{x}}$ |
| $\ln x$ | $\dfrac{1}{x}$ |
| $e^x$ | $e^x$ |
| $\sin x$ | $\cos x$ |
| $\cos x$ | $-\sin x$ |
:::

:::formule Opérations
- $(u + v)' = u' + v'$ et $(k\,u)' = k\,u'$
- $(uv)' = u'v + uv'$
- $\left(\dfrac{u}{v}\right)' = \dfrac{u'v - uv'}{v^2}$
- $(v \circ u)'(x) = u'(x)\,v'(u(x))$
- $(u^n)' = n\,u^{n-1}u'$
:::

:::formule Dérivée et variation
- $f' \geq 0$ sur $I$ $\Rightarrow$ $f$ croissante sur $I$ ;
- $f' \leq 0$ sur $I$ $\Rightarrow$ $f$ décroissante sur $I$ ;
- $f'$ s’annule en changeant de signe en $a$ $\Rightarrow$ extremum local en $a$.
:::

:::formule Condition nécessaire d’extremum
$f$ dérivable en $a$ avec extremum local en $a$ $\Rightarrow$ $f'(a) = 0$ (la réciproque est fausse : $x^3$ en $0$).
:::

## Méthode express

1. **Définition** : poser le quotient $\dfrac{f(a + h) - f(a)}{h}$, développer, simplifier par $h$, puis tendre vers $0$.
2. **Tangente** : calculer $f(a)$ et $f'(a)$, puis écrire $y = f'(a)(x - a) + f(a)$ et développer.
3. **Dérivée** : reconnaître la structure (somme, produit, quotient, composée) et appliquer la formule correspondante ; pour une composée, identifier $v$ (extérieure) et $u$ (intérieure), puis multiplier par $u'$.
4. **Variations** : domaine → dérivée factorisée → tableau de signes de $f'$ → tableau de variations avec limites.
5. **Optimisation** : exprimer la grandeur, intervalle de validité, dériver, conclure avec une phrase et des unités.

:::erreur Les erreurs qui coûtent des points
1. $y = f'(a)x + f(a)$ au lieu de $y = f'(a)(x - a) + f(a)$.
2. $(uv)' = u'v'$ ou $\left(\dfrac{u}{v}\right)' = \dfrac{u'}{v'}$ : ce sont des formules **fausses**.
3. Oublier le domaine ($\sqrt{x}$ et $\ln x$) avant de dériver.
4. Annoncer un extremum global à partir d’un maximum **local**.
5. Conclure « $f'(a) = 0$ donc extremum » sans vérifier le changement de signe de $f'$.
:::

## Vocabulaire

- **Taux d’accroissement** : $\dfrac{f(a + h) - f(a)}{h}$.
- **Nombre dérivé** $f'(a)$ : limite du taux d’accroissement.
- **Fonction dérivée** $f'$ : fonction associant $x$ à $f'(x)$.
- **Dérivable** : admettant une dérivée finie.
- **Tangente** : droite de pente $f'(a)$ passant par $A(a\,;\,f(a))$.
- **Extrémum local** : maximum ou minimum au voisinage d’un point.
- **Variations** : intervalles de croissance/décroissance avec valeurs aux bornes.
- **Optimisation** : recherche du maximum ou minimum d’une grandeur sous contraintes.
