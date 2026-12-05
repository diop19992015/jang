---
titre: Nombre dérivé, tangente et opérations
difficulte: 1
type: entrainement
indices:
  - Pour $f'(1)$ avec la définition, calcule d’abord $f(1 + h)$ puis simplifie par $h$.
  - Pour la tangente, il te faut $f'(a)$ et $f(a)$ avec $a = 2$.
  - Pour le quotient, applique $\dfrac{u'v - uv'}{v^2}$ avec $u(x) = 2x + 1$ et $v(x) = x - 1$.
---

## Énoncé

Soit $f$ la fonction définie sur $\mathbb{R}$ par
$$
f(x) = 2x^2 + 3x - 1.
$$

1. Calculer $\dfrac{f(1 + h) - f(1)}{h}$ pour $h \neq 0$, puis en déduire $f'(1)$.
2. Déterminer l’équation de la tangente $T$ à la courbe de $f$ au point d’abscisse $2$.
3. Calculer $f'(x)$ pour tout réel $x$.
4. Soit $g$ la fonction définie sur $]-1\,;\,+\infty[$ par $g(x) = \dfrac{2x + 1}{x + 1}$. Calculer $g'(x)$ puis déterminer $g'(0)$.

## Solution

**1. Nombre dérivé en $1$.**

D’abord :
$$
f(1 + h) = 2(1 + h)^2 + 3(1 + h) - 1 = 2(1 + 2h + h^2) + 3 + 3h - 1 = 2 + 4h + 2h^2 + 3 + 3h - 1,
$$
soit
$$
f(1 + h) = 2h^2 + 7h + 4.
$$
De plus $f(1) = 2 + 3 - 1 = 4$. Donc :
$$
\frac{f(1 + h) - f(1)}{h} = \frac{2h^2 + 7h + 4 - 4}{h} = \frac{2h^2 + 7h}{h} = 2h + 7 \quad (h \neq 0).
$$

Quand $h \to 0$, ce quotient tend vers $7$ :
$$
\boxed{f'(1) = 7}
$$

**2. Tangente en $a = 2$.**

On calcule $f(2) = 2 \times 4 + 3 \times 2 - 1 = 8 + 6 - 1 = 13$.

La fonction dérivée est (voir question 3) $f'(x) = 4x + 3$, donc $f'(2) = 8 + 3 = 11$.

L’équation de $T$ est :
$$
y = f'(2)(x - 2) + f(2) = 11(x - 2) + 13,
$$
soit
$$
\boxed{T:\ y = 11x - 9}
$$

**3. Fonction dérivée.**

$f$ est un polynôme : dérivable sur $\mathbb{R}$. On dérive terme à terme :
$$
f'(x) = 2 \times 2x + 3 \times 1 - 0 = \boxed{4x + 3}.
$$

**Vérification avec la définition en $a$ quelconque :**
$$
\frac{f(a + h) - f(a)}{h} = \frac{2(a + h)^2 + 3(a + h) - 1 - (2a^2 + 3a - 1)}{h} = \frac{4ah + 2h^2 + 3h}{h} = 4a + 2h + 3,
$$
qui tend vers $4a + 3$ quand $h \to 0$ : c’est bien $f'(a) = 4a + 3$ $\checkmark$

**4. Dérivée d’un quotient.**

Posons $u(x) = 2x + 1$ et $v(x) = x + 1$. Alors $u'(x) = 2$ et $v'(x) = 1$, et $v(x) = x + 1 \neq 0$ sur $]-1\,;\,+\infty[$ (le domaine est choisi pour cela). Donc :
$$
g'(x) = \frac{u'v - uv'}{v^2} = \frac{2(x + 1) - (2x + 1) \times 1}{(x + 1)^2} = \frac{2x + 2 - 2x - 1}{(x + 1)^2} = \frac{1}{(x + 1)^2}.
$$

Pour $x = 0$ :
$$
\boxed{g'(0) = \frac{1}{1^2} = 1}
$$

:::remarque Contrôle
$g(x) = \dfrac{2x + 1}{x + 1} = \dfrac{2(x + 1) - 1}{x + 1} = 2 - \dfrac{1}{x + 1}$ : en dérivant, $g'(x) = \dfrac{1}{(x + 1)^2}$, ce qui confirme le résultat obtenu par la formule du quotient.
:::
