# BAC 2023 — Mathématiques (série L)

> Épreuve de **3 heures**, coefficient **2**, séries L1a, L1b, L'1, L2 et LA — épreuve du 1er groupe.
> Sujet officiel du baccalauréat sénégalais, session 2023 — **SANS corrigé officiel**.
>
> **Mode d'emploi** : traite d'abord le sujet dans le temps imparti, sans regarder le corrigé, puis compare ta copie. Les énoncés sont reproduits tels qu'ils ont été donnés.
>
> **Règle de calculatrices** : les calculatrices électroniques non imprimantes avec entrée par clavier sont autorisées. Les calculatrices permettant d'afficher des formulaires ou des tracés de courbe sont interdites. Leur utilisation sera considérée comme une fraude (Cf. Circulaire n° 5990/OB/Dir. du 12.08.1988).

---

## Sujet du BAC 2023

**BAC 2023 · Séries L1a, L1b, L'1, L2, LA · 1er groupe · Durée : 3 heures · Coefficient 2**

### Exercice 1 : (04,5 points)

1. Rappeler la définition d'une suite géométrique et celle d'une suite arithmétique. **(01 pt)**
2. Soit $(u_n)$ une suite arithmétique de raison $r$ et de premier terme $u_0$. Donner l'expression de $u_n$ en fonction de $r$, $n$ et $u_1$. **(0,75 pt)**
3. Soit $(v_n)$ une suite géométrique de raison $q$ et de premier terme $v_0$. Donner l'expression de $v_n$ en fonction de $q$, $n$ et $v_0$. **(0,75 pt)**
4. Soit A un événement d'un univers $\Omega$ dans une épreuve aléatoire.
   - Dans le cas de l'équiprobabilité, rappeler la formule de la probabilité de A. **(01 pt)**
   - Dans le cas de non équiprobabilité, quelle serait la probabilité de A ? **(01 pt)**

### Exercice 2 : (03,5 points)

Soient les suites $(u_n)$ et $(v_n)$ définies par :
$$
\begin{cases}
u_0 = 9 \\
u_{n+1} = \dfrac{1}{3}\,u_n + 2
\end{cases}
\qquad \text{et} \qquad
v_n = u_n - 3.
$$

1. Calculer $u_1$, $u_2$, $v_0$ et $v_1$. **(01 pt)**
2. Montrer que pour tout $n \in \mathbb{N}$, $v_{n+1} = \dfrac{1}{3}\,v_n$. Quelle est la nature de la suite $(v_n)$ ? **(0,5 + 0,5 pt)**
3. Exprimer $v_n$ en fonction de $n$. **(0,5 pt)**
4. Exprimer $u_n$ en fonction de $v_n$, puis en fonction de $n$. **(0,5 + 0,5 pt)**

### Exercice 3 : (06 points)

Aminata a dans son sac sept billets de banque dont trois de 10000 f et quatre de 5000 f.
Elle désire acheter pour son fils un vélo qui coûte 30000 f dans un magasin. Elle tire au hasard simultanément 4 billets de son sac et compte le montant obtenu. On précise que tous les billets ont la même chance d'être tirés.

1. Déterminer tous les montants qu'elle peut obtenir à l'issue de ce tirage. **(02 pts)**
2. Calculer la probabilité d'obtenir un montant supérieur ou égal à 25000 f. **(02 pts)**
3. Quelle est la probabilité d'obtenir exactement le montant permettant à Aminata d'acheter le vélo ? **(02 pts)**

### Exercice 4 : (06 points)

On considère la fonction numérique de la variable réelle $x$ définie par
$$
f(x) = e^{x-1} - x + 1
$$
et $(C_f)$ sa courbe représentative dans un repère orthonormé $(O\,;\,\vec{i}\,;\,\vec{j})$ d'unité 1 cm.

