# Révision express — BAC 2026 Mathématiques (S1, S3)

> Ce qu'il faut maîtriser pour refaire le sujet dans les temps. Durée : 4 h, coef. 8.

## Structure du sujet et barème

| Partie | Contenu | Points |
| --- | --- | --- |
| Exercice 1 | Arithmétique modulaire + codage d'un message | **5 pts** |
| Exercice 2 | Urnes, transformations du plan complexe, hyperbole | **5 pts** |
| Problème I | $f_1(x) = (2+x)e^{-x}$ : variations, tangente, aire | **2,75 pts** |
| Problème II | Famille $f_n$ : limites, dérivée, maxima, suite $(y_n)$ | **3,75 pts** |
| Problème III | Intégrales $I_n$, série $J_n$, limite de $(U_n)$ | **3,5 pts** |

## Exercice 1 — codage et théorie des nombres

| Étape | Résultat clé |
| --- | --- |
| Divisibilité | $2^{lk}-1 = (2^l-1)(2^{l(k-1)}+\cdots+1)$ → divisible par $2^l-1$ **et** $2^k-1$ |
| Réciproque | si $2^p-1$ premier alors $p$ premier ; **réciproque fausse** : $11$ premier mais $2^{11}-1 = 2047 = 23\times 89$ |
| Base 16 | $189E1_{16} = 100\,833$, $187D8_{16} = 100\,312$ → $\delta = \boxed{521}$ (premier : $\sqrt{521}\simeq22,8$) |
| $\beta$ | petit théorème de Fermat : $5^{2^{\delta}-1} \equiv 5\,[2^{\delta}-1]$ → $\beta = \boxed{5}$ |
| Équivalence | $y \equiv 7x+5[26] \Longleftrightarrow x \equiv 15y+3[26]$ (car $7\times15 = 105 \equiv 1[26]$) |
| Messages | **N G O R → S V Z U** ; **L F I C → M A T H** |

**Méthode codage** : rang de la lettre (A→0) → congruence → reste entre 0 et 25 → lettre. Pour décoder, applique l'équivalente $x \equiv 15y + 3[26]$.

## Exercice 2 — urnes et transformations

- Deux premiers dans $U_1$ (11 à 20, quatre premiers) : $\dfrac{C_4^2}{C_{10}^2} = \dfrac{2}{15}$ ; sinon $\dfrac{13}{15}$.
- $\Psi_{\alpha,\beta}(z) = \dfrac{\alpha}{4}e^{i\frac{\pi\beta}{24}}z + i$ :

| Type | Condition | Probabilité |
| --- | --- | --- |
| Isométrie | $\alpha = \pm 4$ | $\boxed{\dfrac{43}{90}}$ |
| Translation | $\alpha = 4$ et $\beta = 0$ | $\boxed{\dfrac{1}{45}}$ |
| Homothétie | $\beta = 0$, $\alpha \neq 0$ et $\alpha \neq 4$ | $\boxed{\dfrac{109}{450}}$ |
| Rotation | $(\alpha = 4$ et $\beta \neq 0)$ ou $\alpha = -4$ | $\boxed{\dfrac{41}{90}}$ |

- $n$ épreuves pour 99 % d'au moins une isométrie : $1 - \left(\dfrac{47}{90}\right)^n \geqslant 0{,}99 \Rightarrow n \geqslant 7{,}09 \Rightarrow \boxed{n_0 = 8}$.
- $S = t\circ\Psi_{2,6}$ : $S(z) = \dfrac{\sqrt{2}}{4}(1+i)z$ (rotation d'angle $\dfrac{\pi}{4}$, rapport $\dfrac{\sqrt{2}}{2}$).
- $\mathcal{H} : (x-1)^2 - 4y^2 = 1$ → centre $\Omega(1\,;0)$, $e = \dfrac{\sqrt{5}}{2}$, asymptotes $y = \pm\dfrac{x-1}{2}$.
- Dans $(O\,;\vec{u},\vec{v})$ : $\mathcal{H}' : X^2 - 4Y^2 - X = 0$ → centre $\left(\dfrac12\,;0\right)$, foyers $\left(\dfrac12 \pm \dfrac{\sqrt{5}}{4}\,;0\right)$, soit dans $(O\,;\vec{e_1},\vec{e_2})$ : centre $\left(\dfrac{\sqrt{2}}{4}\,;\dfrac{\sqrt{2}}{4}\right)$, foyers $\left(\dfrac{2\sqrt{2}\pm\sqrt{10}}{8}\,;\dfrac{2\sqrt{2}\pm\sqrt{10}}{8}\right)$.

## Problème — la famille $f_n(x) = \dfrac{1}{n!}(2+x)^n e^{-x}$

| Question | Résultat clé |
| --- | --- |
| $f_1$ | $f_1'(x) = (-x-1)e^{-x}$ ; max $e$ en $-1$ ; $\lim\limits_{-\infty} = -\infty$, $\lim\limits_{+\infty} = 0$ |
| $T_1$ | $y = e^2(x+2)$ (en $-2$, où $f_1(-2) = 0$) |
| Aire | $A(\beta) = -(2+\beta)e^{-\beta} - e^{-\beta} + e^2$ ; $\lim\limits_{\beta\to+\infty}A(\beta) = e^2$ |
| Limites $f_n$ | $n$ impair : $-\infty$ en $-\infty$ ; $n$ pair : $+\infty$ ; toujours $0$ en $+\infty$ |
| Dérivée | $f_n'(x) = \dfrac{1}{n!}e^{-x}(2+x)^{n-1}(-x+n-2)$ |
| Maximum | en $x = n-2$ : $\boxed{y_n = \dfrac{e^2}{n!}\left(\dfrac{n}{e}\right)^n}$ |
| Suite | $\dfrac{f_{n+1}(x)}{f_n(x)} = \dfrac{2+x}{n+1}$ → $y_{n+1} = f_n(n-1) < y_n$ : strictement décroissante, minorée par 0 → converge (vers 0) |
| Intégrales | $I_{k+1}(x) = I_k(x) - \dfrac{(2+x)^{k+1}}{(k+1)!}e^{-x}$ (intégration par parties) |
| Gendarmes | $0 \leqslant I_n(\alpha) \leqslant (\alpha+2)y_n$ → $I_n(\alpha) \to 0$ |
| Série | $J_n(x) = e^{2+x} - e^x I_n(x)$ → $J_n(\alpha) \to e^{2+\alpha}$ ; $U_n = J_n(-1) \to \boxed{e}$ |

## Erreurs classiques du sujet

- En codage, oublier de **ramener le reste entre 0 et 25** avant de retrouver la lettre.
- Confondre les deux congruences : $y \equiv 7x+5$ pour chiffrer, $x \equiv 15y+3$ pour déchiffrer.
- En probabilités, traiter le tirage **sans remise** de $U_3$ comme un tirage avec remise (le dénominateur passe de 6 à 5 après le premier tirage).
- Dans le problème, écrire $f_n'(x)$ sans factoriser : le signe vient du facteur $(-x+n-2)$, **et** de $(2+x)^{n-1}$ qui change de signe si $n$ est pair.
- Oublier que $f_n(-2) = 0$ : c'est un point de contact pour $n$ impair, un minimum local pour $n$ pair.
- Prendre $y_n = f_n(n)$ au lieu de $f_n(n-2)$.
