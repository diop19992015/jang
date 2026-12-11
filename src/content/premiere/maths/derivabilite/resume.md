---
titre: Dérivabilité
accroche: Nombre dérivé et tangente · Fonction dérivée · Dérivée d’une somme, d’un produit, d’un quotient
series: L1a, L1b, L'1, L2, LA, STEG
ordre: 5
duree: 45
demo: false
objectifs:
  - Nombre dérivé et tangente
  - Fonction dérivée
  - Dérivée d’une somme, d’un produit, d’un quotient
---

## L’essentiel du chapitre

:::formule Nombre dérivé (définition)
$$
f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}
$$

Méthode : développer $f(a + h)$, soustraire $f(a)$, factoriser $h$, simplifier, tendre vers $0$.
:::

:::formule Tangente en $a$
$$
y = f'(a)(x - a) + f(a)
$$
:::

:::formule Dérivées usuelles de base
| $f(x)$ | $f'(x)$ |
| --- | --- |
| $k$ | $0$ |
| $x^n$ | $n x^{n-1}$ |
| $\dfrac{1}{x}$ | $-\dfrac{1}{x^2}$ |
| $\dfrac{1}{x^n}$ | $-\dfrac{n}{x^{n+1}}$ |
:::

:::formule Opérations
$$
(u + v)' = u' + v' \qquad (k\,u)' = k\,u' \qquad (uv)' = u'v + uv' \qquad \left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}
$$
:::

:::formule Propriétés
- $f$ dérivable en $a$ $\Rightarrow$ $f$ continue en $a$ (réciproque fausse : $|x|$ en $0$).
- $f'(a)$ = pente de la tangente en $a$.
- $(k\,u)' = k\,u'$ : la dérivée est **linéaire**.
:::

## Méthode express

1. **Définition** : écrire le quotient, développer, factoriser $h$, simplifier, limite $h \to 0$.
2. **Polynôme** : dériver terme à terme avec $(x^n)' = nx^{n-1}$.
3. **Produit** : $(uv)' = u'v + uv'$ — ne jamais oublier l’un des deux termes.
4. **Quotient** : $\dfrac{u'v - uv'}{v^2}$ — vérifier l’ordre du numérateur.
5. **Tangente** : $f(a)$, $f'(a)$, puis $y = f'(a)(x - a) + f(a)$ développée.
6. Après calcul : **développer et simplifier** le résultat, et préciser le domaine.

:::erreur Les erreurs qui coûtent des points
1. $(uv)' = u'v'$ ou $\left(\dfrac{u}{v}\right)' = \dfrac{u'}{v'}$ : formules **fausses**.
2. Dans le quotient, écrire $uv' - u'v$ (ordre inversé) ou oublier $v^2$.
3. Simplifier par $h$ sans factoriser d’abord la somme complète.
4. Oublier $-f'(a)a$ dans l’équation de la tangente.
5. Ne pas préciser que le quotient suppose $v(x) \neq 0$.
:::

## Vocabulaire

- **Taux d’accroissement** : $\dfrac{f(a + h) - f(a)}{h}$.
- **Nombre dérivé** $f'(a)$ : limite du taux d’accroissement quand $h \to 0$.
- **Fonction dérivée** $f'$ : fonction qui à $x$ associe $f'(x)$.
- **Dérivable** : admettant une dérivée finie en un point ou sur un intervalle.
- **Tangente** : droite de pente $f'(a)$ passant par $A(a\,;\,f(a))$.
- **Continuité** : $\lim_{x \to a} f(x) = f(a)$ (conséquence de la dérivabilité).
- **Linéarité** : $(u + v)' = u' + v'$ et $(k\,u)' = k\,u'$.
