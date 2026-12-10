# Révision express — BAC 2025 Mathématiques (S2, S4, S5)

> Ce qu'il faut maîtriser pour refaire le sujet dans les temps. Durée : 4 h, coef. 5.

## Structure du sujet et barème

| Partie | Contenu | Points |
| --- | --- | --- |
| Exercice 1 | Complexes : propriétés, polynôme $P$, similitude $S$, cercle image | **5,5 pts** |
| Exercice 2 | Probabilités (Bernoulli) et profit de l'usine | **6 pts** |
| Problème A | $g(x) = 1 - x\ln x$ : variations, bijection, zéro $\alpha$ | **2 pts** |
| Problème B | Fonction par morceaux $f$, limites, dérivabilité, tableau, tracé | **5,75 pts** |
| Problème C | Réciproque $h^{-1}$ et aire sous la courbe | **0,75 pt** |

## Exercice 1 — complexes et similitude

| Question | Résultat clé |
| --- | --- |
| A | $\left\vert \frac{z_1}{z_2}\right\vert=\frac{\vert z_1\vert}{\vert z_2\vert}$, $\arg(z_1z_2)=\arg z_1+\arg z_2\;[2\pi]$ |
| B.1 | $\beta = i$ (système $-4x^2+12x-8=0$ et $-x^3+5x^2-5x+1=0$) |
| B.2 | $g(z)=z^2+(4-4i)z-1-8i$, $\Delta'=1$ → $P(z)=(z-i)(z+3-2i)(z+1-2i)$ |
| B.3 | $z=\frac12(-1+i)$ → $\vert z\vert=\frac{\sqrt2}{2}$, $\arg z=\frac{3\pi}{4}$ → $(\overrightarrow{AB};\overrightarrow{AC})=\frac{3\pi}{4}$ |
| B.4 | $a=-\frac12+\frac12i$, $b=-\frac12+\frac72i$ ; $k=\frac{\sqrt2}{2}$, $\theta=\frac{3\pi}{4}$ |
| B.4c | $(\mathcal{C}') : x^2+(y-1)^2=2$ (centre $C(0;1)$, rayon $\sqrt2$) |

**Méthode similitude** : résoudre le système $az_A+b=z_A$ et $az_B+b=z_C$ ; l'écriture analytique vient en séparant réel et imaginaire.

## Exercice 2 — l'usine de téléphones

- Défectueux : $q=\frac{1}{50}$, bon : $p=\frac{49}{50}$ ; au moins un défectueux : $1-p^n$.

$$
1 - \left(\frac{49}{50}\right)^n \geqslant 0{,}999 \;\Longrightarrow\; n \geqslant \frac{\ln 0{,}001}{\ln(49/50)} \;\Longrightarrow\; \boxed{n = 342}
$$

- 7 défectueux sur 342 → 335 vendus : $335 \times 45\,000 = 15\,075\,000$ FCFA.
- Bénéfice : $15\,075\,000 - 11\,970\,000 = \boxed{3\,105\,000 \text{ FCFA}}$ → **l'usine tire profit**.

**Erreurs classiques** : oublier de passer au complément ; diviser par un $\ln$ négatif **sans changer le sens de l'inégalité** ; vendre aussi les défectueux.

## Problème A — $g(x) = 1 - x\ln x$ sur $[1\,;\;+\infty[$

| Étape | Résultat |
| --- | --- |
| Dérivée | $g'(x) = -\ln x - 1 < 0$ sur $[1\,;\;+\infty[$ |
| Variations | $g(1)=1$, strictement décroissante, $\lim\limits_{x\to+\infty}g=-\infty$ |
| Bijection | $[1\,;\;+\infty[$ sur $]-\infty\,;\;1]$ |
| Zéro | unique $\alpha$, avec $1{,}7<\alpha<1{,}8$ ($g(1{,}7)\simeq0{,}1$, $g(1{,}8)\simeq-0{,}06$) |
| Signe | $>0$ sur $[1\,;\;\alpha[$, $<0$ sur $]\alpha\,;\;+\infty[$ |

## Problème B — la fonction $f$

$$
f(x) = \begin{cases} (-x+1)\ln(-x+1) & x < 1 \\ e^{-x+1}\ln x & x \geqslant 1 \end{cases}, \qquad D_f = \mathbb{R}
$$

| Question | Résultat clé |
| --- | --- |
| Limites | $\lim\limits_{x\to-\infty}f=+\infty$ (branche parabolique de direction $(Oy)$) ; $\lim\limits_{x\to+\infty}f=0$ → asymptote $y=0$ |
| En 1 | continue ($f(1)=0$) ; **non dérivable** : demi-tangente verticale à gauche, demi-tangente de coefficient 1 à droite |
| $x<1$ | $f'(x)=-\ln(-x+1)-1$, nul en $1-e^{-1}\simeq0{,}63$ |
| $x>1$ | $f'(x)=\dfrac{g(x)e^{-x+1}}{x}$, de même signe que $g$ : nul en $\alpha$ |
| Tableau | max local en $1-e^{-1}$, minimum « en 1 » (creux), maximum global en $\alpha$, puis décroissance vers 0 |

## Problème C — réciproque et aire

- $h = f_{|[\alpha\,;\;+\infty[}$ décroissante → bijective de $[\alpha\,;\;+\infty[$ sur $]0\,;\;f(\alpha)]$.
- Unité graphique **2 cm** → $u.a = 4\text{ cm}^2$.
- Intégration par parties avec $u = -\frac{x^2}{2}+x$ et $v = \ln(1-x)$ :

$$
\boxed{\mathcal{A}(\xi) = \left(8\ln 2 - 3\right)\text{ cm}^2 \simeq 2{,}55 \text{ cm}^2}
$$

## Erreurs classiques du sujet

- Oublier $[2\pi]$ sur les arguments : $\arg(z_1/z_2) = \arg z_1 - \arg z_2$ **$[2\pi]$**.
- Dans la similitude, avec $S(A)=A$ et $S(B)=C$, le rapport est $a = \dfrac{z_C - z_A}{z_B - z_A}$ : formule « image / source », et elle doit vérifier les deux équations $az_A+b=z_A$ et $az_B+b=z_C$.
- Résoudre $f'(x)>0$ sur $x<1$ sans remarquer que $-x+1>0$.
- Oublier l'unité graphique de 2 cm : l'aire doit être multipliée par **4 cm²**.
- En probabilités, écrire $p^n$ pour « au moins un » : c'est $1-p^n$.
