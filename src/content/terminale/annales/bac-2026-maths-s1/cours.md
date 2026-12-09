# BAC 2026 — Mathématiques (S1, S3)

> Épreuve de **4 heures**, coefficient **8**, séries S1, S1A et S3 — épreuve du 1er groupe.
> Sujet officiel du baccalauréat sénégalais, session 2026, avec **corrigé officiel** (« Esquisse de corrigé » de l'Office du Bac).
>
> **Mode d'emploi** : traite d'abord le sujet dans le temps imparti, sans regarder le corrigé, puis compare ta copie. Les énoncés sont reproduits tels qu'ils ont été donnés.
>
> **Règle de calculatrices** : les calculatrices électroniques non imprimantes avec entrée unique par clavier sont autorisées. Les calculatrices permettant d'afficher des formulaires ou des tracés de courbe sont interdites ; leur utilisation sera considérée comme une fraude (Circulaire n° 5990/OB/DIR. du 12 08 1998).

---

## Sujet du BAC 2026

**BAC 2026 · Séries S1, S1A, S3 · 1er groupe · Durée : 4 heures · Coefficient 8**

### Exercice 1 : (05 points)

Les agents du service chargé de sécuriser les épreuves d'un concours communiquent entre eux en utilisant un système de codage qui fonctionne de la manière suivante :

- À chaque lettre d'un message, on associe son rang $x$ dans l'alphabet français.
  Ainsi, $A \to 0$ ; $B \to 1$ ; $\cdots$ $Z \to 25$.
- La lettre codée correspondant à la lettre initiale est celle dont le rang dans l'alphabet français est le nombre $y$ tel que $y \equiv 7x + \beta\,[26]$, où $\beta$ est le reste de $5^{2^{\delta}-1}$ dans la division euclidienne par $2^{\delta} - 1$, le nombre $\delta$ étant donné en base 16 par : $\delta = 189E1_{16} - 187D8_{16}$.

#### Partie I

1. Soient $l$ et $k$ deux entiers naturels non nuls.
   a) Montrer que $2^{lk} - 1$ est divisible par $2^{l} - 1$ et $2^{k} - 1$. — **0,5 pt**
   b) En déduire que pour tout entier naturel $p$, si $2^{p} - 1$ est premier, alors $p$ est premier. — **0,5 pt**
   c) Le nombre $\Gamma = 2^{11} - 1$ est-il premier ? Que pensez-vous alors de la réciproque de la proposition résultant de la question b) ? — **0,5 pt**
2. Montrer que $\delta = 521$, puis justifier que $\delta$ est un nombre premier. — **0,75 pt**
3. En admettant que $2^{\delta} - 1$ est un nombre premier, montrer que $\beta = 5$. — **0,5 pt**

   On pourra utiliser le petit théorème de Fermat dont l'énoncé est le suivant : pour tout nombre premier $p$ et pour tout entier naturel non nul $x$, on a : $x^{p} \equiv x\,[p]$.

4. Montrer que l'équation $y \equiv 7x + 5\,[26]$ est équivalente à l'équation $x \equiv 15y + 3\,[26]$. — **0,5 pt**

#### Partie II

1. a) Montrer que la lettre codée correspondant à la lettre **N** est **S**. — **0,25 pt**
   b) Déterminer le message qui code le message **N G O R**. — **0,75 pt**
2. Un des agents a reçu un message codé **L F I C**. Décoder ce message. — **0,75 pt**

### Exercice 2 : (05 points)

#### Partie I

On dispose de trois urnes $U_1$, $U_2$ et $U_3$ :

- l'urne $U_1$ contient 10 jetons numérotés de 11 à 20 ;
- l'urne $U_2$ contient trois boules marquées 0, deux boules marquées 4, et une boule marquée 2 ;
- l'urne $U_3$ contient deux boules marquées 0, trois boules marquées −4, et une boule marquée 6.

Dans chaque urne, les éléments sont indiscernables au toucher.

Une épreuve consiste d'abord à tirer simultanément deux jetons de l'urne $U_1$ :

- si on obtient deux nombres premiers, on tire successivement avec remise deux boules dans $U_2$ ;
- sinon, on tire successivement sans remise deux boules dans $U_3$.

Dans chacun des cas, le nombre marqué sur la première boule est noté $\alpha$ et celui marqué sur la deuxième boule est noté $\beta$.

À chaque résultat $(\alpha\,;\,\beta)$ de l'épreuve, on associe l'application $\Psi_{\alpha,\beta}$ du plan complexe muni du repère orthonormé direct $(O\,;\,\vec{e_1},\,\vec{e_2})$ dans lui-même, qui, à tout point $M(z)$ associe le point $M'(z')$ tel que :

$$
z' = \frac{\alpha}{4}\,e^{i\frac{\pi\beta}{24}}\,z + i
$$

1. Montrer que la probabilité pour que $\Psi_{\alpha,\beta}$ soit une isométrie est $\dfrac{43}{90}$. — **0,5 pt**
2. Calculer la probabilité pour que $\Psi_{\alpha,\beta}$ soit une translation. — **0,5 pt**
3. Calculer la probabilité pour que $\Psi_{\alpha,\beta}$ soit une homothétie. — **0,5 pt**
4. Calculer la probabilité pour que $\Psi_{\alpha,\beta}$ soit une rotation. — **0,5 pt**
5. On effectue cette épreuve $n$ fois de suite ($n \geqslant 2$) et de manière indépendante. Déterminer la plus petite valeur de $n$ pour être sûr à au moins 99 % d'obtenir au moins une fois une isométrie. — **0,5 pt**

#### Partie II

On note $S = t \circ \Psi_{2,6}$, où $t$ est la translation de vecteur $-\vec{e_2}$ et $\mathcal{H}$ la courbe d'équation : $x^{2} - 2x - 4y^{2} = 0$.

1. a) Montrer que $\mathcal{H}$ est une hyperbole dont on déterminera le centre $\Omega$ et l'excentricité $e$. — **0,25 pt**
   b) Construire la courbe $\mathcal{H}$ avec ses asymptotes. — **0,5 pt**
   c) Montrer que l'image $\mathcal{H}'$ de $\mathcal{H}$ par $S$ a pour équation cartésienne dans le repère $(O\,;\,\vec{e_1},\,\vec{e_2})$ : $3x^{2} + 3y^{2} - 10xy + \sqrt{2}x + \sqrt{2}y = 0$. — **0,5 pt**
