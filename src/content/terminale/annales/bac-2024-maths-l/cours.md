# BAC 2024 — Mathématiques (série L)

> Épreuve de **3 heures**, coefficient **2**, séries L1a, L1b, L'1, L2 et LA.
> Sujet officiel du baccalauréat sénégalais, session 2024, 1er groupe — **SANS corrigé officiel**.
>
> **Mode d'emploi** : traite d'abord le sujet dans le temps imparti, sans regarder le corrigé, puis compare ta copie. Les énoncés sont reproduits tels qu'ils ont été donnés.

---

## Sujet du BAC 2024

**BAC 2024 · Séries L1a, L1b, L'1, L2, LA · 1er groupe · Durée : 3 heures · Coefficient 2**

*Les calculatrices électroniques non imprimantes avec entrée par clavier sont autorisées. Les calculatrices permettant d'afficher des formulaires ou des tracés de courbe sont interdites. Leur utilisation sera considérée comme une fraude (Cf. Circulaire n° 5990/OB / Dir. du 12.08.1988).*

### Exercice 1 (04 points)

Pour chaque item, choisir la bonne réponse dans la colonne de droite, sachant qu'une seule réponse est correcte. Chaque bonne réponse rapporte 01 point.

1. Si les fonctions f et g sont définies par
$$
f(x) = \sqrt{x^2 - 9}
$$
et
$$
g(x) = \frac{x+3}{x-1},
$$
alors :
   - a. $(g \circ f)(2) = 4$.
   - b. $(f \circ g)(3) = -3$.
   - c. $(g \circ f)(3) = -3$.
2. Si la fonction f est définie par
$$
f(x) = \frac{e^x}{1+e^x}
$$
alors :
   - a. La dérivée de f est $f'(x) = \dfrac{1}{(1+e^x)^2}$.
   - b. Une primitive de f sur $\mathbb{R}$ est $F(x) = \ln(1+e^x)$.
   - c. f est définie dans $\mathbb{R} \setminus \{-1\}$.
3. Une radio a commencé à émettre en l'an 2000 avec 5000 auditeurs. Chaque année elle perd 20 % de ses auditeurs, mais elle en accueille 4000 nouveaux. Soit $U_n$ le nombre d'auditeurs de la radio en l'an $2000 + n$ :
   - a. $U_{n+1} = 0{,}8\,U_n + 4000$.
   - b. $U_{n+1} = 0{,}2\,U_n + 4000$.
   - c. $U_{n+1} = 0{,}8\,U_n + 5000$.
4. On choisit au hasard, successivement et sans remises 3 jetons d'une caisse qui contient 1 jeton vert, 2 jetons jaunes et 3 jetons rouges. La probabilité de tirer 3 jetons de couleurs différentes est :
   - a. $\dfrac{1}{20}$.
   - b. $\dfrac{3}{10}$.
   - c. $\dfrac{A_1^1 \times A_2^1 \times A_3^1}{A_6^3}$.

### Exercice 2 (06 points)

1. Résoudre dans $\mathbb{R}$ :
   - a. l'équation $\ln(2x+1) + \ln(x-1) = \ln 2$. **(01,5 point)**
   - b. l'inéquation $e^{2x} - 3e^x - 4 \leqslant 0$. **(01 point)**
2. Résoudre dans $\mathbb{R}^2$ le système :
$$
\begin{cases}
\ln x + \ln y = \ln 2 \\
e^x e^y = e^3
\end{cases}
$$
**(01,5 point)**
3. Résoudre dans $\mathbb{R}^3$ :
   - a. le système
$$
\begin{cases}
x - y + z = -2 \\
2x + y - 2z = 6 \\
x - 3y - z = -4
\end{cases}
$$
**(01 point)**
   - b. En déduire la résolution du système
$$
\begin{cases}
\ln x - \ln y + \ln z = -2 \\
\ln(x^2) + \ln y - \ln(z^2) = 6 \\
\ln x - \ln(y^3) - \ln z = -4
\end{cases}
$$
**(01 point)**

### Problème (10 points)

Soit la fonction numérique f de la variable réelle x, définie par
$$
f(x) = \frac{1+\ln x}{x}
$$
et $(C_f)$ sa courbe représentative dans un repère orthonormé $(O\,;\,\vec{i}\,;\,\vec{j})$ d'unité graphique 1 cm.

1. a. Déterminer l'ensemble de définition $D_f$ de f, puis calculer les limites aux bornes de $D_f$. **(01,5 point)**
   b. Interpréter graphiquement les résultats obtenus. **(01 point)**
