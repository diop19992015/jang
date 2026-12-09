# Repères et méthodes — BAC 2024 Mathématiques (série L)

> Formules du programme mobilisées par le sujet, barème et méthodes de résolution.

## 1. Grille de l'épreuve

| Partie | Barème | Ce qui est noté |
| --- | --- | --- |
| Exercice 1 (QCM) | **4 points** | 1 point par item justifié — une seule réponse correcte |
| Exercice 2 | **6 points** | Conditions d'existence, calculs posés, solution exacte |
| Problème | **10 points** | Domaine, limites, signe de $f'$, variations, tracé, primitive, aire |

Durée : **3 heures** ; coefficient **2** ; calculatrice autorisée (sans affichage de formules ni de courbes).

## 2. Formules du sujet

Dérivée d'un quotient (utile pour l'exercice 1, item 2, et le problème) :

$$
\left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}
$$

Logarithme et exponentielle :

$$
\ln a + \ln b = \ln(ab), \qquad \ln a - \ln b = \ln\frac{a}{b}, \qquad e^{\ln u} = u
$$

Suite géométrique (radio, exercice 1, item 3) :

$$
U_{n+1} = qU_n + r \quad\text{avec}\quad q = 0{,}8,\ r = 4000
$$

Tirage sans remise (item 4) :

$$
P = \frac{C_1^1 \times C_2^1 \times C_3^1}{C_6^3} = \frac{3}{10}
$$

Primitive et aire :

$$
\int_a^b f(x)\,\mathrm{d}x = \Big[F(x)\Big]_a^b = F(b) - F(a), \qquad \mathcal{A} = \int_1^e \frac{1+\ln x}{x}\,\mathrm{d}x = \frac{3}{2}
$$

## 3. Méthodes pas à pas

### Résoudre $\ln(2x+1) + \ln(x-1) = \ln 2$

1. Poser les **conditions d'existence** : $2x+1>0$ et $x-1>0$ → $x>1$.
2. Réunir les logarithmes, puis égaliser les arguments.
3. Résoudre le polynôme du second degré et **rejeter** les racines hors domaine.

### Résoudre $e^{2x} - 3e^x - 4 \leqslant 0$

$$
t = e^x > 0 \;\Rightarrow\; t^2 - 3t - 4 \leqslant 0 \;\Rightarrow\; 0 < t \leqslant 4 \;\Rightarrow\; x \leqslant \ln 4
$$

### Résoudre un système par changement d'inconnues

Dans $\mathbb{R}^3$ (énoncé 3.b) : poser $u = \ln x$, $v = \ln y$, $w = \ln z$ et **réutiliser** le système de 3.a. Vérifier ensuite que $x, y, z > 0$.

### Mener l'étude d'une fonction (le problème)

$$
\text{Df} \;\to\; \text{limites} \;\to\; f' \text{ et son signe} \;\to\; \text{variations} \;\to\; \text{zéros} \;\to\; \text{tracé} \;\to\; \text{primitive et aire}
$$

Points de vigilance du tracé de $f(x) = \dfrac{1+\ln x}{x}$ :

- asymptote verticale $x = 0$ vers $-\infty$ ;
- maximum $f(1) = 1$ ;
- asymptote horizontale $y = 0$ à $+\infty$ (courbe **au-dessus** de l'axe).

## 4. Conventions et barème

- Toute réponse doit être donnée **dans l'ensemble demandé** ($\mathbb{R}$, $\mathbb{R}^2$, $\mathbb{R}^3$) et avec les conditions d'existence vérifiées.
- Une réponse juste sans condition d'existence coûte une partie du point.
- Le tableau de variations doit mentionner limites, sens de variation et valeur en $x = 1$.
- L'aire se calcule **toujours** avec une primitive : $\mathcal{A} = F(e) - F(1) = 1{,}5\ \text{cm}^2$ (unité 1 cm).

## 5. Repère de contrôle rapide

| Manipulation | Résultat attendu |
| --- | --- |
| $(g \circ f)(3)$ avec $f(x)=\sqrt{x^2-9}$, $g(x)=\frac{x+3}{x-1}$ | $-3$ |
| Primitive de $\frac{e^x}{1+e^x}$ | $\ln(1+e^x)$ |
| $e^{2x}-3e^x-4\leqslant 0$ | $x \leqslant \ln 4$ |
| $\ln x + \ln y = \ln 2$, $e^xe^y=e^3$ | $(1\,;2)$ et $(2\,;1)$ |
| $\int_1^e \frac{1+\ln x}{x}dx$ | $1{,}5$ |
