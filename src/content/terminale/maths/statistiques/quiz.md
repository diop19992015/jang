---
titre: Quiz — Statistiques
demo: false
---

## Question

Pour la série $x = 2\,;\,4\,;\,6$, que vaut $S_{xx} = \sum (x_i - \bar{x})^2$ ?

- [x] $8$
- [ ] $4$
- [ ] $56$
- [ ] $2$

> $\bar{x} = \dfrac{2+4+6}{3} = 4$, donc $S_{xx} = (2-4)^2 + (4-4)^2 + (6-4)^2 = 4 + 0 + 4 = 8$. La valeur $56$ correspond à $\sum x_i^2$ : ce n'est pas la bonne formule, il faut centrer par rapport à la moyenne.

## Question

Les couples $(0\,;\,2)$, $(1\,;\,4)$, $(2\,;\,6)$ sont parfaitement alignés. Quelle est leur droite d'ajustement ?

- [x] $\hat{y} = 2 + 2x$
- [ ] $\hat{y} = 1 + 2x$
- [ ] $\hat{y} = 2x$
- [ ] $\hat{y} = 2 + x$

> $\bar{x} = 1$, $\bar{y} = 4$, $S_{xx} = 1+0+1 = 2$, $S_{xy} = (-1)(-2) + 0 + (1)(2) = 4$. Donc $b = \dfrac{4}{2} = 2$ et $a = 4 - 2 \times 1 = 2$, soit $\hat{y} = 2 + 2x$ (qui vérifie bien chaque point).

## Question

Un coefficient de corrélation vaut $r_{xy} = -0{,}94$. Que faut-il en dire ?

- [x] Corrélation linéaire négative forte : les points sont alignés le long d'une droite décroissante.
- [ ] Corrélation linéaire positive faible.
- [ ] $X$ provoque une diminution de $Y$ dans $94\,\%$ des cas.
- [ ] La droite de régression a pour coefficient directeur $0{,}94$.

> $r_{xy} < 0$ : relation **négative** ($Y$ diminue quand $X$ augmente) ; $|r_{xy}| = 0{,}94$ proche de $1$ : **forte**. On ne parle jamais de causalité (« provoque ») et le coefficient directeur est $b$, qui a le signe de $r_{xy}$, pas sa valeur.

## Question

On sait que $S_{xy} = 12$, $S_{xx} = 4$, $\bar{x} = 2$ et $\bar{y} = 5$. Quelle est l'équation de la droite de régression de $Y$ en $X$ ?

- [x] $\hat{y} = 3x - 1$
- [ ] $\hat{y} = 3x + 1$
- [ ] $\hat{y} = 4x - 3$
- [ ] $\hat{y} = \dfrac{1}{3}x + 1$

> $b = \dfrac{S_{xy}}{S_{xx}} = \dfrac{12}{4} = 3$, puis $a = \bar{y} - b\bar{x} = 5 - 3 \times 2 = -1$. Donc $\hat{y} = 3x - 1$. Attention à toujours calculer $b$ avant $a$.
