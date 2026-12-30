# Repères et méthodes — BAC 2026 Mathématiques (série L)

> Les formules du programme mobilisées par ce sujet, et la façon de les utiliser.

## 1. Barème de l'épreuve

| Partie | Points |
| --- | --- |
| Exercice 1 — QCM justifié (5 items) | **5 pts** (1 pt par bonne réponse justifiée) |
| Exercice 2 — suite géométrique | **5 pts** |
| Problème — étude de fonction | **10 pts** |
| **Total** | **20 pts** · durée 3 h · coefficient 2 |

## 2. Limites de référence

$$
\lim_{x \to +\infty} \frac{\ln x}{x} = 0
$$

$$
\lim_{x \to +\infty} \frac{\ln x}{x^n} = 0 \quad (n > 0)
$$

$$
\lim_{x \to 0^+} \ln x = -\infty
$$

Règle pratique : **en $+\infty$, $x^n$ l'emporte toujours sur $\ln x$** ; en $0^+$, c'est $\ln x$ qui diverge.

## 3. Conditions d'existence des logarithmes

$$
\ln u(x) \text{ existe} \iff u(x) > 0
$$

Pour $\ln(x-3) + \ln(x-1) = 3\ln 2$ :

$$
x - 3 > 0 \ \text{et}\ x - 1 > 0 \iff x > 3
$$

$$
\ln\big[(x-3)(x-1)\big] = \ln 8 \iff (x-3)(x-1) = 8
$$

## 4. Probabilités sans remise

$$
P(A) = \frac{C_3^2 \times C_7^2}{C_{10}^4} = \frac{3 \times 21}{210} = 0{,}3
$$

$$
C_n^p = \frac{n!}{p!\,(n-p)!}
$$

## 5. Covariance et variance

$$
\bar{x} = \frac{1}{n}\sum x_i, \qquad \mathrm{Cov}(x\,;\,y) = \frac{1}{n}\sum (x_i - \bar{x})(y_i - \bar{y})
$$

Si $y = ax + b$ : $\mathrm{Cov}(x\,;\,y) = a \times \mathrm{Var}(x)$ — raccourci utile pour vérifier.

## 6. Suites géométriques (l'exercice 2)

$$
v_{n+1} = q \, v_n \iff v_n = v_1 \, q^{\,n-1}
$$

$$
S_n = v_1 \times \frac{q^n - 1}{q - 1} \quad (q \neq 1)
$$

Application : $v_1 = 500$, $q = 1{,}1$ →

$$
S_{30} = 500 \times \frac{1{,}1^{30} - 1}{0{,}1} = 5000\,(1{,}1^{30} - 1) \approx 82\,247
$$

## 7. Étude de fonction — méthode en 7 temps

1. **Ensemble de définition** (conditions d'existence).
2. **Limites aux bornes** → asymptotes verticales / horizontales / obliques.
3. $\lim\limits_{x \to +\infty} \dfrac{f(x)}{x}$ : si finie = asymptote oblique, sinon aucune.
4. **Dérivée**, signe, tableau de variations, **minimum/maximum**.
5. **Tangente** : $y = f(a) + f'(a)(x-a)$.
6. **Tableau de valeurs** puis **tracé** (asymptotes, points clés).
7. **Primitive et intégrale** : $\displaystyle\int_a^b f = \big[F\big]_a^b = F(b) - F(a)$, avec interprétation géométrique (aire).

## 8. Formules du problème

$$
f(x) = x^2 - 1 - 2\ln x, \qquad f'(x) = \frac{2(x^2-1)}{x}
$$

$$
F(x) = \frac{x^3}{3} - 2x\ln x + x \implies F'(x) = f(x)
$$

$$
\int_1^2 f(x)\,\mathrm{d}x = \frac{10}{3} - 2\ln 2 \approx 1{,}95
$$

## 9. Points de vigilance (corrigé Kayjang)

- **Aucun corrigé officiel** pour la session 2026 (série L) : le corrigé du cours a été rédigé par l'équipe Kayjang.
- Item 1 : la limite en $-\infty$ est **sans objet** puisque $D_f = \,]0\,;+\infty[$.
- Item 5 : vérifier toujours la factorisation en **développant** : $(x-1)(x-2)(x+3)$ redonne $x^3 - 7x + 6$.