1. Déterminer l'ensemble de définition $D_f$ de f. **(0,5 pt)**
2. Calculer les limites aux bornes de $D_f$. **(0,5 pt)**
3. Montrer que la droite $(D) : y = -x + 1$ est une asymptote oblique à la courbe $(C_f)$ en $-\infty$. **(0,5 pt)**
4. Étudier la position de $(C_f)$ par rapport à $(D)$. **(0,25 pt)**
5. Calculer la dérivée $f'$ de f puis étudier son signe. **(0,75 pt)**
6. Dresser le tableau de variations de f. **(0,5 pt)**
7. Calculer $\displaystyle\lim_{x \to +\infty} \frac{f(x)}{x}$, puis interpréter graphiquement le résultat obtenu. **(0,5 pt)**
8. Tracer la droite $(D)$ et la courbe $(C_f)$ dans le même repère. **(01,5 pt)**
9. Soit la fonction F définie par
$$
F(x) = e^{x-1} - \frac{1}{2}x^2 + x, \qquad \forall x \in \mathbb{R}.
$$
   a. Montrer que F est une primitive de f dans $\mathbb{R}$. **(0,5 pt)**
   b. Calculer $\displaystyle\int_0^2 f(x)\,\mathrm{d}x$, puis interpréter géométriquement le résultat obtenu. **(0,5 pt)**

---

> **Corrigé Kayjang** — l'Office du Bac n'a pas publié de corrigé officiel pour cette session.
> Ce corrigé a été rédigé par l'équipe Kayjang à partir du sujet ; il est sérieux mais non officiel.

---

## Corrigé du BAC 2023 (rédigé par Kayjang)

### Exercice 1 — Rappels de cours (4,5 points)

**1. Définitions. (01 pt)**

- **Suite arithmétique** : une suite $(u_n)$ est arithmétique de raison $r$ si
$$
\forall n \in \mathbb{N},\quad u_{n+1} = u_n + r.
$$
- **Suite géométrique** : une suite $(v_n)$ est géométrique de raison $q$ (avec $v_0 \neq 0$) si
$$
\forall n \in \mathbb{N},\quad v_{n+1} = q\,v_n.
$$

**2. Terme général d'une suite arithmétique. (0,75 pt)**

Pour tout $n \in \mathbb{N}$ :
$$
u_n = u_1 + (n-1)\,r
$$

