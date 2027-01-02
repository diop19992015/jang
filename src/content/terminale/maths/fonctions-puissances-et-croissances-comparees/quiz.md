---
titre: Quiz — Fonctions puissances et croissances comparées
demo: false
---

## Question

Quel est le sens de variation de $x \mapsto \left(\dfrac{1}{3}\right)^x$ sur $\mathbb{R}$ ?

- [ ] Ni croissante ni décroissante
- [x] Strictement décroissante
- [ ] Strictement croissante
- [ ] Constante

> La base vérifie $0 < \dfrac{1}{3} < 1$ : l'exponentielle est alors strictement **décroissante**. Par exemple $\left(\dfrac{1}{3}\right)^1 = \dfrac{1}{3} > \dfrac{1}{9} = \left(\dfrac{1}{3}\right)^2$.

## Question

Quelle est la valeur de $\log_2 8$ ?

- [ ] $16$
- [ ] $4$
- [ ] $\dfrac{8}{2} = 4$
- [x] $3$

> $\log_2 8 = y$ signifie $2^y = 8$. Comme $2^3 = 8$, on a $y = 3$. Avec le changement de base : $\log_2 8 = \dfrac{\ln 8}{\ln 2} = \dfrac{3 \ln 2}{\ln 2} = 3$.

## Question

Que vaut $\lim\limits_{x \to +\infty} \dfrac{\ln x}{x^2}$ ?

- [x] $0$
- [ ] $+\infty$
- [ ] $1$
- [ ] La limite n'existe pas

> Croissances comparées : le logarithme croît moins vite que toute puissance $x^{\alpha}$ avec $\alpha > 0$. Ici $\alpha = 2$, donc $\dfrac{\ln x}{x^2} \to 0$.

## Question

Résoudre $\left(\dfrac{1}{2}\right)^{x+1} = 8$.

- [ ] $x = 2$
- [ ] Aucune solution
- [x] $x = -4$
- [ ] $x = 3$

> On passe à la base $2$ : $\left(\dfrac{1}{2}\right)^{x+1} = 2^{-(x+1)}$ et $8 = 2^3$. Donc $-(x+1) = 3$, soit $x + 1 = -3$ et $x = -4$. Vérification : $\left(\dfrac{1}{2}\right)^{-3} = 8$. ✓

## Question

Que vaut $2^{3} \times 2^{4}$ ?

- [ ] $2^{12}$
- [x] $2^{7} = 128$
- [ ] $4^{7}$
- [ ] $64$

> $a^{x} \times a^{y} = a^{x + y}$.

## Question

Comment s'écrit $a^{x}$ (avec $a > 0$) à l'aide de l'exponentielle ?

- [ ] $e^{a + x}$
- [x] $e^{x\ln a}$
- [ ] $x\,e^{a}$
- [ ] $e^{a\ln x}$

> C'est la définition de la fonction exponentielle de base $a$.

## Question

Quelle est la dérivée de $x \mapsto 2^{x}$ ?

- [ ] $x\,2^{x - 1}$
- [x] $(\ln 2)\,2^{x}$
- [ ] $2^{x}$
- [ ] $\dfrac{2^{x}}{\ln 2}$

> $(e^{x\ln 2})' = \ln 2 \times e^{x\ln 2}$.

## Question

Que vaut $\log_{10} 1\,000$ ?

- [ ] $2$
- [x] $3$
- [ ] $10$
- [ ] $100$

> $10^{3} = 1\,000$.

## Question

Que vaut $\log_{3} 81$ ?

- [ ] $3$
- [x] $4$
- [ ] $9$
- [ ] $27$

> $3^{4} = 81$.

## Question

Quelle est la solution de $2^{x} = 5$ ?

- [ ] $x = \dfrac{5}{2}$
- [x] $x = \dfrac{\ln 5}{\ln 2}$
- [ ] $x = \ln 5 - \ln 2$
- [ ] $x = 5\ln 2$

> On applique $\ln$ aux deux membres : $x\ln 2 = \ln 5$.

## Question

Quelle est la solution de $\log_{2} x = 5$ ?

- [ ] $x = 10$
- [x] $x = 32$
- [ ] $x = 25$
- [ ] $x = \dfrac{5}{2}$

> $\log_a x = k \iff x = a^{k}$.

## Question

Que vaut $\lim\limits_{x \to +\infty} x^{3}\,e^{-x}$ ?

- [x] $0$
- [ ] $+\infty$
- [ ] $1$
- [ ] $3$

> L'exponentielle l'emporte sur la puissance.

## Question

Que vaut $\lim\limits_{x \to 0^{+}} x\ln x$ ?

- [ ] $-\infty$
- [x] $0$
- [ ] $1$
- [ ] $+\infty$

> C'est une limite de croissances comparées.

## Question

Que vaut $\lim\limits_{x \to +\infty} \dfrac{e^{x}}{x^{100}}$ ?

- [ ] $0$
- [x] $+\infty$
- [ ] $1$
- [ ] $100$

> Même une très grande puissance est dominée par l'exponentielle.

## Question

Laquelle de ces fonctions croît le plus vite en $+\infty$ ?

- [ ] $\ln x$
- [ ] $x^{2}$
- [x] $2^{x}$
- [ ] $\sqrt{x}$

> $\ln x \ll x^{\alpha} \ll a^{x}$ pour $a > 1$.

## Question

Quel est le sens de variation de $x \mapsto \log_{1/2} x$ sur $]0\,;\,+\infty[$ ?

- [ ] Croissante
- [x] Décroissante
- [ ] Constante
- [ ] Croissante puis décroissante

> Sa base est comprise entre $0$ et $1$, comme $x \mapsto (1/2)^{x}$.

## Question

Quelle est la dérivée de $x \mapsto x^{\sqrt{2}}$ sur $]0\,;\,+\infty[$ ?

- [ ] $x^{\sqrt{2}} \ln x$
- [x] $\sqrt{2}\, x^{\sqrt{2} - 1}$
- [ ] $\sqrt{2}\, x^{\sqrt{2}}$
- [ ] $(\sqrt{2} - 1)\, x^{\sqrt{2}}$

> $x^{\alpha} = e^{\alpha \ln x}$ a pour dérivée $\dfrac{\alpha}{x} e^{\alpha \ln x} = \alpha x^{\alpha - 1}$.

## Question

Que vaut $\lim\limits_{x \to +\infty} x^{-0{,}5}$ ?

- [x] $0$
- [ ] $+\infty$
- [ ] $1$
- [ ] $-0{,}5$

> L'exposant est négatif : $x^{-0{,}5} = \dfrac{1}{\sqrt{x}}$ tend vers $0$.

## Question

Quelle est la dérivée de $x \mapsto \log_{10} x$ ?

- [ ] $\dfrac{1}{x}$
- [x] $\dfrac{1}{x \ln 10}$
- [ ] $\dfrac{\ln 10}{x}$
- [ ] $10^x$

> $\log_{10} x = \dfrac{\ln x}{\ln 10}$, et $\ln 10$ est une constante.

## Question

Laquelle de ces affirmations est vraie ?

- [ ] $e^x > x^{10}$ pour tout réel $x > 0$
- [x] $\dfrac{e^x}{x^{10}}$ tend vers $+\infty$ quand $x \to +\infty$
- [ ] $\dfrac{\ln x}{\sqrt{x}}$ tend vers $+\infty$ quand $x \to +\infty$
- [ ] $x \ln x$ tend vers $-\infty$ quand $x \to 0^+$

> Croissances comparées. La première est fausse : pour $x = 10$, $e^{10} \approx 22\,026 < 10^{10}$.
