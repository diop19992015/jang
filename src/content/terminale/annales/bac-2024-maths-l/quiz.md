---
titre: Quiz — BAC 2024 Mathématiques (série L)
demo: false
---

## Question

Les fonctions f et g sont définies par $f(x) = \sqrt{x^2 - 9}$ et $g(x) = \dfrac{x+3}{x-1}$. Que vaut $(g \circ f)(3)$ ?

- [ ] $4$
- [ ] $0$
- [ ] $-1$
- [x] $-3$

> On calcule dans l'ordre : $f(3) = \sqrt{9-9} = 0$, puis $g(0) = \dfrac{0+3}{0-1} = -3$. $(g \circ f)(2)$ n'existe pas car $2 \notin D_f$ (il faut $|x| \geqslant 3$), et $(f \circ g)(3) = f(3) = 0 \neq -3$.

## Question

La fonction f est définie par $f(x) = \dfrac{e^x}{1+e^x}$. Quelle affirmation est correcte ?

- [ ] Sa dérivée est $f'(x) = \dfrac{1}{(1+e^x)^2}$
- [ ] f est définie dans $\mathbb{R} \setminus \{-1\}$
- [ ] f ne possède aucune primitive sur $\mathbb{R}$
- [x] Une primitive de f sur $\mathbb{R}$ est $F(x) = \ln(1+e^x)$

> $(\ln(1+e^x))' = \dfrac{e^x}{1+e^x} = f(x)$ : la primitive est donc bien $F(x) = \ln(1+e^x)$. La vraie dérivée est $f'(x) = \dfrac{e^x}{(1+e^x)^2}$, et $1+e^x$ ne s'annule jamais : f est définie sur tout $\mathbb{R}$.

## Question

Une radio perd 20 % de ses auditeurs chaque année et en accueille 4000 de nouveaux, avec $U_0 = 5000$. Quelle récurrence décrit $U_n$ ?

- [x] $U_{n+1} = 0{,}8U_n + 4000$
- [ ] $U_{n+1} = 0{,}2U_n + 4000$
- [ ] $U_{n+1} = 0{,}8U_n + 5000$
- [ ] $U_{n+1} = 0{,}8U_n - 4000$

> « Perdre 20 % » signifie conserver 80 % de l'année précédente, soit $0{,}8U_n$ ; on ajoute ensuite les 4000 nouveaux auditeurs. Le terme constant est bien 4000 (et non 5000, qui est la valeur initiale $U_0$).

## Question

On tire successivement et sans remise 3 jetons d'une caisse de 6 jetons (1 vert, 2 jaunes, 3 rouges). Quelle est la probabilité de 3 couleurs différentes ?

- [ ] $\dfrac{1}{20}$
- [ ] $\dfrac{1}{2}$
- [x] $\dfrac{3}{10}$
- [ ] $\dfrac{1}{10}$

> Le dénominateur est le nombre de tirages ordonnés $A_6^3 = 120$ ; les cas favorables sont les 6 ordres des couleurs fois $1 \times 2 \times 3 = 6$ affectations, soit $36/120 = 3/10$. De même, $\dfrac{C_1^1 C_2^1 C_3^1}{C_6^3} = \dfrac{6}{20} = \dfrac{3}{10}$. La réponse $1/20$ oublie de compter les ordres.