2. On pose : $\vec{u} = \dfrac{1}{\sqrt{2}}(\vec{e_1} + \vec{e_2})$ et $\vec{v} = \dfrac{1}{\sqrt{2}}(-\vec{e_1} + \vec{e_2})$.
   a) Justifier que le repère $(O\,;\,\vec{u},\,\vec{v})$ est orthonormé direct. — **0,25 pt**
   b) Déterminer une équation cartésienne de la courbe $\mathcal{H}'$ dans le repère $(O\,;\,\vec{u},\,\vec{v})$. — **0,5 pt**
   c) Montrer que $\mathcal{H}'$ est une hyperbole dont on précisera le centre et les foyers. — **0,5 pt**

### Problème : (10 points)

Pour tout entier naturel $n$ non nul, on définit la fonction $f_n$ sur $\mathbb{R}$ par :

$$
f_n(x) = \frac{1}{n!}\,(2 + x)^{n}\,e^{-x}.
$$

On note $(C_n)$ la courbe représentative de $f_n$ dans le plan muni d'un repère orthonormé $(O\,;\,\vec{i},\,\vec{j})$.

#### Partie I : (02,75 points)

1. a) Étudier les variations de $f_1$ et dresser son tableau de variations. — **1 pt**
   b) Tracer $(C_1)$. On précisera sa tangente $T_1$ au point d'abscisse −2. — **0,75 pt**
2. Soit $\beta$ un réel tel que $\beta > -2$.
   a) Déterminer, en unité d'aire, l'aire $A(\beta)$ du domaine délimité par $(C_1)$, l'axe des abscisses et les droites d'équations $x = -2$ et $x = \beta$. — **0,5 pt**
   b) Déterminer la limite de $A(\beta)$ quand $\beta$ tend vers $+\infty$, puis interpréter géométriquement le résultat. — **0,5 pt**

#### Partie II : (03,75 points)

On suppose dans cette partie que $n$ est supérieur ou égal à 2.

1. Étudier les limites de $f_n$ en $-\infty$ et en $+\infty$. — **0,5 pt**
2. a) Montrer que $f_n$ est dérivable sur $\mathbb{R}$, puis calculer $f_n'(x)$ pour tout réel $x$, où $f_n'$ est la dérivée de $f_n$. — **0,5 pt**
   b) Dresser le tableau de variations de $f_n$ suivant la parité de $n$. — **1 pt**
   c) Justifier que $f_n$ admet un maximum $y_n$ sur $[-2\,;\,+\infty[$ et que : $y_n = \dfrac{e^{2}}{n!}\left(\dfrac{n}{e}\right)^{n}$. — **0,25 pt**
3. a) Pour tout $x$ appartenant à $]-2\,;\,+\infty[$, calculer $\dfrac{f_{n+1}(x)}{f_n(x)}$, puis en déduire que $y_{n+1} = f_n(n - 1)$. — **0,75 pt**
   b) Étudier alors le sens de variations de la suite $(y_n)$. — **0,5 pt**
   c) Montrer que $(y_n)$ est convergente. — **0,25 pt**

   On admettra pour la suite que $(y_n)$ converge vers 0.

#### Partie III : (03,5 points)

Pour tout entier naturel $n$ non nul et tout réel $x$ appartenant à $[-2\,;\,+\infty[$, on définit l'intégrale $I_n(x)$ par :

$$
I_n(x) = \int_{-2}^{x} f_n(t)\,dt.
$$

1. a) Démontrer que pour tout entier naturel $k$ non nul, on a : $I_{k+1}(x) = I_k(x) - \dfrac{(2 + x)^{k+1}}{(k + 1)!}\,e^{-x}$. — **1 pt**
   b) En déduire que pour tout entier naturel $n$ non nul, on a :

   $$
   I_n(x) = e^{2} - \frac{1}{e^{x}} - \frac{2 + x}{1!\,e^{x}} - \frac{(2 + x)^{2}}{2!\,e^{x}} - \cdots - \frac{(2 + x)^{n}}{n!\,e^{x}}.
   $$

   — **0,5 pt**

2. Soit $\alpha \in [-2\,;\,+\infty[$.
   a) Montrer que pour tout entier $n$ supérieur ou égal à 2, on a : $0 \leqslant I_n(\alpha) \leqslant (\alpha + 2)\,y_n$. — **0,5 pt**
   b) En déduire la limite de la suite $(I_n)$. — **0,25 pt**
3. Pour tout réel $x \in [-2\,;\,+\infty[$ et tout entier naturel non nul $n$, on pose :

   $$
   J_n(x) = 1 + \frac{2 + x}{1!} + \frac{(2 + x)^{2}}{2!} + \cdots + \frac{(2 + x)^{n}}{n!}.
   $$

   a) Montrer que : $J_n(x) = e^{2 + x} - e^{x}I_n(x)$. — **0,5 pt**
   b) Déterminer la limite de $J_n(\alpha)$ quand $n$ tend vers $+\infty$. — **0,5 pt**
   c) Soit $(U_n)$ la suite définie pour $n \geqslant 1$ par : $U_n = 1 + \dfrac{1}{1!} + \dfrac{1}{2!} + \cdots + \dfrac{1}{n!}$. Déterminer la limite de $(U_n)$. — **0,25 pt**

---

## Corrigé du BAC 2026

*Corrigé officiel de l'Office du Bac (session 2026, « Esquisse de corrigé ») ; la mise en page et le passage en formules LaTeX ont été adaptés, sans changer aucun chiffre.*

> **Note d'édition** : sur le problème, l'énoncé annonce les parties I (2,75 pt), II (3,75 pt) et III (3,5 pt), qui totalisent bien 10 points ; l'esquisse officielle les nomme A, B, C et attribue 2,5 + 4,5 + 3,25. Nous conservons les valeurs de l'énoncé, seules cohérentes avec le total.

### Exercice 1 : (05 points)

#### Partie I

**1. a) Divisibilité de $2^{lk} - 1$.** — **0,25 pt**

$$
2^{lk} - 1 = (2^{l})^{k} - 1 = (2^{l} - 1)\sum_{j=0}^{k-1} 2^{lj}
$$

