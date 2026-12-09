# Repères et méthodes — BAC 2026 Mathématiques (S1, S3)

> Formules du programme mobilisées par le sujet, barème et méthodes de résolution.

## 1. Grille de l'épreuve (repères)

| Partie | Barème | Ce qui est noté |
| --- | --- | --- |
| Exercice 1 (arithmétique et codage) | **5 pts** | divisibilité, base 16, Fermat, congruences, décodage |
| Exercice 2 (probabilités et géométrie) | **5 pts** | tirages, classification des transformations, hyperbole, changement de repère |
| Problème I | **2,75 pts** | variations, tangente, intégration par parties, aire |
| Problème II | **3,75 pts** | limites, dérivée, tableaux, maxima, suite $(y_n)$ |
| Problème III | **3,5 pts** | intégrales, théorème des gendarmes, série entière |

Durée : **4 heures** ; coefficient **8** ; calculatrices sans formules ni tracés de courbe autorisées.

## 2. Formules d'arithmétique et de codage

### Divisibilité (identité clé)

$$
a^{lk} - 1 = (a^{l} - 1)\left(a^{l(k-1)} + a^{l(k-2)} + \cdots + 1\right)
$$

### Conversion base 16

$$
189E1_{16} = 1 \times 16^{4} + 8 \times 16^{3} + 9 \times 16^{2} + 14 \times 16 + 1 = 100\,833
$$

### Petit théorème de Fermat

$$
p \text{ premier} \;\\Longrightarrow\\; x^{p} \equiv x\,[p]
$$

$$
5^{2^{\delta}-1} \equiv 5\,[\,2^{\delta} - 1\,] \;\\Longrightarrow\\; \beta = 5
$$

### Codage linéaire modulo 26

$$
y \equiv 7x + 5\,[26] \;\\Longleftrightarrow\\; x \equiv 15y + 3\,[26] \qquad (\text{car } 7 \times 15 = 105 \equiv 1\,[26])
$$

$$
A \to 0,\; B \to 1,\; \ldots,\; Z \to 25, \qquad \text{reste ramené dans } [0\,;\,25]
$$

## 3. Formules de probabilités

$$
P(\text{deux premiers}) = \frac{C_4^2}{C_{10}^2} = \frac{2}{15}, \qquad P(\text{sinon}) = \frac{13}{15}
$$

$$
p_n = 1 - \left(\frac{47}{90}\right)^{n} \geqslant 0{,}99 \;\\Longrightarrow\\; n \geqslant \frac{\ln 0{,}01}{\ln \frac{47}{90}} \simeq 7{,}09 \;\\Longrightarrow\\; n_0 = 8
$$

**Classification de $\Psi_{\alpha,\beta}(z) = \dfrac{\alpha}{4}e^{i\frac{\pi\beta}{24}}z + i$** :

$$
\text{isométrie} \Longleftrightarrow |\alpha| = 4, \qquad \text{translation} \Longleftrightarrow \alpha = 4 \text{ et } \beta = 0
$$

$$
\text{homothétie} \Longleftrightarrow \beta = 0,\; \alpha \neq 0,\; \alpha \neq 4, \qquad \text{rotation} \Longleftrightarrow |\alpha| = 4 \text{ et } (\alpha,\beta) \neq (4\,;\,0)
$$

## 4. Formules de géométrie (exercice 2, partie II)

### Écriture complexe et analytique d'une similitude

$$
S(z) = \frac{\sqrt{2}}{4}(1 + i)\,z \;\\Longleftrightarrow\\;
\begin{cases} x' = \dfrac{\sqrt{2}}{4}(x - y) \\[6pt] y' = \dfrac{\sqrt{2}}{4}(x + y) \end{cases}
\;\\Longleftrightarrow\\;
\begin{cases} x = \sqrt{2}(x' + y') \\[4pt] y = \sqrt{2}(-x' + y') \end{cases}
$$

### Hyperbole : centre, excentricité, foyers

$$
\frac{(x - x_c)^{2}}{a^{2}} - \frac{(y - y_c)^{2}}{b^{2}} = 1, \qquad e = \frac{\sqrt{a^{2} + b^{2}}}{a}, \qquad c = \sqrt{a^{2} + b^{2}}
$$

$$
\mathcal{H} : (x - 1)^{2} - 4y^{2} = 1 \;\\Longrightarrow\\; \Omega(1\,;\,0),\; e = \frac{\sqrt{5}}{2},\; \text{asymptotes } y = \pm\frac{x - 1}{2}
$$

### Changement de repère

$$
\vec{u} = \frac{\vec{e_1} + \vec{e_2}}{\sqrt{2}}, \quad \vec{v} = \frac{-\vec{e_1} + \vec{e_2}}{\sqrt{2}} \;\\Longrightarrow\\;
\begin{cases} x = \dfrac{X - Y}{\sqrt{2}} \\[6pt] y = \dfrac{X + Y}{\sqrt{2}} \end{cases}
$$

