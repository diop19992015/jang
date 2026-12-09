---
titre: Sujet type BAC — Équations diophantiennes et numération (d'après BAC 2024)
difficulte: 3
type: bac
annee: 2024
indices:
  - Cherche d'abord le PGCD par l'algorithme d'Euclide : il décide de la résolubilité.
  - Une équation ax + by = c se ramène toujours à une relation de Bézout écrite à l'envers.
  - En numération, écris le développement en base dix avant toute congruence modulo 10.
---

## Énoncé

**Sujet type BAC — Exercice 2 (5 points).**

1. On considère les nombres $a = 12246$ et $b = 8676$.
   a) Déterminer le PGCD de $a$ et $b$ par l'algorithme d'Euclide. — **0,5 pt**
   b) L'équation $ax + by = 3$ admet-elle des solutions dans $\mathbb{Z} \times \mathbb{Z}$ ? Justifier. — **0,5 pt**
2. Soit (E) l'équation :

$$
12246x + 8676y = 6
$$

   a) Vérifier que le couple $(-209\,;\;295)$ est solution de (E). — **0,25 pt**
   b) Résoudre dans $\mathbb{Z} \times \mathbb{Z}$ l'équation (E). — **0,75 pt**
   c) En déduire les solutions dans $\mathbb{Z} \times \mathbb{Z}$ de l'équation $24492x + 17352y = 12$. — **0,5 pt**
3. Dire si les propositions suivantes sont vraies ou fausses : — **0,25 pt × 4 = 1 pt**
   - **P1** : dans la base 9, le chiffre 9 existe.
   - **P2** : dans la base 12, la lettre $B$ (valeur 11) est un chiffre.
   - **P3** : $\overline{231}_4 = 45$ en base dix.
   - **P4** : dans la base 5, les chiffres utilisés sont 0 ; 1 ; 2 ; 3 ; 4.
4. Deux commerçantes du marché de Thiès, Awa et Khady, vendent du riz en sachets.
   Un sachet coûte **10 francs**.
   Le chiffre d'affaires d'Awa s'écrit $\overline{3a0b}_6$ et celui de Khady $\overline{2b1a}_5$, en francs.
   a) Donner, en fonction de $a$ et $b$, les expressions de ces deux montants en base dix. — **0,5 pt**
   b) Déterminer les chiffres $a$ et $b$ pour que chacune des deux commerçantes puisse vendre un nombre entier de sachets en dépensant tout son chiffre d'affaires. — **1 pt**

## Solution

**1. a) PGCD de $12246$ et $8676$.**

Algorithme d'Euclide :

$$
12246 = 1 \times 8676 + 3570
$$

$$
8676 = 2 \times 3570 + 1536
$$

$$
3570 = 2 \times 1536 + 498
$$

$$
1536 = 3 \times 498 + 42
$$

$$
498 = 11 \times 42 + 36
$$

$$
42 = 1 \times 36 + 6
$$

$$
36 = 6 \times 6 + 0
$$

Donc :

$$
\boxed{\text{PGCD}(12246\,;\;8676) = 6}
$$

**b) Équation $12246x + 8676y = 3$.**

D'après le théorème de Bézout, $ax + by = c$ admet des solutions dans $\mathbb{Z}\times\mathbb{Z}$ si et seulement si $\text{PGCD}(a\,;\;b)$ divise $c$.

Or $6$ ne divise pas $3$ :

$$
\boxed{\text{Cette équation n'admet aucune solution dans } \mathbb{Z} \times \mathbb{Z}}
$$

**2. a) Vérification du couple $(-209\,;\;295)$.**

$$
12246 \times (-209) + 8676 \times 295 = -2559414 + 2559420 = 6
$$

Le couple $(-209\,;\;295)$ est bien une solution de (E).

**b) Résolution de (E).**

On utilise la relation de Bézout obtenue en remontant les divisions euclidiennes :

$$
6 = 42 - 1 \times 36
$$

$$
6 = 42 - 1 \times (498 - 11 \times 42) = 12 \times 42 - 1 \times 498
$$

$$
6 = 12 \times (1536 - 3 \times 498) - 1 \times 498 = 12 \times 1536 - 37 \times 498
$$

$$
6 = 12 \times 1536 - 37 \times (3570 - 2 \times 1536) = 86 \times 1536 - 37 \times 3570
$$

$$
6 = 86 \times (8676 - 2 \times 3570) - 37 \times 3570 = 86 \times 8676 - 209 \times 3570
$$

$$
6 = 86 \times 8676 - 209 \times (12246 - 1 \times 8676) = -209 \times 12246 + 295 \times 8676
$$

Soit une solution particulière $(x_0\,;\;y_0) = (-209\,;\;295)$.