Or $\sum\limits_{j=0}^{k-1} 2^{lj}$ est un entier, donc $(2^{l} - 1)$ divise $2^{lk} - 1$. — **0,25 pt**

On montre de même que $(2^{k} - 1)$ divise $2^{lk} - 1$. — **0,25 pt**

**b) Si $2^{p} - 1$ est premier alors $p$ est premier.** — **0,5 pt**

Supposons que $p$ n'est pas premier. Il existe alors deux entiers non nuls $l$ et $k$ tels que $p = lk$ avec $1 < l < p$ et $1 < l \leqslant k$.

D'après la question précédente, $2^{lk} - 1$ est divisible par $2^{l} - 1$ et $2^{k} - 1$. Il reste à vérifier que $2^{l} - 1$ et $2^{k} - 1$ ne sont pas des diviseurs triviaux de $2^{p} - 1$.

En effet, étant donné que $1 < l < p$ :

$$
1 = 2^{1} - 1 < 2^{l} - 1 < 2^{p} - 1
$$

On en déduit que $2^{p} - 1$ admet un diviseur différent de 1 et différent de lui-même ; il n'est donc pas premier.

Par conséquent, si $2^{p} - 1$ est un nombre premier, alors $p$ est un nombre premier. — **0,5 pt**

**c) Le nombre $\Gamma = 2^{11} - 1$.** — **0,25 pt + 0,25 pt**

$$
\Gamma = 2^{11} - 1 = 2047 = 23 \times 89
$$

Donc, $\Gamma$ n'est pas premier.

La réciproque n'est pas vraie car $p = 11$ est premier, mais $\Gamma = 2^{11} - 1$ n'est pas premier. — **0,25 pt**

**2. $\delta = 521$ et primalité.** — **0,5 pt + 0,25 pt**

- $189E1_{16} = 1 \times 16^{4} + 8 \times 16^{3} + 9 \times 16^{2} + 14 \times 16 + 1 = 100\,833$
- $187D8_{16} = 1 \times 16^{4} + 8 \times 16^{3} + 7 \times 16^{2} + 13 \times 16 + 8 = 100\,312$

Donc :

$$
\delta = 100\,833 - 100\,312 = \boxed{521}
$$

On a $\sqrt{521} \simeq 22,82$. Il suffit de tester les diviseurs premiers jusqu'à 22 :

$$
521 \equiv 1\,[2]\,;\; 521 \equiv 2\,[3]\,;\; 521 \equiv 1\,[5]\,;\; 521 \equiv 3\,[7]\,;\; 521 \equiv 4\,[11]\,;\; 521 \equiv 1\,[13]\,;\; 521 \equiv 11\,[17]\,;\; 521 \equiv 8\,[19]
$$

Donc, 521 est premier. — **0,25 pt**

**3. $\beta = 5$.** — **0,5 pt**

Le nombre $2^{\delta} - 1$ est premier ; d'après le petit théorème de Fermat, on a pour $x = 5$ :

$$
5^{2^{\delta}-1} \equiv 5 \;[\,2^{\delta} - 1\,]
$$

Or $0 \leqslant 5 < 2^{\delta} - 1$, donc le reste de la division euclidienne de $5^{2^{\delta}-1}$ par $2^{\delta} - 1$ est bien 5, c'est-à-dire :

$$
\boxed{\beta = 5}
$$

**4. Équivalence des congruences.** — **0,5 pt**

$$
y \equiv 7x + 5\,[26] \;\\Longleftrightarrow\\; 15y \equiv 105x + 75\,[26]
$$

Or $105 \equiv 1\,[26]$ et $75 \equiv -3\,[26]$, donc :

$$
y \equiv 7x + 5\,[26] \;\\Longleftrightarrow\\; 15y \equiv x - 3\,[26] \;\\Longleftrightarrow\\; \boxed{x \equiv 15y + 3\,[26]}
$$

*(15 est bien l'inverse de 7 modulo 26, car $7 \times 15 = 105 = 4 \times 26 + 1$.)*

#### Partie II

**1. a) La lettre N.** — **0,25 pt**

Le rang de la lettre N est $x = 13$, donc $y \equiv 7 \times 13 + 5 = 96 \equiv 18\,[26]$.

On en déduit que la lettre codée correspondant à N est **S**.

**b) Le message N G O R.** — **0,25 pt × 3**

- G : $x = 6$, $y \equiv 47 \equiv 21\,[26]$ → **V**
- O : $x = 14$, $y \equiv 103 \equiv 25\,[26]$ → **Z**
- R : $x = 17$, $y \equiv 124 \equiv 20\,[26]$ → **U**

Le message codé correspondant au message **N G O R** est **S V Z U**.

**2. Décodage de L F I C.** — **0,75 pt**

On utilise $x \equiv 15y + 3\,[26]$ :

- L : $y = 11$, $x \equiv 168 \equiv 12\,[26]$ → **M**
- F : $y = 5$, $x \equiv 78 \equiv 0\,[26]$ → **A**
- I : $y = 8$, $x \equiv 123 \equiv 19\,[26]$ → **T**
- C : $y = 2$, $x \equiv 33 \equiv 7\,[26]$ → **H**

Le message décodé est **M A T H**.

### Exercice 2 : (05 points)

#### Partie I

*Cet exercice est traité avec les outils « Probabilités » du programme de Terminale S1 : les tirages simultanés dans $U_1$ sont des tirages sans remise.*

**Données de probabilité.** Parmi les 10 jetons de $U_1$ (de 11 à 20), les nombres premiers sont 11, 13, 17 et 19, soit 4 jetons premiers. La probabilité d'obtenir deux nombres premiers est donc :

$$
P_1 = \frac{C_4^2}{C_{10}^2} = \frac{6}{45} = \frac{2}{15}
$$

La probabilité du cas contraire (sinon) est :

$$
P_2 = 1 - \frac{2}{15} = \frac{13}{15}
$$

À noter : $\left|\dfrac{\alpha}{4}\right| = 1 \Longleftrightarrow \alpha = 4$ ou $\alpha = -4$, et $e^{i\frac{\pi\beta}{24}} = 1 \Longleftrightarrow \beta = 0$ (les valeurs de $\beta$ possibles sont $0$, $\pm 4$, $2$, $6$).

**1. Probabilité que $\Psi_{\alpha,\beta}$ soit une isométrie.** — **0,5 pt**