2. a. Résoudre dans $\mathbb{R}$ l'inéquation $\ln x \leqslant 0$. **(0,75 point)**
   b. Montrer que la dérivée de f est définie pour tout $x > 0$, par
$$
f'(x) = \frac{-\ln x}{x^2},
$$
puis étudier son signe. **(01 point)**
   c. Dresser le tableau de variations de f. **(01 point)**
3. Étudier l'intersection de $(C_f)$ avec l'axe des abscisses. **(01 point)**
4. Tracer la courbe $(C_f)$. **(01,75 point)**
5. Soit la fonction F définie par
$$
F(x) = \frac{1}{2}(\ln x)^2 + \ln x.
$$
   a. Montrer que F est une primitive de f dans $]0\,;+\infty[$. **(01 point)**
   b. Calculer en $\text{cm}^2$ l'aire $\mathcal{A}$ du domaine plan délimité par la courbe $(C_f)$, l'axe des abscisses, ainsi que les droites $(D_1) : x = 1$ et $(D_2) : x = e$. **(01 point)**

---

> **Corrigé Kayjang** — l'Office du Bac n'a pas publié de corrigé officiel pour cette session.
> Ce corrigé a été rédigé par l'équipe Kayjang à partir du sujet ; il est sérieux mais non officiel.

---

## Corrigé du BAC 2024 (rédigé par Kayjang)

### Exercice 1 — QCM (4 points)

**Item 1 — réponse exacte : c.**

Domaine de f : $x^2 - 9 \geqslant 0$, donc $D_f = ]-\infty\,;3] \cup [3\,;+\infty[$.

- a. $(g \circ f)(2)$ : or $2 \notin D_f$, donc $f(2)$ n'existe pas → **faux**.
- b. $(f \circ g)(3)$ : $g(3) = \dfrac{6}{2} = 3$, puis $f(3) = \sqrt{9-9} = 0 \neq -3$ → **faux**.
- c. $(g \circ f)(3)$ : $f(3) = 0$, puis
$$
g(0) = \frac{0+3}{0-1} = -3.
$$
**Réponse : c, $(g \circ f)(3) = -3$.**

**Item 2 — réponse exacte : b.**

f est définie sur tout $\mathbb{R}$ car $1+e^x > 0$ pour tout réel x (l'exponentielle est strictement positive) : la proposition **c est fausse**.

$$
f'(x) = \frac{e^x(1+e^x) - e^x \cdot e^x}{(1+e^x)^2} = \frac{e^x}{(1+e^x)^2} \neq \frac{1}{(1+e^x)^2}
$$
→ la proposition **a est fausse**.

$$
\big(\ln(1+e^x)\big)' = \frac{e^x}{1+e^x} = f(x)
$$
donc $F(x) = \ln(1+e^x)$ est bien une primitive de f sur $\mathbb{R}$ → **b est exacte**.

**Réponse : b.**

**Item 3 — réponse exacte : a.**

L'année $2000+n$ : l'audience perd 20 % donc garde 80 % de l'année précédente, puis gagne 4000 nouveaux auditeurs :

$$
U_{n+1} = 0{,}8\,U_n + 4000 \qquad \text{avec } U_0 = 5000.
$$

**Réponse : a.** (b oublie la conservation de 80 %, c oublie l'apport annuel.)

**Item 4 — réponse exacte : b.**

Total de tirages ordonnés : $A_6^3 = 6 \times 5 \times 4 = 120$.

Cas favorable (1 vert, 1 jaune, 1 rouge) : on choisit le vert ($1$ choix), le jaune ($2$ choix) et le rouge ($3$ choix), soit $1 \times 2 \times 3 = 6$ tirages ordonnés pour un ordre donné des couleurs ; les 3 couleurs pouvant se présenter dans $3! = 6$ ordres :

$$
P = \frac{3! \times 1 \times 2 \times 3}{A_6^3} = \frac{36}{120} = \frac{3}{10}.
$$

De façon équivalente, avec des combinaisons : $\dfrac{C_1^1 C_2^1 C_3^1}{C_6^3} = \dfrac{1 \times 2 \times 3}{20} = \dfrac{3}{10}$.

**Réponse : b, $P = \dfrac{3}{10} = 0{,}3$.** (L'option c oublie les $3!$ ordres des couleurs et vaut $6/120 = 1/20$, comme l'option a.)

### Exercice 2 (6 points)

**1.a.** Équation : $\ln(2x+1) + \ln(x-1) = \ln 2$.

- Conditions d'existence : $2x+1 > 0$ soit $x > -\tfrac12$, et $x-1 > 0$ soit $x > 1$. On retient donc $x > 1$.
- Égalité des logarithmes :

$$
\ln\big[(2x+1)(x-1)\big] = \ln 2 \iff (2x+1)(x-1) = 2
$$

$$
2x^2 - x - 1 = 2 \iff 2x^2 - x - 3 = 0
$$

$$
\Delta = 1 + 24 = 25,\qquad x = \frac{1 \pm 5}{4} \quad\text{soit}\quad x = \frac{3}{2} \ \text{ou}\ x = -1.
$$

$x = -1$ est rejeté (hors domaine). **Réponse : $S = \left\{\dfrac{3}{2}\right\}$.**

**1.b.** Inéquation $e^{2x} - 3e^x - 4 \leqslant 0$.

Posons $t = e^x > 0$ :

$$
t^2 - 3t - 4 \leqslant 0 \iff (t-4)(t+1) \leqslant 0 \iff -1 \leqslant t \leqslant 4.
$$

Comme $t > 0$ : $0 < t \leqslant 4$, c'est-à-dire $e^x \leqslant 4$.

**Réponse : $S = \,]-\infty\,;\ln 4\,]$, soit $x \in \,]-\infty\,;1{,}39]$.**

