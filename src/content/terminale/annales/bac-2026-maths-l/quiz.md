---
titre: Quiz — BAC 2026 Mathématiques (série L)
demo: false
---

## Question

Soit $f(x) = \dfrac{\ln x}{x} - \dfrac{2}{x} - x$. Que vaut $\lim_{x \to +\infty} f(x)$ ?

- [x] $-\infty$
- [ ] $+\infty$
- [ ] $0$
- [ ] La limite n'existe pas

> Sur $D_f = \,]0\,;+\infty[$, on a $\dfrac{\ln x}{x} \to 0$ et $\dfrac{2}{x} \to 0$, tandis que $-x \to -\infty$. Donc $f(x) \to 0 - 0 - \infty = -\infty$. La proposition « $+\infty$ » inverse le signe du terme $-x$, et la limite en $-\infty$ n'a aucun sens car $x > 0$.

## Question

Une urne contient 3 boules vertes et 7 boules jaunes. On tire 4 boules **sans remise**. Quelle est la probabilité d'obtenir 2 vertes et 2 jaunes ?

- [ ] $0{,}05$
- [ ] $0{,}2$
- [ ] $\dfrac{63}{105}$
- [x] $0{,}3$

> $P(A) = \dfrac{C_3^2 \times C_7^2}{C_{10}^4} = \dfrac{3 \times 21}{210} = \dfrac{63}{210} = 0{,}3$. Le tirage se fait sans remise, donc au dénominateur $C_{10}^4 = 210$ et non $10^4$ ; $0{,}05$ correspondrait à un tirage avec remise mal compté.

## Question

Au premier jour, une vidéo est vue 500 fois ; chaque jour, le nombre de nouvelles vues augmente de 10 % par rapport à la veille. Combien de vues **au total** après 30 jours ?

- [ ] $v_{30} = 500 \times 1{,}1^{29} \approx 7\,932$
- [x] $S_{30} = 5000 \times (1{,}1^{30} - 1) \approx 82\,247$
- [ ] $500 \times 30 = 15\,000$
- [ ] $500 \times 1{,}1^{30} \approx 8\,725$

> La suite des nouvelles vues est géométrique de raison $q = 1{,}1$ ; le sujet demande le **total cumulé** des 30 jours, donc la somme $S_{30} = 500 \times \dfrac{1{,}1^{30} - 1}{0{,}1} = 5000(1{,}1^{30} - 1) \approx 82\,247$. La première option ne donne que les vues du 30ᵉ jour.

## Question

Quelle est la forme factorisée de $P(x) = x^3 - 7x + 6$ ?

- [ ] $(x - 1)(x - 2)(x - 3)$
- [ ] $(x + 1)(x + 2)(x + 3)$
- [x] $(x - 1)(x - 2)(x + 3)$
- [ ] $(x - 1)(x + 2)(x + 3)$

> $P(1) = 1 - 7 + 6 = 0$, donc $(x-1)$ divise $P$ : $x^3 - 7x + 6 = (x-1)(x^2 + x - 6) = (x-1)(x-2)(x+3)$. Vérification en développant : le terme constant vaut $(-1)(-2)(3) = 6$ ✓ et le coefficient de $x^2$ vaut $-1-2+3 = 0$ ✓. La proposition $(x-1)(x-2)(x-3)$ donnerait $-6$ en 0, et $(x+1)(x+2)(x+3)$ ne s'annule pas en $x = 1$.
