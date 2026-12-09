---
titre: Sujet type BAC — Bases, congruences et variable aléatoire (d'après BAC 2023)
difficulte: 2
type: bac
annee: 2023
indices:
  - Convertis d'abord tous les jetons en base 10, puis calcule leur reste modulo 7.
  - Cherche les puissances dont l'exposant 6 donne le reste 1 modulo 7 (2, 4, 6 le font).
  - Les deux tirages sont faits avec remise : X = Y1 + Y2 avec Y1 et Y2 indépendantes.
---

## Énoncé

**Sujet type BAC — Exercice 2 (05 points).**

*Contexte : le club de mathématiques du lycée Sheikh Anta Diop de Dakar organise une tombola pour financer son voyage au concours régional.*

1. Une urne contient quinze (15) jetons indiscernables au toucher sur lesquels on a inscrit des entiers naturels en base 2, 5, 16 et 10.
   L'urne contient :
   - trois (03) jetons portant le nombre $a = \overline{1011}_2$,
   - cinq (05) jetons portant le nombre $b = \overline{412}_5$,
   - quatre (04) jetons portant le nombre $c = \overline{2B4}_{16}$,
   - trois (03) jetons portant le nombre $d = 2023$.

   a. Déterminer les écritures des nombres $a$, $b$ et $c$ dans la base décimale. **(0,75 pt)**
   b. Déterminer le reste dans la division euclidienne par 7 de chacun des nombres inscrits sur les jetons. **(01 pt)**
2. On pose $S_n = 3^n + 5^n + 6^n$ où $n$ est un entier naturel.
   a. Démontrer que $S_{6n} \equiv 3\,[7]$. **(0,75 pt)**
   b. Déterminer le reste de la division euclidienne de $S_{2026}$ par 7. **(0,5 pt)**
3. L'urne précédente est utilisée dans un jeu dont la règle est la suivante :
   Le joueur tire un jeton, note le numéro et le remet dans l'urne avant de procéder à un second tirage. Pour chaque tirage, le joueur gagnera un nombre de points égal au reste, dans la division euclidienne par 7, du nombre inscrit sur le jeton.
   Soit $X$ la variable aléatoire associée au nombre de points obtenus par le joueur à l'issue des deux tirages.
   a. Déterminer la loi de probabilité de $X$. **(01 pt)**
   b. Calculer son espérance mathématique $E(X)$. **(0,5 pt)**
   c. Calculer la probabilité d'avoir un gain qui dépasse l'espérance. **(0,5 pt)**

## Solution

**1.a.** Passages en base 10 :

$$
a = \overline{1011}_2 = 1\times 2^3 + 0 + 1\times 2 + 1 = \boxed{11}
$$

$$
b = \overline{412}_5 = 4\times 5^2 + 1\times 5 + 2 = 100 + 5 + 2 = \boxed{107}
$$

$$
c = \overline{2B4}_{16} = 2\times 16^2 + 11\times 16 + 4 = 512 + 176 + 4 = \boxed{692}
$$

*(le chiffre $B$ de la base 16 vaut 11 en base 10.)*

**1.b.** Restes dans la division euclidienne par 7 :

| Nombre | Écriture | Division par 7 | Reste |
| --- | --- | --- | --- |
| $a$ | $11$ | $11 = 7 \times 1 + 4$ | $\boxed{4}$ |
| $b$ | $107$ | $107 = 7 \times 15 + 2$ | $\boxed{2}$ |
| $c$ | $692$ | $692 = 7 \times 98 + 6$ | $\boxed{6}$ |
| $d$ | $2023$ | $2023 = 7 \times 289 + 0$ | $\boxed{0}$ |

**2.a.** Commençons par les puissances d'exposant 6 :

$$
3^6 = 729 = 7 \times 104 + 1 \;\Longrightarrow\; 3^6 \equiv 1\,[7]
$$

$$
5^6 = 15625 = 7 \times 2232 + 1 \;\Longrightarrow\; 5^6 \equiv 1\,[7]
$$

$$
6 \equiv -1\,[7] \;\Longrightarrow\; 6^6 \equiv (-1)^6 = 1\,[7]
$$

Donc, pour tout $n \in \mathbb{N}$ :

$$
S_{6n} = 3^{6n} + 5^{6n} + 6^{6n} = \left(3^6\right)^n + \left(5^6\right)^n + \left(6^6\right)^n \equiv 1^n + 1^n + 1^n \equiv 3\,[7]
$$

$$
\boxed{S_{6n} \equiv 3\,[7] \qquad \forall n \in \mathbb{N}} \qquad \blacksquare
$$

**2.b.** $2026 = 6 \times 337 + 4$, donc $2026 \equiv 4\,[6]$ :

$$
S_{2026} = 3^{6\times 337+4} + 5^{6\times 337+4} + 6^{6\times 337+4} = 3^4\left(3^6\right)^{337} + 5^4\left(5^6\right)^{337} + 6^4\left(6^6\right)^{337}
$$

D'après 2.a, les trois puissances $(\cdot)^{337}$ valent $1\,[7]$, donc :

$$
S_{2026} \equiv 3^4 + 5^4 + 6^4 = 81 + 625 + 1296 = 2002
$$

Or $2002 = 7 \times 286$, donc $2002 \equiv 0\,[7]$ :

$$
\boxed{\text{Le reste de la division euclidienne de } S_{2026} \text{ par } 7 \text{ est } 0.}
$$

**3.a.** **Tirage simple** : le reste obtenu, noté $Y$, prend les valeurs suivantes (d'après 1.b) :

| Reste $y$ | 0 | 2 | 4 | 6 |
| --- | --- | --- | --- | --- |
| $p(Y = y)$ | $\dfrac{3}{15}$ | $\dfrac{5}{15}$ | $\dfrac{3}{15}$ | $\dfrac{4}{15}$ |

*(les trois jetons $d$ donnent 0, les cinq $b$ donnent 2, les trois $a$ donnent 4, les quatre $c$ donnent 6 ; total $3 + 5 + 3 + 4 = 15$ ✓)*

**Deux tirages avec remise** : $X = Y_1 + Y_2$, avec $Y_1$ et $Y_2$ indépendantes de même loi. Les valeurs possibles de $X$ sont $0, 2, 4, 6, 8, 10, 12$ (dénominateur commun $15^2 = 225$) :

$$
p(X = 0) = \left(\frac{3}{15}\right)^2 = \frac{9}{225}
$$

$$
p(X = 2) = 2 \times \frac{3}{15} \times \frac{5}{15} = \frac{30}{225}
$$

$$
p(X = 4) = 2 \times \frac{3}{15} \times \frac{3}{15} + \left(\frac{5}{15}\right)^2 = \frac{18 + 25}{225} = \frac{43}{225}
$$

$$
p(X = 6) = 2 \times \frac{3}{15} \times \frac{4}{15} + 2 \times \frac{5}{15} \times \frac{3}{15} = \frac{24 + 30}{225} = \frac{54}{225}
$$

$$
p(X = 8) = 2 \times \frac{5}{15} \times \frac{4}{15} + \left(\frac{3}{15}\right)^2 = \frac{40 + 9}{225} = \frac{49}{225}
$$

$$
p(X = 10) = 2 \times \frac{3}{15} \times \frac{4}{15} = \frac{24}{225}
$$

$$
p(X = 12) = \left(\frac{4}{15}\right)^2 = \frac{16}{225}
$$

**Loi de $X$ :**

| $x$ | 0 | 2 | 4 | 6 | 8 | 10 | 12 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $p(X = x)$ | $\frac{9}{225}$ | $\frac{30}{225}$ | $\frac{43}{225}$ | $\frac{54}{225}$ | $\frac{49}{225}$ | $\frac{24}{225}$ | $\frac{16}{225}$ |

*Contrôle : $9 + 30 + 43 + 54 + 49 + 24 + 16 = 225$ ✓ — la somme des probabilités vaut bien 1.*

**3.b.** Par linéarité, $E(X) = E(Y_1) + E(Y_2) = 2\,E(Y)$ avec :

$$
E(Y) = 0 \times \frac{3}{15} + 2 \times \frac{5}{15} + 4 \times \frac{3}{15} + 6 \times \frac{4}{15} = \frac{0 + 10 + 12 + 24}{15} = \frac{46}{15}
$$

$$
\boxed{E(X) = \frac{92}{15} \approx 6{,}13}
$$

**3.c.** $E(X) = \dfrac{92}{15} \approx 6{,}13$ : les valeurs de $X$ qui la dépassent sont $8$, $10$ et $12$.

$$
p(X > E(X)) = p(X = 8) + p(X = 10) + p(X = 12) = \frac{49 + 24 + 16}{225}
$$

$$
\boxed{p(X > E(X)) = \frac{89}{225} \approx 0{,}396}
$$

> **Point de vigilance** — les deux tirages se font **avec remise** : les événements sont indépendants et on peut multiplier les probabilités. Sans remise, la loi de $X$ serait différente (et $X$ ne serait pas la somme de deux variables indépendantes). Et les $X$ impairs sont impossibles : deux restes pairs donnent toujours une somme paire.
