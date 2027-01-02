---
titre: Fonctions polynômes
accroche: Second degré · Troisième degré · Fonctions bicarrées
series: L1a, L1b, L'1, L2, LA, STEG
ordre: 8
duree: 45
demo: false
objectifs:
  - Second degré
  - Troisième degré
  - Fonctions bicarrées
---

## L’essentiel du chapitre

:::formule Parabole (second degré)
$$
f(x) = ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 - \frac{\Delta}{4a}, \qquad \Delta = b^2 - 4ac
$$

Sommet $S\left(-\dfrac{b}{2a}\,;\,-\dfrac{\Delta}{4a}\right)$ : minimum si $a > 0$, maximum si $a < 0$. Axe de symétrie $x = -\dfrac{b}{2a}$.
:::

:::formule Racines et signe
- $\Delta > 0$ : $f(x) = a(x - x_1)(x - x_2)$, deux racines ;
- $\Delta = 0$ : $f(x) = a(x - x_0)^2$, racine double ;
- $\Delta < 0$ : aucune racine, $f$ garde le signe de $a$.

Signe de $ax^2 + bx + c$ : entre les racines, signe **opposé** à celui de $a$ (si $\Delta > 0$).
:::

:::formule Troisième degré
$$
f(x) = ax^3 + bx^2 + cx + d, \qquad f'(x) = 3ax^2 + 2bx + c
$$

- $\Delta' > 0$ pour $f'$ : deux points stationnaires (maximum et minimum) ;
- $\Delta' \leq 0$ : au plus un point stationnaire, $f$ strictement monotone sur $\mathbb{R}$ ;
- limites : $\mp\infty$ selon le signe de $a$ ; $f$ prend **toutes** les valeurs réelles.
:::

:::formule Bicarrée
$$
f(x) = ax^4 + bx^2 + c \quad \text{(paire sur } \mathbb{R}\text{)}
$$

Substitution $t = x^2 \geq 0$ : étudier $g(t) = at^2 + bt + c$ sur $[0\,;\,+\infty[$, puis $x = \pm\sqrt{t}$ pour chaque $t > 0$.
:::

## Méthode express

1. **Identifier la famille** : degré 2 (parabole), degré 3 (trilobe), bicarrée ($t = x^2$).
2. **Second degré** : calculer $\Delta$, les racines, le sommet ; factoriser si $\Delta \geq 0$.
3. **Troisième degré** : $D_f = \mathbb{R}$, dériver, factoriser $f'$ (discriminant $\Delta'$), tableau de variations avec limites $\mp\infty$.
4. **Bicarrée** : poser $t = x^2 \geq 0$, étudier $g(t)$, revenir à $x = \pm\sqrt{t}$, exploiter la parité.
5. **Nombre de solutions** : croiser le tableau avec l’horizontale $y = k$ (signes des extrêmes pour le trilobe).

:::erreur Les erreurs qui coûtent des points
1. Oublier le signe de $a$ dans l’orientation de la parabole ou dans la factorisation.
2. Accepter une racine négative de $t$ dans une bicarrée ($t = x^2 \geq 0$).
3. Donner un seul antécédent $x = \sqrt{t}$ au lieu de $x = \pm\sqrt{t}$.
4. Oublier les limites $\mp\infty$ du trilobe : elles déterminent le nombre de solutions.
5. Négliger la parité d’une bicarrée (perte de temps, tableau incomplet).
:::

## Vocabulaire

- **Parabole** : courbe d’une fonction du second degré.
- **Sommet** : point de tangente horizontale (extrémum) de la parabole.
- **Axe de symétrie** : droite verticale passant par le sommet.
- **Discriminant** $\Delta = b^2 - 4ac$ : nombre de racines réelles.
- **Trilobe** (nom d’usage, non officiel) : allure d’une fonction du troisième degré qui admet deux extremums locaux.
- **Point stationnaire** : point où $f'(x) = 0$.
- **Terme dominant** : monôme de plus haut degré, qui commande les limites.
- **Fonction bicarrée** : polynôme en $x^2$ seulement, donc paire.
- **Substitution $t = x^2$** : méthode d’étude des bicarrées.