**Théorème de Gauss** : $12246(x + 209) = 8676(-y - 295)$ et $\text{PGCD}(12246\,;\;8676) = 6$ permet de diviser, mais on raisonne directement sur le plus petit pas : $12246$ et $8676$ admettent pour quotient $a/d = 2041$ et $b/d = 1446$, qui sont premiers entre eux.

Donc $x + 209$ est multiple de $1446$ : $x = -209 + 1446k$. En reportant dans (E) :

$$
12246 \times 1446k + 8676(y - 295) = 0 \;\Longrightarrow\; y = 295 - \frac{12246 \times 1446}{8676}k = 295 - 2041k
$$

$$
\boxed{S = \{(-209 + 1446k\,;\;295 - 2041k) \mid k \in \mathbb{Z}\}}
$$

**c) Équation $24492x + 17352y = 12$.**

On divise tout par 2 (c'est permis, les coefficients et le second membre sont pairs) :

$$
24492x + 17352y = 12 \;\Longleftrightarrow\; 12246x + 8676y = 6 \;\Longleftrightarrow\; (E)
$$

$$
\boxed{S = \{(-209 + 1446k\,;\;295 - 2041k) \mid k \in \mathbb{Z}\} \text{ (même ensemble)}}
$$

**3. Vrai ou faux.**

| Proposition | Réponse |
| --- | --- |
| **P1** : dans la base 9, le chiffre 9 existe | **Faux** (les chiffres vont de 0 à 8) |
| **P2** : dans la base 12, $B$ (valeur 11) est un chiffre | **Vrai** (bases supérieures à 10 : $A = 10$, $B = 11$) |
| **P3** : $\overline{231}_4 = 45$ en base dix | **Vrai** ($2 \times 16 + 3 \times 4 + 1 = 32 + 12 + 1 = 45$) |
| **P4** : dans la base 5, les chiffres sont 0 ; 1 ; 2 ; 3 ; 4 | **Vrai** |

**4. Awa et Khady au marché de Thiès.**

a) Passage en base dix :

$$
\text{Awa} = \overline{3a0b}_6 = 3 \times 6^3 + a \times 6^2 + 0 \times 6 + b
$$

$$
\boxed{\text{Awa} = 648 + 36a + b}
$$

$$
\text{Khady} = \overline{2b1a}_5 = 2 \times 5^3 + b \times 5^2 + 1 \times 5 + a
$$

$$
\boxed{\text{Khady} = 250 + 25b + a}
$$

b) Dépenser tout le chiffre d'affaires en sachets à 10 francs signifie que chaque montant est multiple de 10 :

$$
\begin{cases} 648 + 36a + b \equiv 0 \pmod{10} \\ 250 + 25b + a \equiv 0 \pmod{10} \end{cases}
\;\Longleftrightarrow\;
\begin{cases} 8 + 6a + b \equiv 0 \pmod{10} \\ a + 5b \equiv 0 \pmod{10} \end{cases}
$$

Contraintes de chiffres : $0 \leqslant a \leqslant 5$ (base 6) et $0 \leqslant b \leqslant 4$ (base 5).

On essaie les cinq valeurs possibles de $b$ dans la seconde congruence :

- $b = 0 \Rightarrow a \equiv 0 \Rightarrow a = 0$ ; puis $8 + 0 + 0 = 8 \not\equiv 0$ ;
- $b = 1 \Rightarrow a \equiv 5 \Rightarrow a = 5$ ; puis $8 + 30 + 1 = 39 \equiv 9 \not\equiv 0$ ;
- $b = 2 \Rightarrow a \equiv 0 \Rightarrow a = 0$ ; puis $8 + 0 + 2 = 10 \equiv 0$ ✔
- $b = 3 \Rightarrow a \equiv 5 \Rightarrow a = 5$ ; puis $8 + 30 + 3 = 41 \equiv 1 \not\equiv 0$ ;
- $b = 4 \Rightarrow a \equiv 0 \Rightarrow a = 0$ ; puis $8 + 0 + 4 = 12 \equiv 2 \not\equiv 0$.

$$
\boxed{a = 0 \quad \text{et} \quad b = 2}
$$

Vérification des montants :

$$
\text{Awa} = 648 + 0 + 2 = 650 \text{ francs}, \qquad \text{Khady} = 250 + 50 + 0 = 300 \text{ francs}
$$

Nombre de sachets à 10 francs :

$$
N_{\text{Awa}} = \frac{650}{10} = \boxed{65 \text{ sachets}}, \qquad N_{\text{Khady}} = \frac{300}{10} = \boxed{30 \text{ sachets}}
$$

Les chiffres obtenus sont bien des chiffres valides : $a = 0$ en base 6 et $b = 2$ en base 5.
