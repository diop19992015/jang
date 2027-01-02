---
titre: Sujet type BAC — Division euclidienne et signe d’un polynôme
difficulte: 3
type: bac
indices:
  - Cherche une racine entière parmi les diviseurs de $P(0) = 6$ : $\pm 1$, $\pm 2$, $\pm 3$, $\pm 6$.
  - Utilise le critère du reste : $P(\alpha) = 0$ pour que $(x-\alpha)$ soit un facteur.
  - Pour la partie signe, factorise complètement avant de construire le tableau.
---

## Énoncé

On considère le polynôme $P$ défini par
$$
P(x) = x^3 - 2x^2 - 5x + 6.
$$

**Partie A — Factorisation**

1. En cherchant une racine entière de $P$, montrer que $(x - 1)$ est un facteur de $P$.
2. Effectuer la division euclidienne de $P$ par $(x - 1)$ et en déduire la factorisation complète de $P$.
3. Résoudre sur $\mathbb{R}$ l’équation $P(x) = 0$.

**Partie B — Étude de signe**

4. Construire le tableau de signes de $P$ sur $\mathbb{R}$.
5. Résoudre l’inéquation $P(x) \leq 0$.

**Partie C — Application**

6. Soit $g(x) = \dfrac{P(x)}{x - 4}$ définie sur $\mathbb{R} \setminus \{4\}$. Déterminer le signe de $g(x)$.

## Solution

**Partie A**

**1.** On teste des valeurs entières. Calculons :
- $P(1) = 1 - 2 - 5 + 6 = 0$.

Donc $P(1) = 0$, et d’après le critère du reste, la division de $P$ par $(x - 1)$ a pour reste $P(1) = 0$. Ainsi $(x-1)$ divise $P$ : c’est un facteur de $P$.

*(1 point)*

**2.** Division euclidienne de $P$ par $(x-1)$ :

- $x^3 \div x = x^2$ ; $P(x) - (x-1)x^2 = x^3 - 2x^2 - 5x + 6 - (x^3 - x^2) = -x^2 - 5x + 6$.
- $-x^2 \div x = -x$ ; $(-x^2 - 5x + 6) - (x-1)(-x) = -x^2 - 5x + 6 + x^2 - x = -6x + 6$.
- $-6x \div x = -6$ ; $(-6x + 6) - (x-1)(-6) = -6x + 6 + 6x - 6 = 0$.

Le reste est $0$ :
$$
P(x) = (x - 1)(x^2 - x - 6).
$$

Or $x^2 - x - 6$ a pour discriminant $\Delta = 1 + 24 = 25 > 0$, avec les racines $\dfrac{1 \pm 5}{2}$, soit $3$ et $-2$ :
$$
x^2 - x - 6 = (x - 3)(x + 2).
$$

**Factorisation complète :**
$$
\boxed{P(x) = (x - 1)(x - 3)(x + 2)}
$$

*(2 points — 1 point pour la division, 1 point pour la factorisation totale)*

**3.** $P(x) = 0$ si et seulement si l’un des trois facteurs est nul :
$$
x - 1 = 0 \ \text{ou} \ x - 3 = 0 \ \text{ou} \ x + 2 = 0,
$$
soit
$$
\boxed{x = -2 \quad \text{ou} \quad x = 1 \quad \text{ou} \quad x = 3}.
$$

*(1 point)*

**Partie B**

**4.** Les trois facteurs s’annulent respectivement en $-2$, $1$ et $3$, rangés dans l’ordre croissant. Chaque facteur est linéaire avec un coefficient positif :

| $x$ | $-\infty$ | | $-2$ | | $1$ | | $3$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $x + 2$ | | $-$ | $0$ | $+$ | | $+$ | | $+$ | |
| $x - 1$ | | $-$ | | $-$ | $0$ | $+$ | | $+$ | |
| $x - 3$ | | $-$ | | $-$ | | $-$ | $0$ | $+$ | |
| $P(x)$ | | $-$ | $0$ | $+$ | $0$ | $-$ | $0$ | $+$ | |

Le signe du produit alterne (nombre de facteurs négatifs de $3$ à $0$).

**5.** On lit la ligne « signe de $P$ » : $P(x) \leq 0$ sur
$$
\boxed{x \in \,]-\infty\,;\,-2\,] \ \cup \ [1\,;\,3\,]}
$$
Les bornes sont incluses car l’inéquation est en $\leq$ (les valeurs $-2$, $1$ et $3$ annulent $P$).

*(2 points — 1 point pour le tableau complet, 1 point pour l’union d’intervalles avec crochets)*

**Partie C**

**6.** $g(x) = \dfrac{(x-1)(x-3)(x+2)}{x-4}$ pour $x \neq 4$.

Les zéros du numérateur sont $-2$, $1$, $3$ et la singularité est $x = 4$. Tous ces nombres sont rangés dans l’ordre $-2 < 1 < 3 < 4$. On complète le tableau avec la ligne $x - 4$ :

| $x$ | $-\infty$ | | $-2$ | | $1$ | | $3$ | | $4$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $P(x)$ | | $-$ | $0$ | $+$ | $0$ | $-$ | $0$ | $+$ | | $+$ | |
| $x - 4$ | | $-$ | | $-$ | | $-$ | | $-$ | $0$ | $+$ | |
| $g(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | $0$ | $-$ | $\Vert$ | $+$ | |

Le signe de $g$ est le quotient des signes :

$$
\boxed{
\begin{aligned}
g(x) > 0 &\iff x \in \,]-\infty\,;\,-2\,[ \cup \,]1\,;\,3\,[ \cup \,]4\,;\,+\infty[ \\
g(x) < 0 &\iff x \in \,]-2\,;\,1\,[ \cup \,]3\,;\,4\,[
\end{aligned}
}
$$

De plus, $g(x) = 0$ pour $x \in \{-2\,;\,1\,;\,3\}$, et $g$ n’est pas définie en $x = 4$.

*(2 points — 1 point pour le tableau avec la singularité, 1 point pour la conclusion correcte)*

:::methode Ce que le correcteur attend
- **Chercher une racine** de façon méthodique (test de $P(1)$, $P(-1)$, diviseurs de $6$) plutôt que deviner.
- Écrire le **critère du reste** ($P(\alpha) = 0$) quand on conclut qu’un facteur divise le polynôme.
- Ne jamais s’arrêter à $x^2 - x - 6$ : la **factorisation complète** est indispensable pour le signe.
- Tableau de signes avec **tous les facteurs**, bornes croissantes, et la ligne finale « signe de $P$ ».
- Intervalles conclus avec les **bons crochets** : borne incluse pour $\leq$ ou $\geq$, exclue pour $<$ ou $>$ et toujours exclue là où l’expression n’est pas définie.
:::
