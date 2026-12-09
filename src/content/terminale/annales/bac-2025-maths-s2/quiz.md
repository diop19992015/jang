---
titre: Quiz — BAC 2025 Mathématiques (S2, S4, S5)
demo: false
---

## Question

Soit $S$ la similitude plane directe définie par $h(z) = \left(-\dfrac{1}{2} + \dfrac{1}{2}i\right)z - \dfrac{1}{2} + \dfrac{7}{2}i$. Quels sont son rapport $k$ et son angle $\theta$ ?

- [ ] $k = \dfrac{\sqrt{2}}{2}$ et $\theta = \dfrac{\pi}{4}$
- [x] $k = \dfrac{\sqrt{2}}{2}$ et $\theta = \dfrac{3\pi}{4}$
- [ ] $k = \dfrac{1}{2}$ et $\theta = \dfrac{3\pi}{4}$
- [ ] $k = 1$ et $\theta = -\dfrac{\pi}{4}$

> Le rapport est le module du coefficient directeur : $|a| = \left|-\dfrac{1}{2} + \dfrac{1}{2}i\right| = \sqrt{\dfrac{1}{4} + \dfrac{1}{4}} = \dfrac{\sqrt{2}}{2}$. L'angle est l'argument de $a$, qui est du deuxième quadrant : $\arg(a) = \dfrac{3\pi}{4}$. Les autres réponses confondent module et argument, ou placent $a$ dans le mauvais quadrant.

## Question

L'usine fabrique des téléphones dont 2 % sont défectueux. Quelle inéquation doit-on résoudre pour trouver le plus petit nombre $n$ donnant au moins 99,9 % de chances d'obtenir au moins un défectueux ?

- [ ] $\left(\dfrac{49}{50}\right)^{n} \geqslant 0{,}999$
- [ ] $1 - \left(\dfrac{1}{50}\right)^{n} \geqslant 0{,}999$
- [x] $1 - \left(\dfrac{49}{50}\right)^{n} \geqslant 0{,}999$
- [ ] $\left(\dfrac{1}{50}\right)^{n} \geqslant 0{,}999$

> « Au moins un défectueux » est le complément de « aucun défectueux », c'est-à-dire $1 - p^n$ avec $p = \dfrac{49}{50}$ la probabilité de tirer un téléphone bon. On obtient alors $n \geqslant \dfrac{\ln 0{,}001}{\ln(49/50)}$, soit $n = 342$. Les autres propositions oublient le complément ou utilisent la mauvaise probabilité.

## Question

Pour $x \geqslant 1$, la fonction du problème est $f(x) = e^{-x + 1}\ln x$. Que vaut sa dérivée sur $]1\,;\;+\infty[$ ?

- [ ] $f'(x) = -e^{-x + 1}\ln x$
- [ ] $f'(x) = \dfrac{e^{-x + 1}}{x}$
- [x] $f'(x) = \dfrac{g(x)e^{-x + 1}}{x}$ avec $g(x) = 1 - x\ln x$
- [ ] $f'(x) = e^{-x + 1}\left(\ln x + \dfrac{1}{x}\right)$

> On dérive un produit : $f'(x) = -e^{-x + 1}\ln x + e^{-x + 1}\dfrac{1}{x} = \left(-\ln x + \dfrac{1}{x}\right)e^{-x + 1} = \dfrac{1 - x\ln x}{x}e^{-x + 1}$. Le numérateur $1 - x\ln x$ est précisément la fonction $g$ de la partie A, d'où l'intérêt du sujet. Les autres réponses dérivent mal le produit ou oublient un facteur.

## Question

Dans le problème, l'aire $\mathcal{A}(\xi)$ de la partie du plan comprise entre l'axe des abscisses, $x = -1$, l'axe des ordonnées et $(C_f)$ se calcule avec l'unité graphique de 2 cm. Que vaut-elle ?

- [ ] $\mathcal{A}(\xi) = (8\ln 2 - 3)\text{ cm}^2$, soit environ $0{,}64\text{ cm}^2$
- [ ] $\mathcal{A}(\xi) = (2\ln 2 - 0{,}75)\text{ cm}^2$, soit environ $0{,}64\text{ cm}^2$
- [x] $\mathcal{A}(\xi) = (8\ln 2 - 3)\text{ cm}^2$, soit environ $2{,}55\text{ cm}^2$
- [ ] $\mathcal{A}(\xi) = 4\ln 2\text{ cm}^2$, soit environ $2{,}77\text{ cm}^2$

> L'intégration par parties donne $\displaystyle\int_{-1}^{0}(-x + 1)\ln(-x + 1)\,dx = 2\ln 2 - 0{,}75$, mais il faut encore multiplier par l'unité d'aire $u.a = 2 \times 2 = 4\text{ cm}^2$ : on obtient $8\ln 2 - 3 \approx 2{,}55\text{ cm}^2$. La première option oublie le facteur 4, la deuxième oublie de convertir en $\text{cm}^2$, la dernière est un produit faux.