L'application $\Psi_{\alpha,\beta}$ est une isométrie $\Longleftrightarrow \left|\dfrac{\alpha}{4}\right| = 1$, c'est-à-dire $\alpha = 4$ ou $\alpha = -4$.

- Dans $U_2$ (avec remise) : $\alpha = 4$ (probabilité $\dfrac{2}{6}$), $\beta$ quelconque ;
- dans $U_3$ (sans remise) : $\alpha = -4$ (probabilité $\dfrac{3}{6}$), $\beta$ quelconque.

$$
P(\text{isométrie}) = \frac{2}{15} \times \frac{2}{6} + \frac{13}{15} \times \frac{3}{6} = \frac{4}{90} + \frac{39}{90} = \boxed{\frac{43}{90}}
$$

**2. Probabilité que $\Psi_{\alpha,\beta}$ soit une translation.** — **0,5 pt**

$\Psi_{\alpha,\beta}$ est une translation $\Longleftrightarrow \alpha = 4$ et $\beta = 0$ (alors $z' = z + i$). Ce cas ne peut venir que de $U_2$ :

$$
P(\text{translation}) = \frac{2}{15} \times \frac{2}{6} \times \frac{3}{6} = \boxed{\frac{1}{45}}
$$

**3. Probabilité que $\Psi_{\alpha,\beta}$ soit une homothétie.** — **0,5 pt**

$\Psi_{\alpha,\beta}$ est une homothétie $\Longleftrightarrow \beta = 0$ et $\alpha \neq 0$ et $\alpha \neq 4$ (le cas $\alpha = 0$ donne l'application constante $z' = i$, qui n'est pas une homothétie ; le cas $\alpha = 4, \beta = 0$ est une translation).

- Cas $U_2$ : $\alpha = 2$ (probabilité $\dfrac{1}{6}$) et $\beta = 0$ (probabilité $\dfrac{3}{6}$) ;
- cas $U_3$ : $\alpha \in \{-4\,;\,6\}$ (probabilité $\dfrac{4}{6}$) et $\beta = 0$ parmi les 5 boules restantes (probabilité $\dfrac{2}{5}$).

$$
P(\text{homothétie}) = \frac{2}{15} \times \frac{1}{6} \times \frac{3}{6} + \frac{13}{15} \times \frac{4}{6} \times \frac{2}{5} = \frac{1}{90} + \frac{104}{450} = \frac{5}{450} + \frac{104}{450} = \boxed{\frac{109}{450}}
$$

**4. Probabilité que $\Psi_{\alpha,\beta}$ soit une rotation.** — **0,5 pt**

$\Psi_{\alpha,\beta}$ est une rotation $\Longleftrightarrow (\alpha = 4$ et $\beta \neq 0)$ ou $\alpha = -4$ (module 1 et application non translatante).

- Cas $U_2$ : $\alpha = 4$ ($\dfrac{2}{6}$) et $\beta \neq 0$ ($\dfrac{3}{6}$) ;
- cas $U_3$ : $\alpha = -4$ ($\dfrac{3}{6}$), $\beta$ quelconque ($\dfrac{5}{5}$).

$$
P(\text{rotation}) = \frac{2}{15} \times \frac{2}{6} \times \frac{3}{6} + \frac{13}{15} \times \frac{3}{6} \times \frac{5}{5} = \frac{2}{90} + \frac{39}{90} = \boxed{\frac{41}{90}}
$$

**5. Nombre $n$ d'épreuves.** — **0,5 pt**

Notons $p_n$ la probabilité d'obtenir au moins une fois une isométrie :

$$
p_n = 1 - \left(\frac{47}{90}\right)^{n}
$$

« Être sûr à au moins 99 % » signifie que la probabilité est supérieure ou égale à 0,99 :

$$
p_n \geqslant 0{,}99 \;\\Longleftrightarrow\\; \left(\frac{47}{90}\right)^{n} \leqslant 0{,}01 \;\\Longleftrightarrow\\; n \geqslant \frac{\ln 0{,}01}{\ln \frac{47}{90}} \simeq 7{,}09
$$

La plus petite valeur de $n$ est donc :

$$
\boxed{n_0 = 8}
$$

#### Partie II

**Calcul de $S$.** On a $\Psi_{2,6}(z) = \dfrac{2}{4}e^{i\frac{6\pi}{24}}z + i = \dfrac{1}{2}e^{i\frac{\pi}{4}}z + i$, et $t$ est la translation de vecteur $-\vec{e_2}$, c'est-à-dire $t(z) = z - i$. Donc :

$$
S(z) = \frac{1}{2}e^{i\frac{\pi}{4}}z = \frac{\sqrt{2}}{4}(1 + i)\,z
$$

L'expression analytique de $S$ est :

$$
\begin{cases} x' = \dfrac{\sqrt{2}}{4}(x - y) \\[6pt] y' = \dfrac{\sqrt{2}}{4}(x + y) \end{cases}
$$

ce qui équivaut à :

$$
\begin{cases} x = \sqrt{2}(x' + y') \\[4pt] y = \sqrt{2}(-x' + y') \end{cases}
$$

**1. a) L'hyperbole $\mathcal{H}$.** — **0,25 pt + 0,25 pt**

$$
x^{2} - 2x - 4y^{2} = 0 \;\\Longleftrightarrow\\; (x - 1)^{2} - 4y^{2} = 1 \;\\Longleftrightarrow\\; \frac{(x - 1)^{2}}{1^{2}} - \frac{y^{2}}{\left(\frac{1}{2}\right)^{2}} = 1
$$

La courbe $\mathcal{H}$ est l'hyperbole de centre $\boxed{\Omega(1\,;\,0)}$ et d'excentricité :

$$
e = \frac{\sqrt{1^{2} + \left(\frac{1}{2}\right)^{2}}}{1} = \boxed{\frac{\sqrt{5}}{2}}
$$

**b) Construction de $\mathcal{H}$.** — **0,5 pt**

Les asymptotes sont les droites d'équation $y = \dfrac{1}{2}x - \dfrac{1}{2}$ et $y = -\dfrac{1}{2}x + \dfrac{1}{2}$.

Sommets : $(0\,;\,0)$ et $(2\,;\,0)$ ; centre $(1\,;\,0)$ ; on trace les deux asymptotes passant par le centre, puis les deux branches ouvertes le long de l'axe des abscisses.

