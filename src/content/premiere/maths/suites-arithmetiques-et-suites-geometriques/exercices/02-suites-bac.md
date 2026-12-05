---
titre: Sujet type BAC — Suites, somme et intérêts composés
difficulte: 3
type: bac
annee: 2023
indices:
  - Pour $(u_n)$, calcule $u_{n+1} - u_n$ : si c’est une constante, c’est une suite arithmétique.
  - La somme $u_0 + \dots + u_{n-1}$ comporte exactement $n$ termes.
  - Pour le capital, identifie la raison $q = 1 + i$ de la suite géométrique.
---

## Énoncé

On considère la suite $(u_n)$ définie par $u_0 = 12$ et, pour tout entier $n \geq 0$,
$$
u_{n+1} = u_n + 7.
$$

**Partie A — Suite arithmétique**

1. Montrer que $(u_n)$ est une suite arithmétique et donner sa raison.
2. Déterminer le terme général $u_n$.
3. Calculer $u_{50}$.
4. Calculer la somme $S_{50} = u_0 + u_1 + \dots + u_{49}$.

**Partie B — Suite géométrique et économie**

5. On considère ensuite la suite $(v_n)$ définie par $v_0 = 200\,000$ et $v_{n+1} = 1{,}08 \, v_n$ (unité : francs CFA). Montrer que $(v_n)$ est géométrique et donner sa raison.
6. Donner le terme général de $(v_n)$, puis calculer le capital obtenu après $5$ ans (c'est-à-dire $v_5$), arrondi à la unité.
7. Combien de temps faut-il pour que le capital dépasse $400\,000$ F ? Justifier.

**Partie C — Preuve par récurrence**

8. On pose, pour tout entier $n \geq 1$,
$$
T_n = 1 + 2 + 3 + \dots + n.
$$
Montrer par récurrence que $T_n = \dfrac{n(n+1)}{2}$ pour tout entier $n \geq 1$.

## Solution

**Partie A**

**1.** Pour tout $n$ :
$$
u_{n+1} - u_n = 7
$$
La différence est constante (indépendante de $n$) : $(u_n)$ est bien une **suite arithmétique**, de raison
$$
\boxed{r = 7}
$$

*(1 point)*

**2.** Suite arithmétique de premier terme $u_0 = 12$ et de raison $r = 7$ :
$$
\boxed{u_n = u_0 + n r = 12 + 7n}
$$

*Vérification :* $u_0 = 12$ $ \checkmark$ ; $u_1 = 19$ et $u_0 + 7 = 19$ $ \checkmark$

*(1 point)*

**3.** En $n = 50$ :
$$
u_{50} = 12 + 7 \times 50 = 12 + 350 = \boxed{362}
$$

*(1 point)*

**4.** $S_{50} = u_0 + u_1 + \dots + u_{49}$ : de $0$ à $49$ inclus, il y a $49 - 0 + 1 = 50$ termes. Dernier terme :
$$
u_{49} = 12 + 7 \times 49 = 12 + 343 = 355.
$$

Formule de la somme arithmétique :
$$
S_{50} = 50 \times \frac{u_0 + u_{49}}{2} = 50 \times \frac{12 + 355}{2} = 50 \times \frac{367}{2} = 25 \times 367 = \boxed{9175}
$$

*(2 points — 1 point pour le nombre de termes et le dernier terme, 1 point pour l’application correcte de la formule)*

**Partie B**

**5.** Pour tout $n$ :
$$
\frac{v_{n+1}}{v_n} = \frac{1{,}08 \, v_n}{v_n} = 1{,}08
$$
($v_n > 0$ car $v_0 = 200\,000 > 0$ et $1{,}08 > 0$). Le rapport est constant : $(v_n)$ est une **suite géométrique** de raison
$$
\boxed{q = 1{,}08}
$$

*(1 point)*

**6.** Terme général :
$$
\boxed{v_n = 200\,000 \times 1{,}08^n}
$$

Après $5$ ans :
$$
v_5 = 200\,000 \times 1{,}08^5.
$$
Calcul : $1{,}08^5 \approx 1{,}469328$. Donc
$$
v_5 \approx 200\,000 \times 1{,}469328 \approx \boxed{293\,866 \ \text{F}}
$$

*(1 point)*

**7.** On cherche le plus petit entier $n$ tel que $v_n > 400\,000$ :
$$
200\,000 \times 1{,}08^n > 400\,000 \iff 1{,}08^n > 2.
$$

Calculs successifs :
- $1{,}08^9 \approx 1{,}999 < 2$ ;
- $1{,}08^{10} \approx 2{,}1589 > 2$.

Donc $n = 10$ est le plus petit entier vérifiant l'inégalité.

$$
\boxed{\text{Il faut } 10 \text{ ans pour que le capital dépasse } 400\,000 \ \text{F}}
$$

*Justification rigoureuse :* la suite $(1{,}08^n)$ est strictement croissante (raison $1{,}08 > 1$), donc l'ensemble des entiers vérifiant $1{,}08^n > 2$ est de la forme $[n_0\,;+\infty[$ : il suffit de trouver le premier, qui est $10$.

*(2 points — 1 point pour l’inégalité réduite, 1 point pour le résultat $n = 10$ avec justification de la monotonie)*

**Partie C**

**8.** On veut montrer $H(n) : T_n = \dfrac{n(n+1)}{2}$ pour tout entier $n \geq 1$.

*Étape 1 — cas de base ($n = 1$) :*
$$
T_1 = 1 \qquad \text{et} \qquad \frac{1 \times 2}{2} = 1.
$$
Les deux membres sont égaux : $H(1)$ est vraie.

*Étape 2 — hypothèse de récurrence :* on suppose $H(n)$ vraie pour un entier $n \geq 1$ fixé, c'est-à-dire
$$
T_n = 1 + 2 + \dots + n = \frac{n(n+1)}{2}.
$$

*Étape 3 — passage de $n$ à $n+1$ :* par définition,
$$
T_{n+1} = T_n + (n+1).
$$
En appliquant l'hypothèse $H(n)$ :
$$
T_{n+1} = \frac{n(n+1)}{2} + (n+1) = (n+1) \left(\frac{n}{2} + 1\right) = (n+1) \times \frac{n + 2}{2} = \frac{(n+1)(n+2)}{2}.
$$
Or $\dfrac{(n+1)(n+2)}{2} = \dfrac{(n+1)\big((n+1)+1\big)}{2}$ : c'est exactement $H(n+1)$.

*Étape 4 — conclusion :* $H(1)$ est vraie et $H(n) \Rightarrow H(n+1)$ : d'après le **principe de récurrence**, $H(n)$ est vraie pour tout entier $n \geq 1$.

$$
\boxed{T_n = \frac{n(n+1)}{2} \quad \forall n \geq 1}
$$

*(3 points — 1 point cas de base, 1 point hypothèse et passage à $n+1$, 1 point conclusion par récurrence)*

:::methode Ce que le correcteur attend
- L’identification de la suite justifiée par le calcul de la différence (arithmétique) ou du rapport (géométrique).
- Le nombre de termes **compté explicitement** ($u_0$ à $u_{49}$ : $50$ termes).
- Le capital traité comme une suite géométrique avec raison $1{,}08$, résultat arrondi avec l’unité.
- La récurrence rédigée en **quatre temps** : cas de base, hypothèse, passage à $n+1$, conclusion.
- Dans la partie B7 : la monotonie de la suite invoquée pour justifier que $n = 10$ est bien le **premier** entier convenable.
:::
