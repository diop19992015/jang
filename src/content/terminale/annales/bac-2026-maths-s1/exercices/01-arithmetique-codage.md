---
titre: Sujet type BAC — Arithmétique et codage d'un message (d'après BAC 2026)
difficulte: 2
type: bac
annee: 2026
indices:
  - L'identité a^{lk} − 1 = (a^l − 1)(a^{l(k−1)} + … + 1) fonctionne pour toute base a.
  - Pour chiffrer, applique y ≡ 11x + 7[26] ; pour déchiffrer, utilise l'équation équivalente en x.
  - Ramène toujours le reste modulo 26 entre 0 et 25 avant de retrouver la lettre.
---

## Énoncé

**Sujet type BAC — Exercice 1 (5 points).**

Le service de sécurité d'un concours commun à Dakar communique en utilisant un système de codage : à chaque lettre d'un message on associe son rang $x$ dans l'alphabet français ($A \to 0$ ; $B \to 1$ ; $\cdots$ ; $Z \to 25$), puis la lettre codée est celle de rang $y$ tel que $y \equiv 11x + 7\,[26]$.

#### Partie I

1. Soient $l$ et $k$ deux entiers naturels non nuls.
   a) Montrer que $3^{lk} - 1$ est divisible par $3^{l} - 1$ et $3^{k} - 1$. — **0,75 pt**
   b) En déduire que pour tout entier naturel $p$, si $3^{p} - 1$ est premier, alors $p$ est premier. — **1 pt**
   c) Le nombre $\Gamma = 3^{5} - 1$ est-il premier ? Que pensez-vous de la réciproque de la proposition résultant de la question b) ? — **0,75 pt**

#### Partie II

2. a) Montrer que $11 \times 19 \equiv 1\,[26]$. — **0,5 pt**
   b) En déduire que l'équation $y \equiv 11x + 7\,[26]$ est équivalente à l'équation $x \equiv 19y + 23\,[26]$. — **0,5 pt**
   c) Déterminer le message codé correspondant au message **J A N G**. — **0,75 pt**
   d) Un agent a reçu le message codé **J H I G**. Décoder ce message. — **0,75 pt**

## Solution

#### Partie I

**1. a) Divisibilité.**

On utilise l'identité de factorisation, valable pour tout réel $a$ :

$$
3^{lk} - 1 = (3^{l})^{k} - 1 = (3^{l} - 1)\left(3^{l(k-1)} + 3^{l(k-2)} + \cdots + 3^{l} + 1\right)
$$

Le second facteur est un entier, donc $3^{l} - 1$ divise $3^{lk} - 1$.

Par le même raisonnement avec $(3^{k})^{l} - 1$ :

$$
3^{lk} - 1 = (3^{k} - 1)\left(3^{k(l-1)} + \cdots + 1\right)
$$

donc $3^{k} - 1$ divise aussi $3^{lk} - 1$.

**b) Réciproque partielle.**

On raisonne par l'absurde. Supposons que $p$ n'est pas premier : il existe deux entiers $l$ et $k$ tels que $p = lk$ avec $2 \leqslant l \leqslant k$.

D'après la question a), $3^{l} - 1$ et $3^{k} - 1$ divisent $3^{p} - 1$. De plus :

$$
1 < 3^{l} - 1 < 3^{p} - 1 \quad (\text{car } 2 \leqslant l < p)
$$

Ainsi $3^{p} - 1$ admet un diviseur strictement compris entre 1 et lui-même : il n'est pas premier.

Donc, si $3^{p} - 1$ est un nombre premier, alors $p$ est un nombre premier.

**c) Le nombre $\Gamma = 3^{5} - 1$.**

$$
\Gamma = 3^{5} - 1 = 243 - 1 = 242 = 2 \times 121 = 2 \times 11^{2}
$$

$\Gamma$ **n'est pas premier**.

Or $p = 5$ est un nombre premier : la réciproque de la proposition de la question b) est donc **fausse** (avoir $p$ premier ne garantit pas que $3^{p} - 1$ soit premier).

#### Partie II

**2. a) Inverse de 11 modulo 26.**

$$
11 \times 19 = 209 = 8 \times 26 + 1 \;\\Longrightarrow\\; \boxed{11 \times 19 \equiv 1\,[26]}
$$

**b) Équation équivalente.**

On multiplie la congruence $y \equiv 11x + 7\,[26]$ par 19 :

$$
19y \equiv 19 \times 11x + 19 \times 7\,[26] \;\\Longleftrightarrow\\; 19y \equiv x + 133\,[26]
$$

Or $133 = 5 \times 26 + 3$, donc $133 \equiv 3\,[26]$ :

$$
19y \equiv x + 3\,[26] \;\\Longleftrightarrow\\; \boxed{x \equiv 19y - 3\,[26] \;\\Longleftrightarrow\\; x \equiv 19y + 23\,[26]}
$$

*(car $-3 \equiv 23\,[26]$)*

**c) Codage de J A N G.**

- **J** : $x = 9$, $y \equiv 11 \times 9 + 7 = 106 \equiv 2\,[26]$ (car $106 = 4 \times 26 + 2$) → lettre de rang 2 : **C**
- **A** : $x = 0$, $y \equiv 7\,[26]$ → lettre de rang 7 : **H**
- **N** : $x = 13$, $y \equiv 143 + 7 = 150 \equiv 20\,[26]$ (car $150 = 5 \times 26 + 20$) → lettre de rang 20 : **U**
- **G** : $x = 6$, $y \equiv 66 + 7 = 73 \equiv 21\,[26]$ (car $73 = 2 \times 26 + 21$) → lettre de rang 21 : **V**

$$
\boxed{\textbf{J A N G} \;\\longrightarrow\\; \textbf{C H U V}}
$$

**d) Décodage de J H I G.**

On utilise $x \equiv 19y + 23\,[26]$ :

- **J** : $y = 9$, $x \equiv 171 + 23 = 194 \equiv 12\,[26]$ (car $194 = 7 \times 26 + 12$) → lettre de rang 12 : **M**
- **H** : $y = 7$, $x \equiv 133 + 23 = 156 \equiv 0\,[26]$ → lettre de rang 0 : **A**
- **I** : $y = 8$, $x \equiv 152 + 23 = 175 \equiv 19\,[26]$ (car $175 = 6 \times 26 + 19$) → lettre de rang 19 : **T**
- **G** : $y = 6$, $x \equiv 114 + 23 = 137 \equiv 7\,[26]$ (car $137 = 5 \times 26 + 7$) → lettre de rang 7 : **H**

$$
\boxed{\textbf{J H I G} \;\\longrightarrow\\; \textbf{M A T H}}
$$

*Contrôle : M → $11 \times 12 + 7 = 139 \equiv 9\,[26]$ → J ✓*
