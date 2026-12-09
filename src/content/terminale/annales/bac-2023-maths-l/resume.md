# Révision express — BAC 2023 Mathématiques (série L)

> Ce qu'il faut maîtriser pour refaire le sujet dans les temps : 3 h, coefficient 2, 20 points.

## Le déroulé du sujet

| Partie | Points | Contenu |
| --- | --- | --- |
| Exercice 1 | **4,5** | Rappels : suites arithmétiques/géométriques, formules de probabilité |
| Exercice 2 | **3,5** | Suite récurrente $u_{n+1} = \frac{1}{3}u_n + 2$ et changement d'inconnue |
| Exercice 3 | **6** | Tirage simultané de 4 billets parmi 7, montants et probabilités |
| Exercice 4 | **6** | Étude de $f(x) = e^{x-1} - x + 1$ + aire par primitive |

## Les formules à savoir par cœur (exercice 1)

| Notion | Formule |
| --- | --- |
| Suite arithmétique | $u_{n+1} = u_n + r$ et $u_n = u_1 + (n-1)r$ |
| Suite géométrique | $v_{n+1} = q\,v_n$ et $v_n = v_0 \times q^n$ |
| Probabilité équiprobable | $p(A) = \dfrac{\text{Card}(A)}{\text{Card}(\Omega)}$ |
| Probabilité non équiprobable | $p(A) = \displaystyle\sum_{\omega \in A} p(\{\omega\})$ |

## Exercice 2 — la méthode en 4 temps

Données : $u_0 = 9$, $u_{n+1} = \dfrac{1}{3}u_n + 2$, $v_n = u_n - 3$.

| Étape | Résultat |
| --- | --- |
| Calculs directs | $u_1 = 5$, $u_2 = \dfrac{11}{3}$, $v_0 = 6$, $v_1 = 2$ |
| Récurrence | $v_{n+1} = \frac{1}{3}u_n - 1 = \frac{1}{3}(u_n - 3) = \dfrac{1}{3}v_n$ |
| Nature | $(v_n)$ est **géométrique de raison $\frac{1}{3}$** |
| Terme général | $v_n = 6 \times \left(\dfrac{1}{3}\right)^n$ puis $u_n = 6\left(\dfrac{1}{3}\right)^n + 3$ |

**L'astuce** : le point fixe de $u \mapsto \frac{1}{3}u + 2$ est $u = 3$ (car $u = \frac{1}{3}u + 2 \iff u = 3$) : c'est exactement la soustraction $v_n = u_n - 3$.

## Exercice 3 — les chiffres du tirage

- 7 billets : 3 de 10000 f + 4 de 5000 f ; tirage **simultané** de 4 billets.
- $C_7^4 = 35$ tirages équiprobables.
- Montants : $M = 20000 + 5000\,k$ avec $k$ = nombre de billets de 10000 f tirés.

| $k$ | 0 | 1 | 2 | 3 |
| --- | --- | --- | --- | --- |
| Montant | 20000 f | 25000 f | 30000 f | 35000 f |
| Nombre de cas | $C_3^0C_4^4 = 1$ | $C_3^1C_4^3 = 12$ | $C_3^2C_4^2 = 18$ | $C_3^3C_4^1 = 4$ |

- $p(M \geqslant 25000) = \dfrac{34}{35} \approx 0{,}971$ (complémentaire : $1 - \frac{1}{35}$).
- $p(M = 30000) = \dfrac{18}{35} \approx 0{,}514$ (c'est le prix du vélo).

## Exercice 4 — les constantes de $f(x) = e^{x-1} - x + 1$

- $D_f = \mathbb{R}$ ; $\lim\limits_{x \to -\infty} f = +\infty$ et $\lim\limits_{x \to +\infty} f = +\infty$.
- Asymptote oblique en $-\infty$ : $\boxed{y = -x + 1}$, car $f(x) - (-x+1) = e^{x-1} \to 0$.
- $(C_f)$ est **toujours strictement au-dessus** de $(D)$ : $e^{x-1} > 0$ partout.
- $f'(x) = e^{x-1} - 1$ : négatif si $x < 1$, nul en $x = 1$, positif si $x > 1$.
- **Minimum** : $f(1) = 1$ ; décroissante sur $]-\infty\,;1[$, croissante sur $]1\,;+\infty[$.
- $\displaystyle\lim_{x \to +\infty} \frac{f(x)}{x} = +\infty$ (l'exponentielle domine).
- Primitive : $F(x) = e^{x-1} - \frac{1}{2}x^2 + x$ ; $\displaystyle\int_0^2 f = e - \frac{1}{e} \approx 2{,}35\ \text{cm}^2$.

## Erreurs classiques

- Oublier $u_n = u_1 + (n-1)r$ et écrire $u_n = u_0 + nr$ alors qu'on te demande une expression en $u_1$.
- Dans l'exercice 3, compter les tirages **ordonnés** : ici les 4 billets sont tirés **simultanément**, on utilise donc $C_7^4$ et non $A_7^4$.
- Proposer le montant 40000 f : impossible, il n'y a que **3** billets de 10000 f.
- Calculer $f'(x) = e^{x-1} - 1$ puis dire « $f$ est décroissante partout » : le signe change en $x = 1$.
- Oublier que $f(x) - (-x+1) = e^{x-1}$ : c'est la ligne qui sert à la fois à l'asymptote **et** à la position de la courbe.
- Écrire $\int_0^2 f = F(0) - F(2)$ : l'ordre est $F(2) - F(0)$.
