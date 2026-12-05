---
titre: Sujet type BAC — Équations différentielles et décroissance radioactive
difficulte: 3
type: bac
annee: 2023
indices:
  - Écris l'équation sous la forme y′ + ay = b pour identifier a et b.
  - Pour l'ordre 2 : équation caractéristique, puis conditions initiales dans l'ordre.
  - N′ = −λN est une croissance exponentielle à exposant négatif : N(t) = N(0) e^{−λt}.
---

## Énoncé

On considère l'équation différentielle

$$
y' + 3y = 9.
$$

**Partie A — Équation du premier ordre**

1. Déterminer une solution particulière **constante** de cette équation.
2. Écrire la solution générale de l'équation, puis déterminer la solution vérifiant $y(0) = 0$. On appellera $y_1$ cette solution.

**Partie B — Équation du second ordre**

On considère ensuite l'équation différentielle

$$
y'' + 4y' + 4y = 0.
$$

3. Résoudre l'équation caractéristique associée et écrire la solution générale de l'équation.
4. Déterminer la solution vérifiant $y(0) = 1$ et $y'(0) = 0$.

**Partie C — Application physique : décroissance radioactive**

Une substance radioactive a pour masse initiale $m_0 = 80$ g au temps $t = 0$ (en heures). Sa masse $m(t)$ satisfait l'équation

$$
m'(t) = -\lambda\, m(t), \qquad \lambda > 0,
$$

et sa durée de demi-valeur est $T = 4$ heures, c'est-à-dire $m(4) = 40$ g.

5. Résoudre l'équation différentielle, puis déterminer la constante $\lambda$.
6. Calculer la masse restante au bout de $12$ heures.

## Solution

**Partie A**

**1.** Une solution constante $y_p$ vérifie $y_p' = 0$ : l'équation devient alors $3y_p = 9$, donc

$$
y_p = 3.
$$

Vérification : $y_p' + 3y_p = 0 + 3 \times 3 = 9$ ✓.

**2.** L'équation homogène associée est $y' + 3y = 0$, de solution générale $k\,e^{-3x}$. La solution générale de l'équation complète est la somme de la solution particulière et de celle de l'homogène :

$$
y(x) = k\,e^{-3x} + 3, \qquad k \in \mathbb{R}.
$$

Condition $y(0) = 0$ : $0 = k + 3$, donc $k = -3$ et

$$
y_1(x) = 3 - 3\,e^{-3x} = 3\left(1 - e^{-3x}\right).
$$

Vérification : $y_1' = 9e^{-3x}$, donc $y_1' + 3y_1 = 9e^{-3x} + 9\left(1 - e^{-3x}\right) = 9$ ✓, et $y_1(0) = 0$ ✓.

**Partie B**

**3.** L'équation caractéristique de $y'' + 4y' + 4y = 0$ est

$$
X^2 + 4X + 4 = 0 \iff (X+2)^2 = 0.
$$

Il y a une **racine double** $r = -2$ ($\Delta = 16 - 16 = 0$). Dans ce cas, la solution générale s'écrit

$$
y(x) = (k_1 + k_2 x)\,e^{-2x}.
$$

**4.** Conditions initiales. D'abord $y(0) = 1$ :

$$
y(0) = (k_1 + 0)\times 1 = k_1 = 1.
$$

Ensuite, on dérive (produit d'une somme et de l'exponentielle) :

$$
y'(x) = k_2\,e^{-2x} - 2(k_1 + k_2 x)\,e^{-2x} = \big(k_2 - 2k_1 - 2k_2 x\big)e^{-2x}.
$$

La condition $y'(0) = 0$ donne $k_2 - 2k_1 = 0$, soit $k_2 = 2k_1 = 2$. Donc

$$
y(x) = (1 + 2x)\,e^{-2x}.
$$

Vérification : $y(0) = 1$ ✓ ; $y'(x) = (2 - 2(1+2x))e^{-2x} = -4x\,e^{-2x}$, donc $y'(0) = 0$ ✓. Et

$$
y'' = (-4 + 8x)e^{-2x}, \quad y'' + 4y' + 4y = (-4+8x)e^{-2x} - 16x e^{-2x} + (4 + 8x)e^{-2x} = 0 \ \checkmark
$$

**Partie C**

**5.** L'équation $m' = -\lambda m$ est du premier ordre homogène : sa solution générale est

$$
m(t) = k\,e^{-\lambda t}.
$$

Condition $m(0) = 80$ : $k = 80$, donc $m(t) = 80\,e^{-\lambda t}$.

Condition $m(4) = 40$ : $80\,e^{-4\lambda} = 40$, soit $e^{-4\lambda} = \dfrac{1}{2}$. En prenant le logarithme :

$$
-4\lambda = \ln\frac{1}{2} = -\ln 2 \quad \Longrightarrow \quad \lambda = \frac{\ln 2}{4} \approx 0{,}173 \ \text{h}^{-1}.
$$

Donc

$$
m(t) = 80\,e^{-(\ln 2/4)\,t} = 80 \times 2^{-t/4} \ \text{(grammes)}.
$$

**6.** Au bout de $12$ heures :

$$
m(12) = 80 \times 2^{-12/4} = 80 \times 2^{-3} = \frac{80}{8} = 10 \text{ g}.
$$

Interprétation : $12$ heures représentent exactement **trois durées de demi-valeur** ($12 = 3 \times 4$), donc la masse est divisée par $2^3 = 8$ : $80 \to 40 \to 20 \to 10$ g.

:::remarque Barème indicatif (10 points)
Partie A : 4 points ($1 + 3$). Partie B : 3 points ($1{,}5 + 1{,}5$). Partie C : 3 points ($2 + 1$). Oublier la constante $k$ avant d'utiliser $y(0)$ annule la fin de la question 2 ; écrire $(k_1 + k_2x)e^{+2x}$ (signe de l'exposant inversé) fait perdre la question 3 entière ; la question 6 sans interprétation en demi-périodes garde ses points de calcul mais pas celui de rédaction.
:::