(equivalentement $u_n = u_0 + n\,r$, le premier terme étant noté $u_0$ dans l'énoncé : les deux écritures sont identiques car $u_1 = u_0 + r$).

**3. Terme général d'une suite géométrique. (0,75 pt)**

Pour tout $n \in \mathbb{N}$ :
$$
v_n = v_0 \times q^{\,n}
$$

**4. Probabilité d'un événement. (01 + 01 pt)**

- **Cas équiprobable** : toutes les issues ont la même probabilité, donc
$$
p(A) = \frac{\text{Card}(A)}{\text{Card}(\Omega)} = \frac{\text{nombre d'issues favorables}}{\text{nombre total d'issues}}.
$$

- **Cas non équiprobable** : on somme les probabilités des issues de A :
$$
p(A) = \sum_{\omega \in A} p(\{\omega\}).
$$

*(Si les issues se répartissent en $k$ classes d'équiprobabilité, $p(A)$ est la somme des $\dfrac{\text{Card de la classe intersectée avec } A}{\text{Card de la classe}} \times$ probabilité de la classe.)*

### Exercice 2 — Suite récurrente et changement d'inconnue (3,5 points)

Données : $u_0 = 9$, $u_{n+1} = \dfrac{1}{3}u_n + 2$ et $v_n = u_n - 3$.

**1. (01 pt)**

$$
u_1 = \frac{1}{3}\,u_0 + 2 = \frac{1}{3}\times 9 + 2 = 3 + 2 = \boxed{5}
$$

$$
u_2 = \frac{1}{3}\,u_1 + 2 = \frac{5}{3} + 2 = \boxed{\frac{11}{3} \approx 3{,}67}
$$

$$
v_0 = u_0 - 3 = 9 - 3 = \boxed{6}, \qquad v_1 = u_1 - 3 = 5 - 3 = \boxed{2}
$$

**2. (0,5 + 0,5 pt)**

Pour tout $n \in \mathbb{N}$ :
$$
v_{n+1} = u_{n+1} - 3 = \left(\frac{1}{3}u_n + 2\right) - 3 = \frac{1}{3}u_n - 1
$$

Or $\dfrac{1}{3}\,v_n = \dfrac{1}{3}(u_n - 3) = \dfrac{1}{3}u_n - 1$, donc bien :
$$
\boxed{v_{n+1} = \frac{1}{3}\,v_n \qquad \forall n \in \mathbb{N}}
$$

**Nature : $(v_n)$ est une suite géométrique de raison $q = \dfrac{1}{3}$** (de premier terme $v_0 = 6$).

**3. (0,5 pt)**

Suite géométrique de premier terme $v_0 = 6$ et de raison $\dfrac{1}{3}$ :
$$
\boxed{v_n = 6 \times \left(\frac{1}{3}\right)^{n} = \frac{6}{3^{\,n}} = 2 \times 3^{\,1-n}}
$$

**4. (0,5 + 0,5 pt)**

Par définition $v_n = u_n - 3$, donc :
$$
\boxed{u_n = v_n + 3}
$$

En injectant le résultat précédent :
$$
\boxed{u_n = 6 \times \left(\frac{1}{3}\right)^{n} + 3 = \frac{6}{3^{\,n}} + 3}
$$

**Contrôles** : $u_0 = 6 + 3 = 9$ ✓ ; $u_1 = 2 + 3 = 5$ ✓ ; $u_2 = \dfrac{2}{3} + 3 = \dfrac{11}{3}$ ✓.

> **Point de vigilance** — l'énoncé annonce « premier terme $u_0$ » mais demande l'expression **en fonction de $r$, $n$ et $u_1$** : écris donc $u_n = u_1 + (n-1)r$ (et rappelle au besoin $u_n = u_0 + nr$). Le terme constant $+2$ se retranche en posant $v_n = u_n - 3$ parce que le point fixe de la récurrence $u \mapsto \frac{1}{3}u + 2$ est $u = 3$ : c'est toujours cette valeur-là qu'on soustrait.

### Exercice 3 — Tirage de billets (6 points)

Données : 7 billets — 3 de 10000 f et 4 de 5000 f ; tirage **simultané** de 4 billets.

**1. Tous les montants possibles. (02 pts)**

Notons $k$ le nombre de billets de 10000 f parmi les 4 tirés. Comme il n'existe que 3 billets de 10000 f mais 4 billets de 5000 f :
$$
k \in \{0\,;\,1\,;\,2\,;\,3\}
$$

Le montant obtenu est :
$$
M = 10000\,k + 5000\,(4-k) = 20000 + 5000\,k
$$

| $k$ | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| $M$ | **20000 f** | **25000 f** | **30000 f** | **35000 f** |

$$
\boxed{\text{Les montants possibles sont } 20000\ \text{f},\ 25000\ \text{f},\ 30000\ \text{f},\ 35000\ \text{f}.}
$$

*(Le montant 40000 f est impossible : il faudrait 4 billets de 10000 f alors qu'il n'y en a que 3.)*

**2. Probabilité d'obtenir au moins 25000 f. (02 pts)**

Le tirage est équiprobable : le nombre total de tirages simultanés de 4 billets parmi 7 est
$$
C_7^4 = \frac{7 \times 6 \times 5 \times 4}{4 \times 3 \times 2 \times 1} = 35
$$

On utilise le complémentaire : l'événement contraire est « montant strictement inférieur à 25000 f », c'est-à-dire $M = 20000$ f, ce qui correspond à $k = 0$ (4 billets de 5000 f choisis parmi les 4) :
$$
N(M = 20000) = C_3^0 \times C_4^4 = 1 \times 1 = 1
$$

$$
p(M \geqslant 25000) = 1 - \frac{1}{35} = \boxed{\frac{34}{35} \approx 0{,}971}
$$

**Vérification directe** :
$$
N(M \geqslant 25000) = \underbrace{C_3^1 C_4^3}_{k=1} + \underbrace{C_3^2 C_4^2}_{k=2} + \underbrace{C_3^3 C_4^1}_{k=3} = 12 + 18 + 4 = 34
$$

$$
\boxed{p(M \geqslant 25000) = \frac{34}{35} \approx 0{,}971}
$$

**3. Probabilité d'obtenir exactement le montant du vélo. (02 pts)**

Le vélo coûte 30000 f, soit $k = 2$ billets de 10000 f (et donc 2 billets de 5000 f) :
$$
N(M = 30000) = C_3^2 \times C_4^2 = 3 \times 6 = 18
$$

$$
\boxed{p(M = 30000) = \frac{18}{35} \approx 0{,}514}
$$

**Répartition complète des probabilités** (contrôle : $1 + 12 + 18 + 4 = 35$ ✓) :

| $M$ | 20000 f | 25000 f | 30000 f | 35000 f |
| --- | --- | --- | --- | --- |
| $p$ | $\frac{1}{35}$ | $\frac{12}{35}$ | $\frac{18}{35}$ | $\frac{4}{35}$ |

### Exercice 4 — Étude de fonction (6 points)

$$
f(x) = e^{x-1} - x + 1
$$

**1. Ensemble de définition. (0,5 pt)**

L'exponentielle est définie sur tout $\mathbb{R}$ et $-x + 1$ aussi :
$$
\boxed{D_f = \mathbb{R} = \,]-\infty\,;+\infty[}
$$

**2. Limites aux bornes. (0,5 pt)**

En $-\infty$ : $e^{x-1} \to 0$ et $-x + 1 \to +\infty$, donc
$$
\lim_{x \to -\infty} f(x) = 0 + (+\infty) = \boxed{+\infty}
$$

En $+\infty$ : l'exponentielle domine la partie polynomiale (elle croît beaucoup plus vite que $x$), donc
$$
\lim_{x \to +\infty} f(x) = \boxed{+\infty}
$$

**3. Asymptote oblique en $-\infty$. (0,5 pt)**

Calculons l'écart entre f et $(D) : y = -x + 1$ :
$$
f(x) - (-x + 1) = \left(e^{x-1} - x + 1\right) + x - 1 = e^{x-1}
$$

Or
$$
\lim_{x \to -\infty} e^{x-1} = 0
$$

Donc $\displaystyle\lim_{x \to -\infty}\left[f(x) - (-x + 1)\right] = 0$, ce qui prouve que :

$$
\boxed{\text{la droite } (D) : y = -x + 1 \text{ est une asymptote oblique à } (C_f) \text{ en } -\infty}
$$

**4. Position de $(C_f)$ par rapport à $(D)$. (0,25 pt)**

Pour **tout** réel $x$ :
$$
f(x) - (-x + 1) = e^{x-1} > 0
$$

car l'exponentielle est strictement positive. Ainsi, pour tout $x \in \mathbb{R}$ :
$$
\boxed{f(x) > -x + 1}
$$

**$(C_f)$ se situe strictement au-dessus de la droite $(D)$ en tous ses points** ; les deux courbes ne se rencontrent jamais, $(C_f)$ ne fait que s'approcher de $(D)$ quand $x \to -\infty$.

**5. Dérivée et son signe. (0,75 pt)**

$f$ est dérivable sur $\mathbb{R}$ :
$$
f'(x) = e^{x-1} - 1
$$

Signe : $f'(x) = 0 \iff e^{x-1} = 1 \iff x - 1 = 0 \iff x = 1$.

Comme l'exponentielle est croissante :

| $x$ | $]-\infty\,;1[$ | $1$ | $]1\,;+\infty[$ |
| --- | --- | --- | --- |
| $e^{x-1}$ | $< 1$ | $= 1$ | $> 1$ |
| $f'(x)$ | $-$ | $0$ | $+$ |

$$
\boxed{f'(x) < 0 \iff x < 1, \qquad f'(x) > 0 \iff x > 1}
$$

**6. Tableau de variations. (0,5 pt)**

$f(1) = e^{0} - 1 + 1 = 1$.

| $x$ | $-\infty$ | $] -\infty\,;1[$ | $1$ | $]1\,;+\infty[$ | $+\infty$ |
| --- | --- | --- | --- | --- | --- |
| $f'(x)$ |  | $-$ | $0$ | $+$ |  |
| $f(x)$ | $+\infty$ | $\searrow$ | $f(1) = 1$ | $\nearrow$ | $+\infty$ |

**$f$ est strictement décroissante sur $]-\infty\,;1[$ et strictement croissante sur $]1\,;+\infty[$ ; elle admet un minimum en $x = 1$ avec $f(1) = 1$.**

**7. $\displaystyle\lim_{x \to +\infty} \frac{f(x)}{x}$. (0,5 pt)**

$$
\frac{f(x)}{x} = \frac{e^{x-1}}{x} - 1 + \frac{1}{x}
$$

Or $\displaystyle\lim_{x \to +\infty} \frac{e^{x-1}}{x} = +\infty$ (l'exponentielle croît plus vite que n'importe quel polynôme) et $\dfrac{1}{x} \to 0$, donc
$$
\boxed{\lim_{x \to +\infty} \frac{f(x)}{x} = +\infty}
$$

**Interprétation graphique** : le quotient $\dfrac{f(x)}{x}$ est le coefficient directeur de la droite qui relie l'origine $O$ au point de $(C_f)$ d'abscisse $x$. Il tend vers $+\infty$ : **la courbe s'élève de plus en plus vite, elle s'écarte de toute droite passant par l'origine** — en $+\infty$, $(C_f)$ n'admet donc aucune asymptote oblique de ce type, contrairement à $-\infty$ où la pente de la courbe tend vers celle de $(D)$.

**8. Tracé de $(C_f)$ et de $(D)$. (01,5 pt)**

Repère orthonormé d'unité 1 cm. Éléments à placer :

- la droite $(D) : y = -x + 1$ (pente $-1$, ordonnée à l'origine $1$) : tracé en tirets ;
- asymptote oblique de $(C_f)$ en $-\infty$ : la courbe s'approche de $(D)$ **par le haut** sans jamais la toucher ;
- la courbe part vers $+\infty$ quand $x \to -\infty$, décroît jusqu'au point $S(1\,;\,1)$ (minimum), puis remonte vers $+\infty$ ;
- $(C_f)$ ne coupe jamais $(D)$ (question 4) ; elle ne coupe pas non plus l'axe des abscisses : $f(x) = 0$ demanderait $e^{x-1} = x - 1$, c'est-à-dire $e^u = u$ avec $u = x - 1$, or $e^u > u$ pour tout réel $u$. Le minimum $S(1\,;\,1)$ étant positif, la courbe reste donc entièrement **au-dessus de l'axe des abscisses** ;
- en $+\infty$, la courbe monte de plus en plus vite (question 7).

**9. Primitive et aire. (0,5 + 0,5 pt)**

**a.** $F(x) = e^{x-1} - \dfrac{1}{2}x^2 + x$ est dérivable sur $\mathbb{R}$ et
$$
F'(x) = e^{x-1} - \frac{1}{2}\cdot 2x + 1 = e^{x-1} - x + 1 = f(x)
$$

$$
\boxed{F \text{ est bien une primitive de f sur } \mathbb{R}}
$$

**b.** Par le théorème de la croissance comparée (ou directement par le théorème fondamental de l'intégration) :
$$
\int_0^2 f(x)\,\mathrm{d}x = \Big[F(x)\Big]_0^2 = F(2) - F(0)
$$

$$
F(2) = e^{2-1} - \frac{1}{2}\times 4 + 2 = e - 2 + 2 = e
$$

$$
F(0) = e^{0-1} - 0 + 0 = e^{-1} = \frac{1}{e}
$$

$$
\int_0^2 f(x)\,\mathrm{d}x = e - \frac{1}{e} \approx 2{,}718 - 0{,}368
$$

$$
\boxed{\int_0^2 f(x)\,\mathrm{d}x = e - \frac{1}{e} \approx 2{,}35}
$$

**Interprétation géométrique** : sur $[0\,;2]$, $f$ est strictement positive (son minimum est $f(1) = 1 > 0$), donc cette valeur est exactement l'aire du domaine plan compris entre la courbe $(C_f)$, l'axe des abscisses et les droites $x = 0$ et $x = 2$ :

$$
\boxed{\mathcal{A} \approx 2{,}35\ \text{cm}^2}
$$

(l'unité graphique étant 1 cm, la valeur numérique de l'intégrale est directement en $\text{cm}^2$).

---

*Source : sujet officiel de la session 2023, 1er groupe (Office du Bac, Sénégal) ; corrigé rédigé par l'équipe Kayjang — aucun corrigé officiel n'a été publié pour cette session.*