**2.** Système dans $\mathbb{R}^2$ : $\ln x + \ln y = \ln 2$ et $e^x e^y = e^3$ (avec $x > 0$, $y > 0$).

$$
\ln(xy) = \ln 2 \iff xy = 2, \qquad e^{x+y} = e^3 \iff x + y = 3.
$$

x et y sont alors les racines de l'équation $T^2 - 3T + 2 = 0$ :

$$
\Delta = 9 - 8 = 1,\qquad T = \frac{3 \pm 1}{2} = 1 \ \text{ou}\ 2.
$$

**Réponse : $S = \big\{(1\,;2)\,;\,(2\,;1)\big\}$.**

**3.a.** Système dans $\mathbb{R}^3$ :

$$
\begin{cases}
x - y + z = -2 \\
2x + y - 2z = 6 \\
x - 3y - z = -4
\end{cases}
$$

De la première ligne : $z = -2 - x + y$.

- Dans la deuxième : $2x + y - 2(-2 - x + y) = 6 \iff 4x - y = 2 \iff y = 4x - 2$.
- Dans la troisième, en remplaçant $z = 3x - 4$ (soit $z = -2 - x + y$ avec $y = 4x - 2$) :

$$
x - 3(4x-2) - (3x - 4) = -4 \iff x - 12x + 6 - 3x + 4 = -4 \iff -14x + 10 = -4
$$

$$
14x = 14 \iff x = 1.
$$

- $x = 1 \Rightarrow y = 4(1) - 2 = 2$
- $z = -2 - 1 + 2 = -1$

Vérification : $1 - 2 + (-1) = -2$ ✓ ; $2 + 2 + 2 = 6$ ✓ ; $1 - 6 + 1 = -4$ ✓.

**Réponse : $S = \big\{(1\,;\,2\,;\,-1)\big\}$.**

**3.b.** Le second système s'écrit, avec $u = \ln x$, $v = \ln y$, $w = \ln z$ :

$$
\begin{cases}
u - v + w = -2 \\
2u + v - 2w = 6 \\
u - 3v - w = -4
\end{cases}
$$

C'est exactement le système de 3.a : $u = 1$, $v = 2$, $w = -1$.

$$
\ln x = 1 \Rightarrow x = e, \qquad \ln y = 2 \Rightarrow y = e^2, \qquad \ln z = -1 \Rightarrow z = \frac{1}{e}.
$$

Les trois valeurs sont strictement positives : toutes les conditions d'existence sont vérifiées.

**Réponse : $S = \left\{\left(e\,;\,e^2\,;\,\dfrac{1}{e}\right)\right\}$.**

### Problème (10 points)

$$
f(x) = \frac{1+\ln x}{x}
$$

**1.a.** $\ln x$ exige $x > 0$, et le dénominateur ne s'annule pas sur $]0\,;+\infty[$ :

$$
D_f = \,]0\,;+\infty[
$$

Limites aux bornes :

$$
\lim_{x \to 0^+} \frac{1+\ln x}{x} = -\infty
$$

car $1+\ln x \to -\infty$ et $x \to 0^+$ ; et

$$
\lim_{x \to +\infty} \frac{1+\ln x}{x} = 0^+
$$

car $\ln x$ croît beaucoup moins vite que x (la limite de $\ln x / x$ en $+\infty$ est 0) et que $1+\ln x > 0$ dès $x > 1/e$.

**1.b. Interprétation graphique :** l'axe des ordonnées $(x = 0)$ est une **asymptote verticale** (la courbe part vers $-\infty$ en suivant l'axe y), et l'axe des abscisses est une **asymptote horizontale à $+\infty$** : la courbe s'en approche en restant au-dessus.

