# Repères et méthodes — BAC 2023 Mathématiques (série L)

> Formules du programme mobilisées par le sujet, barème et méthodes de résolution.

## 1. Grille de l'épreuve

| Partie | Barème | Ce qui est noté |
| --- | --- | --- |
| Exercice 1 | **4,5 points** | Rappels exacts : définitions, termes généraux, formules de probabilité |
| Exercice 2 | **3,5 points** | Calculs directs, récurrence justifiée, nature puis terme général |
| Exercice 3 | **6 points** | Enumération des montants, combinaisons, probabilités réduites |
| Exercice 4 | **6 points** | Définition, limites, asymptote, signe de $f'$, variations, tracé, primitive et aire |

Durée : **3 heures** ; coefficient **2** ; calculatrice autorisée (sans affichage de formules ni de courbes).

## 2. Formules du sujet

Suites :

$$
u_{n+1} = u_n + r \;\Longrightarrow\; u_n = u_1 + (n-1)\,r
$$

$$
v_{n+1} = q\,v_n \;\Longrightarrow\; v_n = v_0 \times q^{\,n}
$$

Tirage simultané (exercice 3) :

$$
C_n^p = \frac{n!}{p!\,(n-p)!}, \qquad C_7^4 = 35
$$

$$
p(A) = \frac{N(A)}{N(\Omega)}, \qquad p(\overline{A}) = 1 - p(A)
$$

Dérivée et exponentielle (exercice 4) :

$$
\left(e^{x-1}\right)' = e^{x-1}, \qquad (x-1)' = 1
$$

$$
f'(x) = e^{x-1} - 1
$$

Limite du quotient (croissance comparée) :

$$
\lim_{x \to +\infty} \frac{e^{x-1}}{x} = +\infty
$$

Aire et primitive :

$$
\int_a^b f(x)\,\mathrm{d}x = \Big[F(x)\Big]_a^b = F(b) - F(a)
$$

## 3. Méthodes pas à pas

### Transformer $u_{n+1} = \frac{1}{3}u_n + 2$ en suite géométrique

1. Chercher le point fixe : $u = \frac{1}{3}u + 2 \iff u = 3$.
2. Poser $v_n = u_n - 3$.
3. Montrer $v_{n+1} = \frac{1}{3}v_n$ → nature **géométrique**.
4. Écrire $v_n = v_0 q^n$, puis revenir à $u_n = v_n + 3$.

### Résoudre un problème de tirage simultané

1. Compter le nombre total d'issues : $C_n^p$ (les 4 billets sont tirés **en même temps**, l'ordre n'a pas d'intérêt).
2. Classer les issues par un paramètre (ici $k$ = nombre de billets de 10000 f).
3. Écrire $N(A)$ avec des produits de combinaisons : $C_3^k \times C_4^{4-k}$.
4. Calculer $p(A) = N(A)/35$ ; utiliser le complémentaire quand c'est plus court.

### Mener l'étude d'une fonction (exercice 4)

$$
D_f \;\to\; \text{limites} \;\to\; \text{asymptotes} \;\to\; f' \text{ et son signe} \;\to\; \text{variations} \;\to\; \text{tracé} \;\to\; \text{primitive et aire}
$$

Points de vigilance de $f(x) = e^{x-1} - x + 1$ :

- l'écart avec $y = -x + 1$ vaut **exactement** $e^{x-1}$ : il sert deux fois (asymptote + position) ;
- $f'(x) = e^{x-1} - 1$ s'annule en $x = 1$ seulement ;
- en $+\infty$, $\dfrac{f(x)}{x} \to +\infty$ : **pas** d'asymptote oblique par l'origine.

## 4. Conventions et barème

- Les définitions de l'exercice 1 doivent être **rappelées avec les quantificateurs** ($\forall n \in \mathbb{N}$) : un raccourci « $u_{n+1} = u_n + r$ » seul n'est pas une définition complète.
- Dans un problème de probabilités : donner l'univers, justifier l'équiprobabilité, écrire la formule utilisée.
- L'asymptote se montre par un **calcul de limite d'écart** ; affirmer sans calcul ne rapporte rien.
- L'aire se calcule **toujours** avec une primitive : $\int_0^2 f = F(2) - F(0) = e - \frac{1}{e} \approx 2{,}35\ \text{cm}^2$.

## 5. Repère de contrôle rapide

| Manipulation | Résultat attendu |
| --- | --- |
| $u_0 = 9$, $u_{n+1} = \frac{1}{3}u_n + 2$ | $u_1 = 5$, $u_2 = \frac{11}{3}$ |
| $v_n = u_n - 3$ | suite géométrique de raison $\frac{1}{3}$, $v_n = 6\left(\frac{1}{3}\right)^n$ |
| 4 billets tirés parmi 7 | $C_7^4 = 35$ |
| $p(M \geqslant 25000)$ | $\frac{34}{35} \approx 0{,}971$ |
| $p(M = 30000)$ | $\frac{18}{35} \approx 0{,}514$ |
| $f(x) - (-x+1)$ | $e^{x-1} > 0$ : courbe au-dessus de $(D)$ |
| $f'(x) = 0$ | $x = 1$, minimum $f(1) = 1$ |
| $\int_0^2 f(x)\,\mathrm{d}x$ | $e - \frac{1}{e} \approx 2{,}35$ |
