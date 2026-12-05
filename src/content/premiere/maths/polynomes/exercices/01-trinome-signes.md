---
titre: Étudier un trinôme et construire son tableau de signes
difficulte: 1
type: entrainement
indices:
  - Calcule d’abord $\Delta = b^2 - 4ac$ avec $a$, $b$, $c$ pris avec leurs signes.
  - Une fois les racines trouvées, écris le trinôme sous la forme $a(x-x_1)(x-x_2)$.
  - Le tableau se lit ligne par ligne : chaque facteur a son propre signe.
---

## Énoncé

Soit la fonction $f$ définie sur $\mathbb{R}$ par
$$
f(x) = -2x^2 + 8x - 6.
$$

1. Calculer le discrimininant de $f$.
2. Résoudre l’équation $f(x) = 0$ puis factoriser $f(x)$.
3. Construire le tableau de signes de $f$ sur $\mathbb{R}$.
4. Résoudre l’inéquation $f(x) \geq 0$.

## Solution

**1. Discriminant.**

Ici $a = -2$, $b = 8$, $c = -6$ :
$$
\Delta = b^2 - 4ac = 8^2 - 4 \times (-2) \times (-6) = 64 - 48 = 16.
$$
Donc $\Delta = 16 > 0$ et $\sqrt{\Delta} = 4$.

**2. Racines et factorisation.**

Les racines sont :
$$
x_1 = \frac{-b - \sqrt{\Delta}}{2a} = \frac{-8 - 4}{-4} = \frac{-12}{-4} = 3,
$$
$$
x_2 = \frac{-b + \sqrt{\Delta}}{2a} = \frac{-8 + 4}{-4} = \frac{-4}{-4} = 1.
$$

On range dans l’ordre croissant : $x_1 = 1$ et $x_2 = 3$ (ce sont les zéros de $f$).

Comme $a = -2$, la factorisation complète est :
$$
f(x) = -2(x - 1)(x - 3).
$$

**Vérification** : $-2(x-1)(x-3) = -2(x^2 - 4x + 3) = -2x^2 + 8x - 6$ $\checkmark$

**3. Tableau de signes.**

Le coefficient $-2$ est négatif, $x - 1$ change de signe en $1$, $x - 3$ change de signe en $3$ :

| $x$ | $-\infty$ | | $1$ | | $3$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $-2$ | | $-$ | | $-$ | | $-$ | |
| $x - 1$ | | $-$ | $0$ | $+$ | | $+$ | |
| $x - 3$ | | $-$ | | $-$ | $0$ | $+$ | |
| $f(x)$ | | $-$ | $0$ | $+$ | $0$ | $-$ | |

On vérifie un point : $f(0) = -6 < 0$ (cohérent avec la première colonne) et $f(2) = -8 + 16 - 6 = 2 > 0$ (cohérent avec la colonne du milieu).

**4. Résolution de $f(x) \geq 0$.**

On lit la ligne « signe de $f$ » : $f(x)$ est positif ou nul sur l’intervalle $[1\,;\,3]$.

$$
\boxed{f(x) \geq 0 \iff x \in [1\,;\,3]}
$$

Les bornes sont **incluses** car l’inéquation est en $\geq$ : $f(1) = f(3) = 0$.

:::remarque Lecture par symétrie
Le trinôme $-2x^2+8x-6$ est une parabole orientée vers le bas ($a < 0$) : il est positif **entre** ses racines et négatif en dehors. C’est un contrôle rapide du tableau.
:::
