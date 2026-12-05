---
titre: Quiz — Plan d’étude d’une fonction
demo: false
---

## Question

Quel est l’ensemble de définition de $f(x) = \dfrac{\sqrt{x - 2}}{x - 5}$ ?

- [ ] $\mathbb{R} \setminus \{2\,;\,5\}$
- [x] $[2\,;\,5[ \ \cup \ ]5\,;\,+\infty[$
- [ ] $]2\,;\,+\infty[$
- [ ] $[2\,;\,5]$

> La racine impose $x - 2 \geq 0$, soit $x \geq 2$ ; le dénominateur impose $x \neq 5$. En croisant : $x \geq 2$ et $x \neq 5$, donc $D_f = [2\,;\,5[ \cup \,]5\,;\,+\infty[$. Le point $2$ est inclus (la racine s’annule, ce qui est autorisé).

## Question

$\lim_{x \to 3^+} \dfrac{2}{x - 3}$ et $\lim_{x \to 3^-} \dfrac{2}{x - 3}$ valent :

- [x] $+\infty$ à droite et $-\infty$ à gauche
- [ ] $-\infty$ à droite et $+\infty$ à gauche
- [ ] $0$ des deux côtés
- [ ] Les deux limites valent $+\infty$

> Pour $x$ légèrement supérieur à $3$, $x - 3 > 0$ et petit : $\dfrac{2}{x - 3}$ est un très grand positif, donc $+\infty$. Pour $x$ légèrement inférieur à $3$, $x - 3 < 0$ : $\dfrac{2}{x - 3}$ est un très grand négatif, donc $-\infty$.

## Question

Une fonction vérifie $\lim_{x \to +\infty} f(x) = 2$ et $\lim_{x \to 1^-} f(x) = +\infty$. Que peut-on en déduire ?

- [ ] $f$ est continue sur $\mathbb{R}$
- [ ] $f$ admet un maximum en $1$
- [x] La droite $y = 2$ est une asymptote horizontale et $x = 1$ est une asymptote verticale
- [ ] $f$ n’est définie nulle part

> Une limite finie $\ell$ à l’infini donne une asymptote horizontale $y = \ell$ ; une limite infinie en un point donne une asymptote verticale en ce point. Donc $y = 2$ (horizontale) et $x = 1$ (verticale).

## Question

Sur le tableau de variations, $f$ croît de $-\infty$ à son maximum $4$ (en $x = 2$), puis décroît vers la limite $1$ quand $x \to +\infty$. Combien de solutions a l’équation $f(x) = 0$ ?

- [ ] Aucune
- [x] Une seule
- [ ] Exactement deux
- [ ] Trois

> La branche croissante part de $-\infty$ et atteint $4$ : elle traverse donc l’axe des abscisses **une fois** (théorème des valeurs intermédiaires). La branche décroissante, elle, descend de $4$ vers $1$ et reste toujours strictement au-dessus de $1 > 0$ : elle ne s’annule jamais. Total : **une seule solution**, située avant $x = 2$.
