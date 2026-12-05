---
titre: Second degré, équation irrationnelle et système
difficulte: 1
type: entrainement
indices:
  - Calcule $\Delta$ avant de conclure sur le nombre de racines.
  - Pour l'équation irrationnelle, n'oublie pas de vérifier les solutions dans l'équation initiale.
  - Pour le système, additionne les deux équations pour éliminer $y$.
---

## Énoncé

On considère l'équation
$$
2x^2 - 7x + 3 = 0.
$$

1. Calculer le discriminant de cette équation.
2. Résoudre l'équation.
3. Factoriser $2x^2 - 7x + 3$.

On considère ensuite l'équation irrationnelle
$$
\sqrt{2x + 3} = x.
$$

4. Résoudre cette équation.

Enfin, on considère le système
$$
\begin{cases} 3x + y = 10 \\ x - y = 2 \end{cases}
$$

5. Résoudre ce système.

## Solution

**1. Discriminant.** Avec $a = 2$, $b = -7$, $c = 3$ :
$$
\Delta = b^2 - 4ac = (-7)^2 - 4 \times 2 \times 3 = 49 - 24 = 25.
$$
$$
\boxed{\Delta = 25 > 0}
$$
L'équation admet donc deux solutions réelles distinctes.

**2. Résolution.**
$$
x = \frac{-b \pm \sqrt{\Delta}}{2a} = \frac{7 \pm \sqrt{25}}{4} = \frac{7 \pm 5}{4}.
$$
Donc
$$
x_1 = \frac{7 - 5}{4} = \frac{2}{4} = \frac{1}{2}, \qquad x_2 = \frac{7 + 5}{4} = \frac{12}{4} = 3.
$$
$$
\boxed{x = \frac{1}{2} \ \text{ou} \ x = 3}
$$

**3. Factorisation.** Avec les racines $x_1 = \dfrac{1}{2}$ et $x_2 = 3$, et $a = 2$ :
$$
2x^2 - 7x + 3 = 2\left(x - \frac{1}{2}\right)(x - 3) = (2x - 1)(x - 3).
$$

*Vérification :* $(2x - 1)(x - 3) = 2x^2 - 6x - x + 3 = 2x^2 - 7x + 3$ $ \checkmark$

$$
\boxed{2x^2 - 7x + 3 = (2x - 1)(x - 3)}
$$

**4. Équation irrationnelle.** $\sqrt{2x + 3} = x$ impose $2x + 3 \geq 0$ (radicand) **et** $x \geq 0$ (le second membre est $\geq 0$ car une racine est $\geq 0$). Donc $x \geq 0$.

On élève au carré :
$$
2x + 3 = x^2 \iff x^2 - 2x - 3 = 0 \iff (x - 3)(x + 1) = 0.
$$
Solutions candidates : $x = 3$ ou $x = -1$.

- $x = -1$ : ne vérifie pas $x \geq 0$ → **parasite** (et $\sqrt{1} = 1 \neq -1$) ;
- $x = 3$ : $\sqrt{2 \times 3 + 3} = \sqrt{9} = 3$ $ \checkmark$

$$
\boxed{x = 3}
$$

**5. Système.** On additionne les deux équations pour éliminer $y$ :
$$
(3x + y) + (x - y) = 10 + 2 \iff 4x = 12 \iff x = 3.
$$
En reportant dans $x - y = 2$ :
$$
3 - y = 2 \iff y = 1.
$$

*Vérification :* $3 \times 3 + 1 = 10$ $ \checkmark$ et $3 - 1 = 2$ $ \checkmark$

$$
\boxed{(x\,;y) = (3\,;1)}
$$

:::remarque Les trois réflexes
- $\Delta$ calculé **avant** de chercher les racines ;
- équation irrationnelle : **condition** puis **vérification** obligatoires ;
- système : une combinaison linéaire bien choisie fait gagner du temps.
:::