**c) Équation de $\mathcal{H}'$.** — **0,5 pt**

$M(x\,;\,y) \in \mathcal{H} \Longleftrightarrow x^{2} - 2x - 4y^{2} = 0$.

En remplaçant $x = \sqrt{2}(x' + y')$ et $y = \sqrt{2}(-x' + y')$ :

$$
\left(\sqrt{2}(x' + y')\right)^{2} - 2\left(\sqrt{2}(x' + y')\right) - 4\left(\sqrt{2}(-x' + y')\right)^{2} = 0
$$

$$
\Longleftrightarrow\; 2(x' + y')^{2} - 2\sqrt{2}(x' + y') - 8(y' - x')^{2} = 0
$$

$$
\Longleftrightarrow\; 2x'^{2} + 4x'y' + 2y'^{2} - 2\sqrt{2}x' - 2\sqrt{2}y' - 8x'^{2} + 16x'y' - 8y'^{2} = 0
$$

$$
\Longleftrightarrow\; -6x'^{2} + 20x'y' - 6y'^{2} - 2\sqrt{2}x' - 2\sqrt{2}y' = 0
$$

En divisant par $-2$ :

$$
\boxed{3x^{2} + 3y^{2} - 10xy + \sqrt{2}x + \sqrt{2}y = 0}
$$

*(les accents $'$ ont été supprimés, la courbe étant notée $\mathcal{H}'$ dans le repère $(O\,;\,\vec{e_1},\,\vec{e_2})$)* — **0,25 pt**

**2. a) Le repère $(O\,;\,\vec{u},\,\vec{v})$.** — **0,25 pt**

On a :

$$
\vec{u} \cdot \vec{v} = \frac{1}{2}(\vec{e_1} + \vec{e_2}) \cdot (-\vec{e_1} + \vec{e_2}) = \frac{1}{2}(-1 + 1) = 0
$$

$$
\|\vec{u}\| = \|\vec{v}\| = \frac{1}{\sqrt{2}}\sqrt{1 + 1} = 1, \qquad (\vec{u}\,;\,\vec{v}) = \frac{\pi}{2}\,[2\pi]
$$

$\vec{u} \perp \vec{v}$, les deux vecteurs sont unitaires et l'angle est direct : le repère $(O\,;\,\vec{u},\,\vec{v})$ est **orthormé direct**.

**b) Équation de $\mathcal{H}'$ dans $(O\,;\,\vec{u},\,\vec{v})$.** — **0,25 pt + 0,25 pt**

Soient $(x\,;\,y)$ les coordonnées de $M$ dans $(O\,;\,\vec{e_1},\,\vec{e_2})$ et $(X\,;\,Y)$ celles de $M$ dans $(O\,;\,\vec{u},\,\vec{v})$. Comme $M = X\vec{u} + Y\vec{v}$ :

$$
\begin{cases} x = \dfrac{1}{\sqrt{2}}(X - Y) \\[6pt] y = \dfrac{1}{\sqrt{2}}(X + Y) \end{cases}
$$

$M \in \mathcal{H}' \Longleftrightarrow 3x^{2} + 3y^{2} - 10xy + \sqrt{2}x + \sqrt{2}y = 0$. Or :

$$
3x^{2} + 3y^{2} = \frac{3}{2}\left[(X - Y)^{2} + (X + Y)^{2}\right] = 3X^{2} + 3Y^{2}
$$

$$
-10xy = -10 \times \frac{(X - Y)(X + Y)}{2} = -5X^{2} + 5Y^{2}
$$

$$
\sqrt{2}x + \sqrt{2}y = (X - Y) + (X + Y) = 2X
$$

Donc : $-2X^{2} + 8Y^{2} + 2X = 0$, c'est-à-dire :

$$
\boxed{X^{2} - 4Y^{2} - X = 0}
$$

**c) Centre et foyers de $\mathcal{H}'$.** — **0,5 pt**

Dans le repère $(O\,;\,\vec{u},\,\vec{v})$ :

$$
X^{2} - X - 4Y^{2} = 0 \;\\Longleftrightarrow\\; \left(X - \frac{1}{2}\right)^{2} - 4Y^{2} = \frac{1}{4} \;\\Longleftrightarrow\\; \frac{\left(X - \frac{1}{2}\right)^{2}}{\left(\frac{1}{2}\right)^{2}} - \frac{Y^{2}}{\left(\frac{1}{4}\right)^{2}} = 1
$$

C'est bien une hyperbole. Dans le repère $(O\,;\,\vec{u},\,\vec{v})$ :

- le centre est $\Omega'\left(\dfrac{1}{2}\,;\,0\right)$ ;
- les foyers sont $F\left(\dfrac{1}{2} + \dfrac{\sqrt{5}}{4}\,;\,0\right)$ et $F'\left(\dfrac{1}{2} - \dfrac{\sqrt{5}}{4}\,;\,0\right)$ (car $c = \sqrt{a^{2} + b^{2}} = \sqrt{\dfrac{1}{4} + \dfrac{1}{16}} = \dfrac{\sqrt{5}}{4}$).

En utilisant les formules de changement de repère $x = \dfrac{1}{\sqrt{2}}(X - Y)$ et $y = \dfrac{1}{\sqrt{2}}(X + Y)$, dans le repère $(O\,;\,\vec{e_1},\,\vec{e_2})$ :

- le centre est $\boxed{\Omega'\left(\dfrac{\sqrt{2}}{4}\,;\,\dfrac{\sqrt{2}}{4}\right)}$ ;
- les foyers sont $F\left(\dfrac{2\sqrt{2} + \sqrt{10}}{8}\,;\,\dfrac{2\sqrt{2} + \sqrt{10}}{8}\right)$ et $F'\left(\dfrac{2\sqrt{2} - \sqrt{10}}{8}\,;\,\dfrac{2\sqrt{2} - \sqrt{10}}{8}\right)$.

### Problème : (10 points)

*Commentaire du corrigé officiel : dans les trois parties qui suivent, le correcteur doit tenir compte de la démarche, du raisonnement et de la justesse des résultats dans l'appréciation des copies.*

#### Partie I : (02,75 points)

**1. a) Variations de $f_1$.** — **1 pt**