$$
\mathcal{H}' : X^{2} - 4Y^{2} - X = 0 \;\\Longrightarrow\\; \Omega'\left(\frac{1}{2}\,;\,0\right),\; F, F' : \frac{1}{2} \pm \frac{\sqrt{5}}{4}
$$

## 5. Formules du problème

### La famille $f_n$

$$
f_n(x) = \frac{1}{n!}(2 + x)^{n}e^{-x}, \qquad
f_n'(x) = \frac{1}{n!}e^{-x}(2 + x)^{n-1}(-x + n - 2)
$$

$$
\lim_{x \to -\infty} f_n(x) = \begin{cases} -\infty & n \text{ impair} \\ +\infty & n \text{ pair} \end{cases, \qquad \lim_{x \to +\infty} f_n(x) = 0
$$

$$
y_n = f_n(n - 2) = \frac{e^{2}}{n!}\left(\frac{n}{e}\right)^{n}, \qquad \frac{f_{n+1}(x)}{f_n(x)} = \frac{2 + x}{n + 1}
$$

$$
y_{n+1} = f_n(n - 1) < f_n(n - 2) = y_n \;\\Longrightarrow\\; (y_n) \text{ strictement décroissante, minorée par } 0
$$

### Intégrales et séries

$$
I_n(x) = \int_{-2}^{x} f_n(t)\,dt, \qquad I_{k+1}(x) = I_k(x) - \frac{(2 + x)^{k+1}}{(k + 1)!}e^{-x}
$$

$$
I_n(x) = e^{2} - \frac{1}{e^{x}} - \frac{2 + x}{1!\,e^{x}} - \cdots - \frac{(2 + x)^{n}}{n!\,e^{x}}
$$

$$
0 \leqslant I_n(\alpha) \leqslant (\alpha + 2)\,y_n \;\\Longrightarrow\\; \lim_{n \to +\infty} I_n(\alpha) = 0 \quad (\text{gendarmes})
$$

$$
J_n(x) = 1 + \frac{2 + x}{1!} + \cdots + \frac{(2 + x)^{n}}{n!} = e^{2 + x} - e^{x}I_n(x) \;\\Longrightarrow\\; \lim_{n \to +\infty} J_n(\alpha) = e^{2 + \alpha}
$$

$$
U_n = J_n(-1) \;\\Longrightarrow\\; \lim_{n \to +\infty}\left(1 + \frac{1}{1!} + \frac{1}{2!} + \cdots + \frac{1}{n!}\right) = e
$$

### Partie I du problème ($f_1$)

$$
f_1(x) = (2 + x)e^{-x}, \qquad f_1'(x) = (-x - 1)e^{-x}, \qquad T_1 : y = e^{2}(x + 2)
$$

$$
A(\beta) = \int_{-2}^{\beta}(2 + x)e^{-x}\,dx = -(2 + \beta)e^{-\beta} - e^{-\beta} + e^{2}, \qquad \lim_{\beta \to +\infty} A(\beta) = e^{2}
$$

## 6. Méthodes et barème

- **Arithmétique (Ex. 1)** : l'identité $a^{lk}-1$ est un schéma à réciter ; la réciproque se traite par l'**absurde** avec un diviseur strictement entre 1 et le nombre. La primalité se teste jusqu'à $\sqrt{n}$.
- **Codage** : écris toujours la congruence, remplace $x$ par le rang de la lettre, ramène le reste dans $[0\,;\,25]$ puis refais la lettre. Le décodage utilise l'équation équivalente : un mauvais sens de congruence annule toute la question.
- **Probabilités (Ex. 2)** : pose d'abord les deux probabilités d'entrée ($\frac{2}{15}$ et $\frac{13}{15}$), puis traduis chaque type de transformation par une **condition sur $\alpha$ et $\beta$**. Sans remise : le dénominateur passe de 6 à 5.
- **Géométrie** : écris $S$ en complexe, puis l'expression analytique ; pour l'image d'une courbe, exprime $(x\,;\,y)$ en fonction de $(x'\,;\,y')$ et substitue.
- **Problème** : chaque question est indépendante — ne jamais sauter une question. Les questions « justifier » demandent une phrase de conclusion (« Par suite… »).
- **Dérivabilité et signe** : factoriser **avant** d'étudier le signe ; la parité de $n$ change le tableau.
- **Gendarmes** : encadre toujours entre 0 et une suite connue qui tend vers 0.

## 7. Conventions de rédaction

- Les résultats finaux sont **encadrés** et portent l'unité quand il y en a une.
- Les congruences s'écrivent avec la mention $[n]$ ; les restes sont ramenés dans l'intervalle standard.
- Une démonstration exige **une phrase de conclusion**.
- Les valeurs approchées s'écrivent avec la virgule française : $0{,}99$, $7{,}09$.
