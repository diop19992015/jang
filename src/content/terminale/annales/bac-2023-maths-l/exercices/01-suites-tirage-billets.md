---
titre: Sujet type BAC — Suite récurrente et tirage de billets (d'après BAC 2023)
difficulte: 2
type: bac
annee: 2023
indices:
  - Le point fixe de u ↦ ½u + 5 vaut 10 : c'est la valeur à soustraire pour obtenir la géométrique.
  - Tirage simultané = combinaisons C n p, jamais d'arrangements.
  - Montant général : M = 8000 + 3000 k, avec k le nombre de billets de 5000 F.
---

## Énoncé

**Sujet type BAC — Exercices 2 et 3 (06 points).**

*Contexte : au marché de Kédougou, Khady tient une petite caisse et suit ses ventes avec une suite numérique ; pour régler un achat, elle tire des billets au hasard.*

**Partie A — Suite récurrente (03 points)**

Soient les suites $(u_n)$ et $(w_n)$ définies par :
$$
\begin{cases}
u_0 = 12 \\
u_{n+1} = \dfrac{1}{2}\,u_n + 5
\end{cases}
\qquad \text{et} \qquad
w_n = u_n - 10.
$$

1. Calculer $u_1$, $u_2$, $w_0$ et $w_1$. **(0,75 pt)**
2. Montrer que pour tout $n \in \mathbb{N}$, $w_{n+1} = \dfrac{1}{2}\,w_n$. Quelle est la nature de la suite $(w_n)$ ? **(0,5 + 0,5 pt)**
3. Exprimer $w_n$ en fonction de $n$. **(0,5 pt)**
4. Exprimer $u_n$ en fonction de $w_n$, puis en fonction de $n$. **(0,75 pt)**

**Partie B — Tirage de billets (03 points)**

Khady a dans sa caisse sept billets de banque dont trois de 5000 F et quatre de 2000 F. Elle désire acheter un tissu wax qui coûte 14000 F. Elle tire au hasard simultanément 4 billets de sa caisse et compte le montant obtenu. On précise que tous les billets ont la même chance d'être tirés.

1. Déterminer tous les montants qu'elle peut obtenir à l'issue de ce tirage. **(01 pt)**
2. Calculer la probabilité d'obtenir un montant supérieur ou égal à 14000 F. **(01 pt)**
3. Calculer la probabilité d'obtenir exactement le montant de 11000 F. **(01 pt)**

## Solution

**Partie A**

**1.** Calculs directs :
$$
u_1 = \frac{1}{2}\,u_0 + 5 = \frac{1}{2}\times 12 + 5 = 6 + 5 = \boxed{11}
$$

$$
u_2 = \frac{1}{2}\,u_1 + 5 = \frac{11}{2} + 5 = \boxed{\frac{21}{2} = 10{,}5}
$$

$$
w_0 = u_0 - 10 = 12 - 10 = \boxed{2}, \qquad w_1 = u_1 - 10 = 11 - 10 = \boxed{1}
$$

**2.** Pour tout $n \in \mathbb{N}$ :
$$
w_{n+1} = u_{n+1} - 10 = \left(\frac{1}{2}u_n + 5\right) - 10 = \frac{1}{2}u_n - 5
$$

Or $\dfrac{1}{2}\,w_n = \dfrac{1}{2}(u_n - 10) = \dfrac{1}{2}u_n - 5$, donc bien :
$$
\boxed{w_{n+1} = \frac{1}{2}\,w_n \qquad \forall n \in \mathbb{N}}
$$

**Nature : $(w_n)$ est une suite géométrique de raison $q = \dfrac{1}{2}$** (de premier terme $w_0 = 2$).

**3.** Suite géométrique de premier terme $2$ et de raison $\dfrac{1}{2}$ :
$$
\boxed{w_n = 2 \times \left(\frac{1}{2}\right)^{n} = 2^{\,1-n}}
$$

**4.** Par définition :
$$
\boxed{u_n = w_n + 10}
$$

d'où
$$
\boxed{u_n = 2 \times \left(\frac{1}{2}\right)^{n} + 10 = 2^{\,1-n} + 10}
$$

**Contrôles** : $u_0 = 2 + 10 = 12$ ✓ ; $u_1 = 1 + 10 = 11$ ✓ ; $u_2 = \frac{1}{2} + 10 = 10{,}5$ ✓.

> **Point de vigilance** — la soustraction $10$ n'est pas choisie au hasard : c'est le point fixe de $u \mapsto \frac{1}{2}u + 5$, solution de $u = \frac{1}{2}u + 5$. Si tu soustrais une autre valeur, tu n'obtiens **jamais** de suite géométrique.

**Partie B**

Le tirage est simultané : on utilise des combinaisons. Nombre total de tirages de 4 billets parmi 7 :
$$
C_7^4 = \frac{7 \times 6 \times 5 \times 4}{4 \times 3 \times 2 \times 1} = 35
$$

**1.** Notons $k$ le nombre de billets de 5000 F parmi les 4 tirés. Comme il n'y a que 3 billets de 5000 F mais 4 billets de 2000 F :
$$
k \in \{0\,;\,1\,;\,2\,;\,3\}, \qquad M = 5000\,k + 2000\,(4-k) = 8000 + 3000\,k
$$

| $k$ | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| $M$ | **8000 F** | **11000 F** | **14000 F** | **17000 F** |

$$
\boxed{\text{Les montants possibles sont } 8000\ \text{F},\ 11000\ \text{F},\ 14000\ \text{F},\ 17000\ \text{F}.}
$$

**2.** $M \geqslant 14000$ F correspond à $k = 2$ ou $k = 3$ :
$$
N(M \geqslant 14000) = C_3^2 \times C_4^2 + C_3^3 \times C_4^1 = 3 \times 6 + 1 \times 4 = 18 + 4 = 22
$$

$$
\boxed{p(M \geqslant 14000) = \frac{22}{35} \approx 0{,}629}
$$

**3.** $M = 11000$ F correspond à $k = 1$ (un billet de 5000 F et trois de 2000 F) :
$$
N(M = 11000) = C_3^1 \times C_4^3 = 3 \times 4 = 12
$$

$$
\boxed{p(M = 11000) = \frac{12}{35} \approx 0{,}343}
$$

**Contrôle** : $1 + 12 + 18 + 4 = 35$ ✓ — la somme des probabilités des quatre montants vaut bien 1.