La fonction $f_1$ est définie sur $\mathbb{R}$ par $f_1(x) = (2 + x)e^{-x}$. Elle est dérivable sur $\mathbb{R}$ et pour tout $x$ réel :

$$
f_1'(x) = e^{-x} - (2 + x)e^{-x}
$$

$$
\boxed{f_1'(x) = (-x - 1)\,e^{-x}}
$$

— **0,25 pt**

Or $e^{-x} > 0$, donc $f_1'(x)$ est du signe de $-x - 1$ sur $\mathbb{R}$ : $f_1'(x) = 0 \Longleftrightarrow x = -1$.

- si $x < -1$ alors $f_1'(x) > 0$ donc $f_1$ est strictement croissante sur $]-\infty\,;\,-1]$ ;
- si $x > -1$ alors $f_1'(x) < 0$ donc $f_1$ est strictement décroissante sur $[-1\,;\,+\infty[$.

— **0,25 pt**

$$
\lim_{x \to -\infty} f_1(x) = \lim_{x \to -\infty} (2 + x)e^{-x} = -\infty
$$

car $\lim\limits_{x \to -\infty}(2 + x) = -\infty$ et $\lim\limits_{x \to -\infty}e^{-x} = +\infty$.

$$
\lim_{x \to -\infty} f_1(x) = -\infty
$$

— **0,25 pt**

$$
\lim_{x \to +\infty} f_1(x) = \lim_{x \to +\infty} 2e^{-x} + \lim_{x \to +\infty} xe^{-x} = 0
$$

car $\lim\limits_{x \to +\infty}2e^{-x} = 0$ et $\lim\limits_{x \to +\infty}xe^{-x} = \lim\limits_{X \to -\infty}(-X)e^{X} = 0$ avec $X = -x$.

$$
\lim_{x \to +\infty} f_1(x) = 0
$$

— **0,25 pt**

D'où le tableau de variations de $f_1$ :

| $x$ | $-\infty$ | | $-1$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- |
| $f_1'(x)$ | | $+$ | $0$ | $-$ | |
| $f_1$ | $-\infty$ | $\nearrow$ | $e$ | $\searrow$ | $0$ |

— **0,25 pt**

*(valeurs repères : $f_1(-2) = 0$, $f_1(-1) = e \simeq 2,72$, $f_1(0) = 2$)*

**b) Tracé de $(C_1)$ et tangente $T_1$.** — **0,75 pt**

- Équation de la tangente $T_1$ au point d'abscisse $-2$ : $y = f_1'(-2)(x + 2) + f_1(-2)$, avec $f_1(-2) = 0$ et $f_1'(-2) = (2 - 1)e^{2} = e^{2}$ :

$$
\boxed{T_1 : y = e^{2}(x + 2)}
$$

- La droite d'équation $y = 0$ est asymptote à $(C_1)$ en $+\infty$.

$$
\lim_{x \to -\infty} \frac{f_1(x)}{x} = \lim_{x \to -\infty} \left(\frac{2}{x} + 1\right)e^{-x} = +\infty
$$

donc $(C_1)$ admet en $-\infty$ une branche parabolique de direction $(Oy)$.

La courbe traverse l'origine, monte jusqu'au sommet $(-1\,;\,e)$, redescend en coupant l'axe des abscisses en $-2$ puis s'approche de l'axe des abscisses en $+\infty$ (asymptote $y = 0$). *(voir figure du corrigé officiel)* — **0,5 pt**

**2. a) Aire $A(\beta)$.** — **0,5 pt**

$$
A(\beta) = \int_{-2}^{\beta} f_1(x)\,dx = \int_{-2}^{\beta} (2 + x)e^{-x}\,dx
$$

En posant $u(x) = 2 + x$ donc $u'(x) = 1$, et $v'(x) = e^{-x}$ donc $v(x) = -e^{-x}$ :

$$
\int_{-2}^{\beta} (2 + x)e^{-x}\,dx = \left[-(2 + x)e^{-x}\right]_{-2}^{\beta} - \int_{-2}^{\beta} -e^{-x}\,dx = \left[-(2 + x)e^{-x}\right]_{-2}^{\beta} - \left[e^{-x}\right]_{-2}^{\beta}
$$

$$
= -(2 + \beta)e^{-\beta} - e^{-\beta} + e^{2}
$$

$$
\boxed{A(\beta) = -(2 + \beta)e^{-\beta} - e^{-\beta} + e^{2}}
$$

**b) Limite de $A(\beta)$.** — **0,25 pt + 0,25 pt**

$$
\lim_{\beta \to +\infty} A(\beta) = \lim_{\beta \to +\infty}\left(-(2 + \beta)e^{-\beta} + e^{2}\right) - \lim_{\beta \to +\infty}2e^{-\beta} - \lim_{\beta \to +\infty}\beta e^{-\beta}
$$

Or $\lim\limits_{\beta \to +\infty}2e^{-\beta} = 0$ et $\lim\limits_{\beta \to +\infty}\beta e^{-\beta} = 0$, donc :

$$
\boxed{\lim_{\beta \to +\infty} A(\beta) = e^{2}}
$$

Cette limite représente l'aire du domaine non borné délimité par $(C_1)$, l'axe des abscisses et la droite d'équation $x = -2$.

#### Partie II : (03,75 points)

**1. Limites de $f_n$.** — **0,5 pt**

*En $-\infty$.*

- Cas où $n$ est impair :

$$
\lim_{x \to -\infty} (2 + x)^{n} = -\infty \quad \text{et} \quad \lim_{x \to -\infty} e^{-x} = +\infty \;\\Longrightarrow\\; \lim_{x \to -\infty} f_n(x) = -\infty
$$

- Cas où $n$ est pair :

$$
\lim_{x \to -\infty} (2 + x)^{n} = +\infty \quad \text{et} \quad \lim_{x \to -\infty} e^{-x} = +\infty \;\\Longrightarrow\\; \lim_{x \to -\infty} f_n(x) = +\infty
$$

— **0,25 pt**

*En $+\infty$* (indépendant de la parité de $n$) :

$$
f_n(x) = \frac{1}{n!}\left(\frac{2}{x} + 1\right)^{n} x^{n} e^{-x}
$$

