# Révision express — BAC 2026 Mathématiques (série L)

> 3 h, coef. 2 · QCM justifié, une modélisation, un problème complet sur $f(x) = x^2 - 1 - 2\ln x$.
> Corrigé rédigé par Kayjang (aucun corrigé officiel publié pour cette session).

## L'essentiel en 6 points

| Thème | Ce qu'il faut savoir faire |
| --- | --- |
| Limites | $\dfrac{\ln x}{x} \to 0$ en $+\infty$ ; $x^2$ l'emporte sur $\ln x$ |
| Logarithmes | conditions d'existence **avant** de résoudre : $x-3>0$ et $x-1>0$ → $x>3$ |
| Probabilités | sans remise : $P(A) = \dfrac{C_3^2 \times C_7^2}{C_{10}^4} = 0{,}3$ |
| Statistiques | $\mathrm{Cov}(x;y) = \dfrac{1}{n}\sum(x_i-\bar x)(y_i-\bar y) = 12$ |
| Polynômes | $x^3 - 7x + 6 = (x-1)(x-2)(x+3)$ |
| Suites géométriques | $v_n = 500 \times 1{,}1^{n-1}$, $S_{30} = 5000(1{,}1^{30}-1) \approx 82\,247$ |

## Les 5 réponses du QCM (à connaître par cœur)

1. $\lim_{x\to+\infty} f(x) = -\infty$ — **b**
2. $P(A) = 0{,}3$ — **a**
3. $S = \{5\}$ — **c**
4. $\mathrm{Cov}(x;y) = 12$ — **c**
5. $P(x) = (x-1)(x-2)(x+3)$ — **a**

## Le problème, en 7 lignes

1. $D_f = \,]0\,;+\infty[$
2. $\lim_{x\to0^+} f = +\infty$ → **asymptote verticale $x = 0$**
3. $\lim_{x\to+\infty} f = +\infty$ et $\lim \dfrac{f(x)}{x} = +\infty$ → **pas d'asymptote oblique**
4. $f'(x) = \dfrac{2(x-1)(x+1)}{x}$ → décroissante sur $]0\,;1[$, croissante sur $]1\,;+\infty[$
5. **Minimum $f(1) = 0$**
6. Tangente en $x=2$ : $y = 3x - 3 - 2\ln 2 \approx 3x - 4{,}39$
7. $F'(x) = f(x)$ → $\int_1^2 f = \dfrac{10}{3} - 2\ln 2 \approx 1{,}95\ \mathrm{cm}^2$

## Le tableau de valeurs (1,25 pt !)

| x | 0,5 | 1 | 2 | 2,5 | 3 |
| --- | --- | --- | --- | --- | --- |
| $f(x)$ | 0,64 | 0 | 1,61 | 3,42 | 5,80 |

## Erreurs classiques

- Répondre « $+\infty $ » à la limite en $x\to+\infty$ : c'est le $-x$ de $f$ qui l'emporte → $-\infty$.
- Oublier la condition d'existence $x>3$ dans l'équation logarithmique (racine $-1$ à rejeter).
- Confondre $v_{30}$ (vues du jour 30 ≈ 7 932) et $S_{30}$ (total cumulé ≈ 82 247) : le sujet demande le **total**.
- Écrire une asymptote oblique : $\lim f(x)/x = +\infty$ le prouve impossible.
- Oublier l'unité $\mathrm{cm}^2$ sur l'intégrale (unité graphique 1 cm).
