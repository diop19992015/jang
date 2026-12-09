# Révision express — BAC 2024 Mathématiques (série L)

> Ce qu'il faut maîtriser pour refaire le sujet dans les temps : 3 h, coefficient 2, 20 points.

## Le déroulé du sujet

| Partie | Points | Contenu |
| --- | --- | --- |
| Exercice 1 | **4** | 4 items QCM (composition de fonctions, primitive, suite, probabilités) |
| Exercice 2 | **6** | Équation / inéquation en ln et $e^x$, système dans $\mathbb{R}^2$, système dans $\mathbb{R}^3$ |
| Problème | **10** | Étude complète de $f(x) = \dfrac{1+\ln x}{x}$ + aire par primitive |

## Les réponses-clés de l'exercice 1

| Item | Réponse | Raison en une ligne |
| --- | --- | --- |
| 1 | **c** | $f(3) = 0$ puis $g(0) = -3$ ; $f(2)$ n'existe pas |
| 2 | **b** | $(\ln(1+e^x))' = \dfrac{e^x}{1+e^x} = f(x)$ |
| 3 | **a** | $U_{n+1} = 0{,}8U_n + 4000$ (on garde 80 %, on ajoute 4000) |
| 4 | **b** | $\dfrac{C_1^1 C_2^1 C_3^1}{C_6^3} = \dfrac{6}{20} = \dfrac{3}{10}$ |

## Les modèles à connaître par cœur

Substitution exponentielle (inéquation du type $e^{2x} - 3e^x - 4 \leqslant 0$) :

$$
t = e^x > 0 \;\Rightarrow\; t^2 - 3t - 4 \leqslant 0 \;\Rightarrow\; 0 < t \leqslant 4 \;\Rightarrow\; x \leqslant \ln 4
$$

Changement d'inconnue logarithmique (systèmes) :

$$
\ln x + \ln y = \ln 2 \iff xy = 2, \qquad e^x e^y = e^3 \iff x + y = 3
$$

→ x et y sont les racines de $T^2 - 3T + 2 = 0$.

Dérivée utile du problème :

$$
\left(\frac{1+\ln x}{x}\right)' = \frac{1 - 1 - \ln x}{x^2} = \frac{-\ln x}{x^2}
$$

## Le barème du problème (10 points)

| Question | Points | Ce qu'on attend |
| --- | --- | --- |
| 1 | 2,5 | $D_f = \,]0\,;+\infty[$ ; $-\infty$ en $0^+$, $0$ en $+\infty$ + asymptotes |
| 2 | 2,75 | $\ln x \leqslant 0 \Rightarrow \,]0\,;1]$ ; signe de $f'$ ; tableau de variations |
| 3 | 1 | Coupure avec l'axe : $x = 1/e$ |
| 4 | 1,75 | Tracé soigné avec asymptotes et maximum $(1\,;1)$ |
| 5 | 2 | Primitive $F$, puis $\mathcal{A} = F(e) - F(1) = \dfrac{3}{2}$ |

## Les 5 constantes du problème

- $D_f = \,]0\,;+\infty[$ (jamais $\mathbb{R}$ : il y a $\ln x$).
- $f$ **augmente** sur $]0\,;1[$, **diminue** sur $]1\,;+\infty[$.
- Maximum : $f(1) = 1$.
- Zéro : $x = 1/e \approx 0{,}37$.
- $\displaystyle\int_1^e f = \frac{3}{2} = 1{,}5\ \text{cm}^2$.

## Erreurs classiques

- Oublier la **condition d'existence** de $\ln$ avant de résoudre (item 1.a : $x > 1$ rejette $x = -1$).
- Confondre $0{,}8U_n + 4000$ et $0{,}2U_n + 4000$ : on garde 80 %, on ne perd pas 80 % dans la formule.
- Calculer la probabilité des couleurs **sans** tenir compte des ordres ($3!$) → réponse $1/20$ au lieu de $3/10$.
- Dire que $f'(x) = \dfrac{1}{(1+e^x)^2}$ : c'est $f'(x) = \dfrac{e^x}{(1+e^x)^2}$.
- Tracer la courbe en la laissant passer sous l'axe des abscisses : sur $]1/e\,;+\infty[$, $f(x) > 0$.
- Écrire l'aire sans passer par $[F]_1^e$.
