---
titre: Résoudre des équations différentielles du premier et du second ordre
difficulte: 1
type: entrainement
indices:
  - Écris d'abord l'équation sous la forme canonique y′ + ay = b ou y″ + py′ + qy = 0.
  - Pour le premier ordre, cherche une solution constante quand le second membre est constant.
  - Pour le second ordre, résous l'équation caractéristique avant d'écrire la solution.
---

## Énoncé

1. Résoudre l'équation différentielle $y' + 4y = 0$, puis déterminer la solution vérifiant $y(0) = 2$.

2. Résoudre l'équation différentielle $y' - 2y = 6$, puis déterminer la solution vérifiant $y(0) = 1$.

3. Résoudre l'équation différentielle $y'' - y' - 2y = 0$, puis déterminer la solution vérifiant $y(0) = 0$ et $y'(0) = 3$.

4. Résoudre l'équation différentielle $y'' + 9y = 0$.

5. Le nombre $N$ (en grammes) d'une substance radioactive au temps $t$ (en heures) satisfait $N'(t) = -\lambda N(t)$. On sait que $N(0) = 50$ et que la durée de demi-valeur est de $2$ heures, c'est-à-dire $N(2) = 25$.
   - Déterminer $N(t)$ sous la forme $N_0 e^{-\lambda t}$ et donner la valeur de $\lambda$.
   - Calculer $N(6)$.

## Solution

**1.** L'équation est déjà sous la forme $y' + 4y = 0$ avec $a = 4$. La solution générale est

$$
y(x) = k\,e^{-4x}, \qquad k \in \mathbb{R}.
$$

Vérification : $y' = -4k e^{-4x}$ donc $y' + 4y = -4ke^{-4x} + 4ke^{-4x} = 0$ ✓.

Condition $y(0) = 2$ : $y(0) = k\,e^0 = k = 2$, donc

$$
y(x) = 2\,e^{-4x}.
$$

**2.** L'équation $y' - 2y = 6$ s'écrit $y' + (-2)y = 6$, avec $a = -2$ et $b = 6$.

Solution particulière constante : $y_p = \dfrac{b}{a} = \dfrac{6}{-2} = -3$ (vérification : $y_p' - 2y_p = 0 - 2(-3) = 6$ ✓).

Solution générale : $y = k\,e^{-ax} + y_p$, c'est-à-dire

$$
y(x) = k\,e^{2x} - 3.
$$

Condition $y(0) = 1$ : $1 = k - 3$ donc $k = 4$ et

$$
y(x) = 4\,e^{2x} - 3.
$$

Vérification : $y' = 8e^{2x}$, donc $y' - 2y = 8e^{2x} - 2(4e^{2x} - 3) = 8e^{2x} - 8e^{2x} + 6 = 6$ ✓.

**3.** Équation caractéristique de $y'' - y' - 2y = 0$ :

$$
X^2 - X - 2 = 0 \iff (X-2)(X+1) = 0,
$$

racines $r_1 = 2$ et $r_2 = -1$ ($\Delta = 1 + 8 = 9 > 0$). Solution générale :

$$
y(x) = k_1 e^{2x} + k_2 e^{-x}.
$$

Conditions : $y(0) = k_1 + k_2 = 0$. De plus $y'(x) = 2k_1 e^{2x} - k_2 e^{-x}$, donc $y'(0) = 2k_1 - k_2 = 3$.

En additionnant les deux équations : $3k_1 = 3$, donc $k_1 = 1$ et $k_2 = -1$ :

$$
y(x) = e^{2x} - e^{-x}.
$$

Vérification : $y = e^{2x} - e^{-x}$, $y' = 2e^{2x} + e^{-x}$, $y'' = 4e^{2x} - e^{-x}$, alors

$$
y'' - y' - 2y = (4e^{2x} - e^{-x}) - (2e^{2x} + e^{-x}) - 2(e^{2x} - e^{-x}) = 0 \ \checkmark
$$

**4.** Équation caractéristique de $y'' + 9y = 0$ :

$$
X^2 + 9 = 0 \iff X^2 = -9 \iff X = \pm 3i.
$$

Il n'y a pas de racine réelle ($\Delta = -36 < 0$, partie réelle $\alpha = 0$ et $\beta = 3$) : la solution s'écrit avec les fonctions trigonométriques :

$$
y(x) = k_1\cos(3x) + k_2\sin(3x).
$$

C'est une solution **périodique** de période $\dfrac{2\pi}{3}$ : c'est le modèle d'un oscillateur sans frottement.

**5.** L'équation $N' = -\lambda N$ est de premier ordre homogène, de solution générale $N(t) = k\,e^{-\lambda t}$.

- Condition $N(0) = 50$ : $k = 50$, donc $N(t) = 50\,e^{-\lambda t}$.
- Condition $N(2) = 25$ : $50\,e^{-2\lambda} = 25$, soit $e^{-2\lambda} = \dfrac{1}{2}$, d'où $-2\lambda = \ln\dfrac{1}{2} = -\ln 2$ et

$$
\lambda = \frac{\ln 2}{2} \approx 0{,}347 \ \text{h}^{-1}.
$$

Donc $N(t) = 50\,e^{-(\ln 2/2)\,t} = 50 \times 2^{-t/2}$ (en grammes).

- À $t = 6$ h : $N(6) = 50 \times 2^{-6/2} = 50 \times 2^{-3} = \dfrac{50}{8} = 6{,}25$ g.

Interprétation : après 6 heures, soit trois demi-périodes de $2$ h, il ne reste que $\left(\dfrac{1}{2}\right)^3 = \dfrac{1}{8}$ de la masse initiale : $6{,}25$ g sur $50$ g.
