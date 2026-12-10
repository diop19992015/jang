---
titre: Quiz — BAC 2023 Mathématiques (série L)
demo: false
---

## Question

Soit $(u_n)$ la suite définie par $u_0 = 9$ et $u_{n+1} = \dfrac{1}{3}u_n + 2$, et $v_n = u_n - 3$. Quelle est la nature de la suite $(v_n)$ ?

- [ ] Suite arithmétique de raison $\dfrac{1}{3}$
- [x] Suite géométrique de raison $\dfrac{1}{3}$
- [ ] Suite géométrique de raison $3$
- [ ] Suite constante égale à $6$

> $v_{n+1} = u_{n+1} - 3 = \dfrac{1}{3}u_n + 2 - 3 = \dfrac{1}{3}(u_n - 3) = \dfrac{1}{3}v_n$ : c'est bien la relation de géométrique $v_{n+1} = q v_n$ avec $q = \frac{1}{3}$, d'où $v_n = v_0 q^n = 6\left(\frac{1}{3}\right)^n$. Ce n'est pas arithmétique (la raison ne se soustrait pas) ni constant.

## Question

Aminata tire simultanément 4 billets parmi 7 (3 de 10000 f et 4 de 5000 f). Quelle est la probabilité d'obtenir un montant supérieur ou égal à 25000 f ?

- [x] $\dfrac{34}{35}$, soit environ $0{,}97$
- [ ] $\dfrac{18}{35}$, soit environ $0{,}51$
- [ ] $\dfrac{12}{35}$
- [ ] $\dfrac{1}{35}$

> Le nombre total de tirages est $C_7^4 = 35$. Le seul montant interdit est 20000 f ($k = 0$, soit $C_3^0C_4^4 = 1$ cas), donc $p = 1 - \frac{1}{35} = \frac{34}{35} \approx 0{,}97$. Le montant 40000 f est impossible (il n'y a que 3 billets de 10000 f), et $\frac{12}{35}$ correspond à 25000 f seul.

## Question

La fonction f est définie par $f(x) = e^{x-1} - x + 1$. Quelle affirmation est correcte ?

- [x] $f'(x) = e^{x-1} - 1$, négatif sur $]-\infty\,;1[$ et positif sur $]1\,;+\infty[$
- [ ] $f'(x) = e^{x-1} + 1$ et f est croissante sur $\mathbb{R}$
- [ ] $f'(x) = e^{x} - 1$ et f admet un maximum en $x = 1$
- [ ] f ne possède aucune primitive sur $\mathbb{R}$

> $f'(x) = e^{x-1} - 1$ (la dérivée de $-x + 1$ vaut $-1$). $f'(x) = 0 \iff e^{x-1} = 1 \iff x = 1$ ; comme $e^{x-1}$ croît, $f'$ est négatif avant 1 et positif après : f décroît puis croît, donc elle admet un **minimum** en $x = 1$ ($f(1) = 1$). Et $F(x) = e^{x-1} - \frac{1}{2}x^2 + x$ est bien une primitive de f.

## Question

Soit $(C_f)$ la courbe de $f(x) = e^{x-1} - x + 1$. Quelle droite est asymptote à $(C_f)$ en $-\infty$ ?

- [ ] $y = x + 1$
- [ ] $y = -x - 1$
- [ ] $y = -x$
- [x] $y = -x + 1$

> $f(x) - (-x + 1) = e^{x-1} - x + 1 + x - 1 = e^{x-1}$, qui tend vers $0$ quand $x \to -\infty$ : l'écart entre la courbe et la droite $y = -x + 1$ s'annule, donc $(D)$ est bien l'asymptote. De plus $e^{x-1} > 0$ montre que la courbe reste au-dessus de cette droite.