Or $\lim\limits_{x \to +\infty}\left(\dfrac{2}{x} + 1\right)^{n} = 1$ et $\lim\limits_{x \to +\infty}x^{n}e^{-x} = \lim\limits_{X \to -\infty}(-1)^{n}X^{n}e^{X} = 0$ avec $X = -x$, donc :

$$
\boxed{\lim_{x \to +\infty} f_n(x) = 0}
$$

— **0,25 pt**

**2. a) Dérivée de $f_n$.** — **0,25 pt + 0,25 pt**

$x \mapsto (2 + x)^{n}$ est dérivable sur $\mathbb{R}$, de même $x \mapsto e^{-x}$ ; donc $f_n$, produit de fonctions dérivables sur $\mathbb{R}$, est dérivable sur $\mathbb{R}$.

Pour tout $x$ réel :

$$
f_n'(x) = \frac{1}{n!}\left[n(2 + x)^{n-1}e^{-x} - (2 + x)^{n}e^{-x}\right]
$$

$$
\boxed{f_n'(x) = \frac{1}{n!}\,e^{-x}(2 + x)^{n-1}(-x + n - 2)}
$$

**b) Tableau de variations suivant la parité de $n$.** — **1 pt**

Étudions le signe de $f_n'(x)$ : le facteur $\dfrac{1}{n!}e^{-x}$ est toujours strictement positif.

*Cas où $n$ est impair* : $n - 1$ est pair, donc $(2 + x)^{n-1} \geqslant 0$ (nul pour $x = -2$). Ainsi $f_n'(x)$ est du signe de $-x + n - 2$ :

| $x$ | $-\infty$ | | $-2$ | | $n - 2$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $\frac{1}{n!}e^{-x}(2 + x)^{n-1}$ | | $+$ | $0$ | $+$ | $+$ | $+$ | |
| $-x + n - 2$ | | $+$ | $+$ | $+$ | $+$ | $0$ | $-$ |
| $f_n'(x)$ | | $+$ | $0$ | $+$ | $+$ | $0$ | $-$ |

D'où le tableau de variations :

| $x$ | $-\infty$ | | $-2$ | | $n - 2$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $f_n'(x)$ | | $+$ | $0$ | $+$ | $0$ | $-$ | |
| $f_n$ | $-\infty$ | $\nearrow$ | $0$ | $\nearrow$ | $f_n(n - 2)$ | $\searrow$ | $0$ |

— **0,5 pt** *(0,25 pt pour le signe, 0,25 pt pour le tableau)*

*Cas où $n$ est pair* : $n - 1$ est impair, donc $(2 + x)^{n-1}$ est du signe de $x + 2$ :

| $x$ | $-\infty$ | | $-2$ | | $n - 2$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $\frac{1}{n!}e^{-x}(2 + x)^{n-1}$ | | $-$ | $0$ | $+$ | $+$ | $+$ | |
| $-x + n - 2$ | | $+$ | $+$ | $+$ | $+$ | $0$ | $-$ |
| $f_n'(x)$ | | $-$ | $0$ | $+$ | $+$ | $0$ | $-$ |

D'où le tableau de variations :

| $x$ | $-\infty$ | | $-2$ | | $n - 2$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $f_n'(x)$ | | $-$ | $0$ | $+$ | $0$ | $-$ | |
| $f_n$ | $+\infty$ | $\searrow$ | $0$ | $\nearrow$ | $f_n(n - 2)$ | $\searrow$ | $0$ |

— **0,5 pt** *(0,25 pt pour le signe, 0,25 pt pour le tableau)*

**c) Maximum $y_n$.** — **0,25 pt**

Sur $[-2\,;\,+\infty[$ la dérivée de $f_n$ s'annule et change de signe (de $+$ à $-$) en $n - 2$ : d'après le tableau de variations, pour tout $n$, $f_n$ admet un maximum en $n - 2$.

$$
y_n = f_n(n - 2) = \frac{1}{n!}(2 + n - 2)^{n}e^{-(n - 2)} = \frac{1}{n!}n^{n}e^{-n}e^{2}
$$

$$
\boxed{y_n = \frac{e^{2}}{n!}\left(\frac{n}{e}\right)^{n}}
$$

**3. a) Rapport $\dfrac{f_{n+1}(x)}{f_n(x)}$.** — **0,25 pt + 0,5 pt**

Pour tout $x \in ]-2\,;\,+\infty[$ :

$$
\frac{f_{n+1}(x)}{f_n(x)} = \frac{\dfrac{1}{(n + 1)!}(2 + x)^{n+1}e^{-x}}{\dfrac{1}{n!}(2 + x)^{n}e^{-x}} = \frac{2 + x}{n + 1}
$$

En prenant $x = n - 1$ :

$$
\frac{f_{n+1}(n - 1)}{f_n(n - 1)} = \frac{2 + n - 1}{n + 1} = 1 \;\\Longrightarrow\\; f_{n+1}(n - 1) = f_n(n - 1)
$$

Or $y_{n+1} = f_{n+1}((n + 1) - 2) = f_{n+1}(n - 1)$, donc :

$$
\boxed{y_{n+1} = f_n(n - 1)}
$$

**b) Sens de variations de $(y_n)$.** — **0,5 pt**

Puisque $f_n$ est strictement décroissante sur $[n - 2\,;\,+\infty[$ et que $n - 1 > n - 2$, on a :

$$
y_{n+1} = f_n(n - 1) < f_n(n - 2) = y_n
$$

Ainsi $y_{n+1} < y_n$ : la suite $(y_n)$ est **strictement décroissante**.

**c) Convergence de $(y_n)$.** — **0,25 pt**

La suite $(y_n)$ est décroissante et minorée par 0 car $y_n > 0$ pour tout $n \geqslant 2$. Elle est donc convergente.

*On admet que $(y_n)$ converge vers 0.*

#### Partie III : (03,5 points)

**1. a) Relation entre $I_{k+1}$ et $I_k$.** — **1 pt**

$$
I_{k+1}(x) = \int_{-2}^{x} f_{k+1}(t)\,dt = \frac{1}{(k + 1)!}\int_{-2}^{x} (2 + t)^{k+1}e^{-t}\,dt
$$

On pose $u(t) = (2 + t)^{k+1}$ donc $u'(t) = (k + 1)(2 + t)^{k}$, et $v'(t) = e^{-t}$ donc $v(t) = -e^{-t}$. D'après la formule d'intégration par parties :