**2.a.** $\ln x \leqslant 0$ avec $x > 0$ :

$$
\ln x \leqslant \ln 1 \iff 0 < x \leqslant 1 \quad\text{(}\ln\text{ est croissante)}.
$$

**Réponse : $S = \,]0\,;1]$.**

**2.b.** Pour $x > 0$, quotient de deux dérivables :

$$
f'(x) = \frac{\dfrac{1}{x} \cdot x - (1+\ln x) \cdot 1}{x^2} = \frac{1 - 1 - \ln x}{x^2} = \frac{-\ln x}{x^2}.
$$

Signe : $x^2 > 0$ sur $D_f$, donc le signe de $f'(x)$ est l'opposé de celui de $\ln x$ :

| $x$ | $]0\,;1[$ | $1$ | $]1\,;+\infty[$ |
| --- | --- | --- | --- |
| $\ln x$ | $-$ | $0$ | $+$ |
| $f'(x)$ | $+$ | $0$ | $-$ |

**2.c. Tableau de variations :**

| $x$ | $0$ | $]0\,;1[$ | $1$ | $]1\,;+\infty[$ |
| --- | --- | --- | --- | --- |
| $f'(x)$ |  | $+$ | $0$ | $-$ |
| $f(x)$ | $-\infty$ | $\nearrow$ | $f(1) = 1$ | $\searrow$ |

avec $f(1) = \dfrac{1+\ln 1}{1} = 1$.

**Maximum local (et global) en $x = 1$ : $f(1) = 1$.**

**3.** Intersection avec l'axe des abscisses : $f(x) = 0$

$$
\frac{1+\ln x}{x} = 0 \iff 1 + \ln x = 0 \iff \ln x = -1 \iff x = \frac{1}{e} \approx 0{,}37.
$$

**Réponse : le point d'abscisse $x = \dfrac{1}{e}$, soit $A\left(\dfrac{1}{e}\,;\,0\right)$.**

**4. Tracé de $(C_f)$.** À réaliser dans le repère d'unité 1 cm :

- asymptote verticale $x = 0$, la courbe part vers $-\infty$ ;
- elle croît jusqu'au point $B(1\,;\,1)$ (maximum) ;
- elle redescend ensuite en restant positive sur $]1\,;+\infty[$ (car $1 + \ln x > 0$ pour $x > 1/e$) ;
- elle coupe l'axe des abscisses en $A(1/e\,;\,0) \approx (0{,}37\,;\,0)$ ;
- asymptote horizontale $y = 0$ à $+\infty$ : la courbe s'approche de l'axe des abscisses par le haut.

**5.a.** $F(x) = \dfrac{1}{2}(\ln x)^2 + \ln x$ sur $]0\,;+\infty[$ :

$$
F'(x) = \frac{1}{2} \cdot 2\ln x \cdot \frac{1}{x} + \frac{1}{x} = \frac{\ln x + 1}{x} = f(x).
$$

**F est bien une primitive de f sur $]0\,;+\infty[$ (théorème de dérivation des primitives).**

**5.b.** Sur $[1\,;e]$, on a $1 + \ln x \geqslant 1 > 0$ et $x > 0$, donc $f(x) > 0$ : l'aire est bien donnée par l'intégrale.

$$
\mathcal{A} = \int_1^e f(x)\,\mathrm{d}x = \Big[F(x)\Big]_1^e = F(e) - F(1)
$$

$$
F(e) = \frac{1}{2}(\ln e)^2 + \ln e = \frac{1}{2} + 1 = \frac{3}{2}, \qquad F(1) = \frac{1}{2}\cdot 0 + 0 = 0
$$

$$
\boxed{\mathcal{A} = \frac{3}{2} = 1{,}5\ \text{cm}^2}
$$

**Réponse finale : $\mathcal{A} = 1{,}5\ \text{cm}^2$** (unité graphique 1 cm : la valeur numérique est directement en $\text{cm}^2$).

---

*Source : sujet officiel de la session 2024, 1er groupe (Office du Bac, Sénégal) ; corrigé rédigé par l'équipe Kayjang — aucun corrigé officiel n'a été publié pour cette session.*
