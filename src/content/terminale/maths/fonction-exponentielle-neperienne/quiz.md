---
titre: Quiz — Fonction exponentielle népérienne
demo: false
---

## Question

Quelle est la valeur de $\dfrac{e^4}{e}$ ?

- [ ] $e^5$
- [ ] $e^4$
- [ ] $e$
- [x] $e^3$

> Au quotient, on **soustrait** les exposants : $\dfrac{e^4}{e^1} = e^{4-1} = e^3$.

## Question

Quelle est la limite de $e^x$ quand $x \to -\infty$ ?

- [x] $0$
- [ ] $+\infty$
- [ ] $1$
- [ ] La limite n'existe pas

> Quand $x$ devient très négatif, $e^x = \dfrac{1}{e^{|x|}}$ a un dénominateur qui diverge : la fraction tend vers $0$. La courbe a pour asymptote la droite $y = 0$ en $-\infty$, mais $e^x$ reste strictement positif.

## Question

Résoudre $e^{3x - 1} = e^2$.

- [x] $x = 1$
- [ ] $x = \dfrac{1}{3}$
- [ ] $x = \dfrac{2}{3}$
- [ ] Aucune solution

> L'exponentielle est strictement croissante : $e^{u} = e^{v} \iff u = v$. Donc $3x - 1 = 2$, soit $3x = 3$ et $x = 1$.

## Question

Comment dériver $f(x) = x^2 e^x$ ?

- [ ] $f'(x) = 2x\, e^x$
- [ ] $f'(x) = x^2 e^x + 2x$
- [ ] $f'(x) = 2x\, e^x + x^2$
- [x] $f'(x) = (x^2 + 2x)\, e^x$

> Règle du produit avec $u = x^2$ et $v = e^x$ : $f'(x) = u'v + uv' = 2x\, e^x + x^2 e^x = (x^2 + 2x)\, e^x$. On factorise toujours par $e^x$, qui est positif.

## Question

Que vaut $e^{2} \times e^{3}$ ?

- [ ] $e^{6}$
- [x] $e^{5}$
- [ ] $e^{-1}$
- [ ] $2e^{5}$

> $e^{a}\,e^{b} = e^{a + b}$.

## Question

Que vaut $\left(e^{x}\right)^{3}$ ?

- [ ] $e^{x + 3}$
- [x] $e^{3x}$
- [ ] $3e^{x}$
- [ ] $e^{x^3}$

> $(e^{a})^{b} = e^{ab}$.

## Question

Quelle est la solution de $e^{x} = 5$ ?

- [ ] $x = 5$
- [x] $x = \ln 5$
- [ ] $x = e^{5}$
- [ ] Il n'y en a pas

> La fonction $\ln$ est la réciproque de l'exponentielle.

## Question

Combien de solutions possède l'équation $e^{x} = -2$ ?

- [ ] Une
- [x] Aucune, car $e^{x} > 0$ pour tout $x$
- [ ] Deux
- [ ] Une infinité

> L'exponentielle ne prend que des valeurs strictement positives.

## Question

Quelles sont les solutions de $e^{2x} > e^{x + 1}$ ?

- [ ] $x < 1$
- [x] $x > 1$
- [ ] $x > -1$
- [ ] Tous les réels

> La fonction exponentielle est strictement croissante : $2x > x + 1$.

## Question

Quelle est la limite de $\dfrac{e^{x}}{x}$ quand $x \to +\infty$ ?

- [ ] $0$
- [ ] $1$
- [x] $+\infty$
- [ ] $e$

> L'exponentielle l'emporte sur toute puissance de $x$.

## Question

Quelle est la limite de $x\,e^{x}$ quand $x \to -\infty$ ?

- [ ] $-\infty$
- [x] $0$
- [ ] $+\infty$
- [ ] $-1$

> C'est une limite de croissances comparées.

## Question

Quelle est la dérivée de $f(x) = e^{x^2}$ ?

- [ ] $e^{x^2}$
- [x] $2x\,e^{x^2}$
- [ ] $x^2\,e^{x^2 - 1}$
- [ ] $e^{2x}$

> $(e^{u})' = u'\,e^{u}$.

## Question

Quelle est l'équation de la tangente à la courbe de l'exponentielle au point d'abscisse $0$ ?

- [ ] $y = x$
- [x] $y = x + 1$
- [ ] $y = e\,x$
- [ ] $y = 1$

> $f(0) = 1$ et $f'(0) = 1$.

## Question

Quelles sont les solutions de $e^{2x} - 3e^{x} + 2 = 0$ ?

- [ ] $x = 1$ et $x = 2$
- [x] $x = 0$ et $x = \ln 2$
- [ ] $x = \ln 3$
- [ ] Il n'y en a pas

> On pose $X = e^{x}$ : $X^2 - 3X + 2 = 0$ donne $X = 1$ ou $X = 2$.

## Question

Que vaut $e^{\ln 7}$ ?

- [ ] $\ln 7$
- [x] $7$
- [ ] $e^{7}$
- [ ] $1$

> $e^{\ln a} = a$ pour $a > 0$.

## Question

Quelle est une primitive de $x \mapsto e^{3x}$ ?

- [ ] $3e^{3x}$
- [x] $\dfrac{1}{3}e^{3x}$
- [ ] $e^{3x}$
- [ ] $\dfrac{1}{3}e^{x}$

> En dérivant $\dfrac{1}{3}e^{3x}$, on retrouve $e^{3x}$.

## Question

Que vaut $\lim\limits_{x \to 0} \dfrac{e^x - 1}{x}$ ?

- [ ] $0$
- [x] $1$
- [ ] $e$
- [ ] $+\infty$

> C'est le nombre dérivé de $\exp$ en $0$ : $e^0 = 1$.

## Question

Quelles sont les solutions de $e^{3x - 1} = 5$ ?

- [ ] $x = 2$
- [x] $x = \dfrac{1 + \ln 5}{3}$
- [ ] $x = \dfrac{\ln 5}{3}$
- [ ] Il n'y en a pas

> $3x - 1 = \ln 5$, donc $3x = 1 + \ln 5$.

## Question

Par quelle transformation passe-t-on de la courbe de $x \mapsto e^x$ à celle de $x \mapsto e^{-x}$ ?

- [ ] La symétrie par rapport à l'axe des abscisses
- [x] La symétrie par rapport à l'axe des ordonnées
- [ ] La symétrie par rapport à l'origine
- [ ] La symétrie par rapport à la droite $y = x$

> Le point $(x\,;\,e^x)$ a pour symétrique $(-x\,;\,e^x)$, qui est sur la courbe de $x \mapsto e^{-x}$. La symétrie par rapport à $y = x$ échange les courbes de $\exp$ et de $\ln$.

## Question

Quelles sont les fonctions $f$ dérivables sur $\mathbb{R}$ telles que $f' = f$ ?

- [ ] Seulement $x \mapsto e^x$
- [x] Les fonctions $x \mapsto k\,e^x$, $k \in \mathbb{R}$
- [ ] Les fonctions $x \mapsto e^x + k$
- [ ] Les fonctions $x \mapsto e^{kx}$

> $(ke^x)' = ke^x$ ; la condition $f(0) = 1$ impose $k = 1$.