$$
I_{k+1}(x) = \frac{1}{(k + 1)!}\left\{\left[-e^{-t}(2 + t)^{k+1}\right]_{-2}^{x} - \int_{-2}^{x} -(k + 1)(2 + t)^{k}e^{-t}\,dt\right\}
$$

$$
= -\frac{1}{(k + 1)!}e^{-x}(2 + x)^{k+1} + \int_{-2}^{x} \frac{k + 1}{(k + 1)!}(2 + t)^{k}e^{-t}\,dt
$$

$$
= -\frac{(2 + x)^{k+1}}{(k + 1)!}e^{-x} + \int_{-2}^{x} \frac{1}{k!}(2 + t)^{k}e^{-t}\,dt
$$

$$
= \int_{-2}^{x} f_k(t)\,dt - \frac{(2 + x)^{k+1}}{(k + 1)!}e^{-x}
$$

$$
\boxed{I_{k+1}(x) = I_k(x) - \frac{(2 + x)^{k+1}}{(k + 1)!}\,e^{-x}}
$$

**b) Formule générale de $I_n(x)$.** — **0,5 pt**

On peut faire une démonstration par récurrence. Posons $(P_n)$ : $I_n(x) = e^{2} - \dfrac{1}{e^{x}} - \dfrac{2 + x}{1!\,e^{x}} - \dfrac{(2 + x)^{2}}{2!\,e^{x}} - \cdots - \dfrac{(2 + x)^{n}}{n!\,e^{x}}$.

- $(P_1)$ est vraie : en effet $I_1(x) = -(2 + x)e^{-x} - e^{-x} + e^{2} = e^{2} - \dfrac{1}{e^{x}} - \dfrac{2 + x}{1!\,e^{x}}$.
- Supposons $(P_k)$ vraie et montrons que $(P_{k+1})$ est aussi vraie :

$$
I_k(x) = e^{2} - \frac{1}{e^{x}} - \frac{2 + x}{1!\,e^{x}} - \cdots - \frac{(2 + x)^{k}}{k!\,e^{x}}
$$

$$
\Longrightarrow\; I_{k+1}(x) = e^{2} - \frac{1}{e^{x}} - \frac{2 + x}{1!\,e^{x}} - \cdots - \frac{(2 + x)^{k}}{k!\,e^{x}} - \frac{(2 + x)^{k+1}}{(k + 1)!\,e^{x}}
$$

donc $(P_{k+1})$ est vraie.

Conclusion : pour tout $n \geqslant 1$ :

$$
I_n(x) = e^{2} - \frac{1}{e^{x}} - \frac{2 + x}{1!\,e^{x}} - \frac{(2 + x)^{2}}{2!\,e^{x}} - \cdots - \frac{(2 + x)^{n}}{n!\,e^{x}}
$$

**2. a) Encadrement de $I_n(\alpha)$.** — **0,5 pt**

On a $I_n(\alpha) = \displaystyle\int_{-2}^{\alpha} f_n(t)\,dt$. Puisque $y_n$ est le maximum de $f_n$ sur $[-2\,;\,+\infty[$, on a pour tout $t \in [-2\,;\,+\infty[$ : $f_n(t) \leqslant y_n$. Ainsi :

$$
I_n(\alpha) \leqslant \int_{-2}^{\alpha} y_n\,dt = (\alpha + 2)\,y_n
$$

De plus $f_n(t) \geqslant 0$ pour tout $t \in [-2\,;\,+\infty[$. Donc :

$$
\boxed{0 \leqslant I_n(\alpha) \leqslant (\alpha + 2)\,y_n}
$$

**b) Limite de $(I_n)$.** — **0,25 pt**

Puisque $0 \leqslant I_n(\alpha) \leqslant (\alpha + 2)y_n$ et $\lim\limits_{n \to +\infty}y_n = 0$, d'après le **théorème des gendarmes** :

$$
\boxed{\lim_{n \to +\infty} I_n(\alpha) = 0}
$$

**3. a) Relation sur $J_n(x)$.** — **0,5 pt**

On a :

$$
I_n(x) = e^{2} - \frac{1}{e^{x}} - \frac{2 + x}{1!\,e^{x}} - \frac{(2 + x)^{2}}{2!\,e^{x}} - \cdots - \frac{(2 + x)^{n}}{n!\,e^{x}}
$$

$$
= e^{2} - \frac{1}{e^{x}}\left(1 + \frac{2 + x}{1!} + \frac{(2 + x)^{2}}{2!} + \cdots + \frac{(2 + x)^{n}}{n!}\right) = e^{2} - \frac{1}{e^{x}}J_n(x)
$$

D'où, en multipliant par $e^{x}$ :

$$
e^{x}I_n(x) = e^{2 + x} - J_n(x)
$$

$$
\boxed{J_n(x) = e^{2 + x} - e^{x}I_n(x)}
$$

**b) Limite de $J_n(\alpha)$.** — **0,5 pt**

Pour $\alpha \geqslant -2$ : $J_n(\alpha) = e^{2 + \alpha} - e^{\alpha}I_n(\alpha)$.

Puisque $\lim\limits_{n \to +\infty}I_n(\alpha) = 0$, on a pour $\alpha \geqslant -2$ :

$$
\boxed{\lim_{n \to +\infty} J_n(\alpha) = e^{2 + \alpha}}
$$

**c) Limite de $(U_n)$.** — **0,25 pt**

On a $U_n = J_n(-1)$, car $2 + (-1) = 1$ :

$$
U_n = 1 + \frac{1}{1!} + \frac{1}{2!} + \cdots + \frac{1}{n!} = J_n(-1)
$$

D'après la question précédente, $\lim\limits_{n \to +\infty}J_n(-1) = e^{2 - 1} = e$. Donc :

$$
\boxed{\lim_{n \to +\infty} U_n = e} \qquad \text{c'est-à-dire} \qquad \lim_{n \to +\infty}\left(1 + \frac{1}{1!} + \frac{1}{2!} + \cdots + \frac{1}{n!}\right) = e
$$

---

*Source : sujet officiel et corrigé officiel (« Esquisse de corrigé ») de la session 2026, 1er groupe, séries S1, S1A, S3 (Office du Bac, Sénégal) ; transcrits pour Jàng d'après les PDF publiés par officedubac.sn.*
