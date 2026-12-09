---
titre: Sujet type BAC — Équations et systèmes en logarithmes (d'après BAC 2024)
difficulte: 2
type: bac
annee: 2024
indices:
  - Écris toujours les conditions d'existence avant d'égaliser les arguments.
  - Dans un système, remplace d'abord ln x + ln y par ln(xy).
  - Rejette toute solution qui rend ln négatif ou nul.
---

## Énoncé

**Sujet type BAC — Exercice 2 (6 points).**

*Contexte : un groupe de vendeuses du marché de Sandaga à Dakar répartit son chiffre d'affaires journalier entre deux étals, notés A et B.*

1. Résoudre dans $\mathbb{R}$ :
   - a. l'équation $\ln(x + 1) + \ln(2x - 3) = \ln 3$. **(1,5 point)**
   - b. l'inéquation $e^{2x} - 5e^x + 4 \leqslant 0$. **(1 point)**
2. Résoudre dans $\mathbb{R}^2$ le système :
$$
\begin{cases}
\ln x + \ln y = \ln 12 \\
e^x \cdot e^y = e^{7}
\end{cases}
$$
**(1,5 point)**
3. Résoudre dans $\mathbb{R}^3$ le système :
$$
\begin{cases}
\ln x - \ln y + \ln z = \ln 16 \\
\ln(x^2) + \ln y - \ln(z^2) = \ln 128 \\
\ln x - \ln(y^2) - \ln z = \ln 2
\end{cases}
$$
**(2 points)**

## Solution

**1.a.** Conditions d'existence : $x + 1 > 0$ soit $x > -1$, et $2x - 3 > 0$ soit $x > 3/2$. On retient donc $x > 3/2$.

$$
\ln\big[(x+1)(2x-3)\big] = \ln 3 \iff (x+1)(2x-3) = 3
$$

$$
2x^2 - x - 3 = 3 \iff 2x^2 - x - 6 = 0
$$

$$
\Delta = 1 + 48 = 49, \qquad x = \frac{1 \pm 7}{4} = 2 \ \text{ou}\ -\frac{3}{2}
$$

$x = -3/2$ est rejeté car $-3/2 < 3/2$.

$$
\boxed{S = \{2\}}
$$

**1.b.** Posons $t = e^x > 0$ :

$$
t^2 - 5t + 4 \leqslant 0 \iff (t-1)(t-4) \leqslant 0 \iff 1 \leqslant t \leqslant 4
$$

$$
1 \leqslant e^x \leqslant 4 \iff 0 \leqslant x \leqslant \ln 4
$$

$$
\boxed{S = \,[0\,;\,\ln 4\,] \approx [0\,;\,1{,}39]}
$$

**2.** Avec $x > 0$, $y > 0$ :

$$
\ln(xy) = \ln 12 \iff xy = 12, \qquad e^{x+y} = e^7 \iff x + y = 7
$$

x et y sont les racines de l'équation $T^2 - 7T + 12 = 0$ :

$$
\Delta = 49 - 48 = 1, \qquad T = \frac{7 \pm 1}{2} = 3 \ \text{ou}\ 4
$$

Les deux ordres sont possibles.

$$
\boxed{S = \big\{(3\,;\,4)\,;\,(4\,;\,3)\big\}}
$$

**3.** Posons $u = \ln x$, $v = \ln y$, $w = \ln z$ (les inconnues x, y, z doivent être strictement positives) :

$$
\begin{cases}
u - v + w = \ln 16 \\
2u + v - 2w = \ln 128 \\
u - 2v - w = \ln 2
\end{cases}
$$

De la première ligne : $w = \ln 16 - u + v$.

- Dans la deuxième :

$$
2u + v - 2(\ln 16 - u + v) = \ln 128 \iff 4u - v = \ln 128 + 2\ln 16 = \ln(128 \times 256) = \ln 32768
$$

- Dans la troisième :

$$
u - 2v - (\ln 16 - u + v) = \ln 2 \iff 2u - 3v = \ln 2 + \ln 16 = \ln 32
$$

Multiplions cette dernière équation par 2 : $4u - 6v = \ln 1024$.

En retranchant : $(4u - v) - (4u - 6v) = \ln 32768 - \ln 1024$

$$
5v = \ln\frac{32768}{1024} = \ln 32 = 5\ln 2 \implies v = \ln 2
$$

D'où $y = e^v = 2$.

Puis $4u = \ln 32768 + v = \ln 32768 + \ln 2 = \ln 65536$, donc

$$
u = \frac{\ln 65536}{4} = \frac{\ln(2^{16})}{4} = \frac{16\ln 2}{4} = 4\ln 2 \implies x = e^u = 2^4 = 16
$$

Et $w = \ln 16 - u + v = 4\ln 2 - 4\ln 2 + \ln 2 = \ln 2 \implies z = 2$.

Vérification dans le système initial :

- $\ln 16 - \ln 2 + \ln 2 = \ln 16$ ✓
- $\ln(16^2) + \ln 2 - \ln(2^2) = \ln 256 + \ln 2 - \ln 4 = \ln\frac{512}{4} = \ln 128$ ✓
- $\ln 16 - \ln(2^2) - \ln 2 = \ln\frac{16}{4 \times 2} = \ln 2$ ✓

$$
\boxed{S = \big\{(16\,;\,2\,;\,2)\big\}}
$$

> **Point de vigilance** — la clé de l'exercice est le changement d'inconnues $u = \ln x$, $v = \ln y$, $w = \ln z$ : on retombe sur un système **linéaire** déjà familier. Sans cette étape, on tourne en rond. Et n'oublie jamais de vérifier à la fin que $x, y, z > 0$ : sinon la solution est rejetée.
