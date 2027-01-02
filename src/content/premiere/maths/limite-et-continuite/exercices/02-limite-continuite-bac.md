---
titre: Sujet type BAC — Limites, continuité et existence de solution
difficulte: 3
type: bac
indices:
  - Rationalise le numérateur en multipliant par $\sqrt{x + 5} + 3$.
  - Pour la continuité en $0$, isole $\sqrt{x + 9} - 3$ en multipliant par le conjugué, puis compare la limite à la valeur $g(0) = k$.
  - Applique le TVI sur $[0\,;\,1]$ en calculant $h(0)$ et $h(1)$ avec leurs signes, puis affine par dichotomie.
---

## Énoncé

Soit $f$ la fonction définie par
$$
f(x) = \frac{\sqrt{x + 5} - 3}{x - 4}, \qquad x > -5,\ x \neq 4.
$$

**Partie A — Limites**

1. Calculer $\lim_{x \to 4} f(x)$.
2. Calculer $\lim_{x \to +\infty} f(x)$ et $\lim_{x \to -5^+} f(x)$.

**Partie B — Continuité et prolongement**

3. Soit $g$ la fonction définie sur $[0\,;\,4[$ par
$$
g(x) = \frac{\sqrt{x + 9} - 3}{x} \ \text{ pour } x \in \,]0\,;\,4[, \qquad g(0) = k \ (k \in \mathbb{R}).
$$
Déterminer $k$ pour que $g$ soit continue en $0$, puis préciser l’ensemble de continuité de $g$.

**Partie C — Existence de solution**

4. Soit $h$ la fonction définie sur $[0\,;\,1]$ par $h(x) = x^3 + 2x - 1$.
   - Justifier la continuité de $h$ sur $[0\,;\,1]$.
   - Montrer que l’équation $h(x) = 0$ admet au moins une solution dans $]0\,;\,1[$.
   - Encadrer cette solution avec une précision de $0{,}1$ par une méthode de dichotomie.

## Solution

**Partie A**

**1.** Pour $x = 4$, on a la forme $\dfrac{0}{0}$ puisque $\sqrt{4 + 5} - 3 = 3 - 3 = 0$. On rationalise le numérateur :
$$
f(x) = \frac{(\sqrt{x + 5} - 3)(\sqrt{x + 5} + 3)}{(x - 4)(\sqrt{x + 5} + 3)} = \frac{(x + 5) - 9}{(x - 4)(\sqrt{x + 5} + 3)} = \frac{x - 4}{(x - 4)(\sqrt{x + 5} + 3)}.
$$

Pour $x \neq 4$, on simplifie par $x - 4$ (licite car $x \to 4$ implique $x \neq 4$) :
$$
f(x) = \frac{1}{\sqrt{x + 5} + 3}.
$$

Donc
$$
\lim_{x \to 4} f(x) = \frac{1}{\sqrt{9} + 3} = \frac{1}{6}.
$$

$$
\boxed{\lim_{x \to 4} f(x) = \frac{1}{6}}
$$

*(2 points)*

**2.** *Limite en $+\infty$ :* on divise numérateur et dénominateur par $x$ (pour $x > 0$, $\sqrt{x} \cdot \sqrt{x} = x$) :
$$
f(x) = \frac{\sqrt{x + 5} - 3}{x - 4} = \frac{\dfrac{\sqrt{x + 5}}{x} - \dfrac{3}{x}}{1 - \dfrac{4}{x}} = \frac{\sqrt{\dfrac{1}{x} + \dfrac{5}{x^2}} - \dfrac{3}{x}}{1 - \dfrac{4}{x}}.
$$

On a utilisé $\dfrac{\sqrt{x + 5}}{x} = \sqrt{\dfrac{x + 5}{x^2}} = \sqrt{\dfrac{1}{x} + \dfrac{5}{x^2}}$ (valable car $x > 0$). Or $\dfrac{1}{x} \to 0$, $\dfrac{5}{x^2} \to 0$, $\dfrac{3}{x} \to 0$ et $\dfrac{4}{x} \to 0$ quand $x \to +\infty$ ; la fonction racine étant continue en $0$, $\sqrt{\dfrac{1}{x} + \dfrac{5}{x^2}} \to 0$. Donc
$$
\lim_{x \to +\infty} f(x) = \frac{0 - 0}{1 - 0} = 0.
$$

*Limite en $-5^+$ :* quand $x \to -5^+$, on a $x + 5 \to 0^+$ donc $\sqrt{x + 5} \to 0$, et $x - 4 \to -9$. Comme le dénominateur tend vers $-9 \neq 0$ :
$$
\lim_{x \to -5^+} f(x) = \frac{0 - 3}{-9} = \frac{1}{3}.
$$

$$
\boxed{\lim_{x \to +\infty} f(x) = 0 \qquad \lim_{x \to -5^+} f(x) = \frac{1}{3}}
$$

*(2 points — 1 point par limite)*

**Partie B**

**3.** Pour $x \in \,]0\,;\,4[$, la forme en $0$ est $\dfrac{0}{0}$. On isole le numérateur avec le conjugué :
$$
\sqrt{x + 9} - 3 = \frac{(\sqrt{x + 9} - 3)(\sqrt{x + 9} + 3)}{\sqrt{x + 9} + 3} = \frac{(x + 9) - 9}{\sqrt{x + 9} + 3} = \frac{x}{\sqrt{x + 9} + 3}.
$$

Donc pour $x \neq 0$ :
$$
g(x) = \frac{1}{x} \cdot \frac{x}{\sqrt{x + 9} + 3} = \frac{1}{\sqrt{x + 9} + 3}.
$$

La fonction racine étant continue en $9$ :
$$
\lim_{x \to 0} g(x) = \frac{1}{\sqrt{9} + 3} = \frac{1}{6}.
$$

La limite existe et est finie : $g$ est **continue en $0$** si et seulement si $g(0)$ est égal à cette limite, c’est-à-dire
$$
\boxed{k = \frac{1}{6}}.
$$

Avec cette valeur, $g$ coïncide avec $x \mapsto \dfrac{1}{\sqrt{x + 9} + 3}$ sur tout $[0\,;\,4[$ : expression continue (composition de fonctions continues) sur cet intervalle, donc **$g$ est continue sur $[0\,;\,4[$**.

*(2 points — 1 point pour le calcul de la limite, 1 point pour $k = \dfrac{1}{6}$ et la conclusion)*

**Partie C**

**4.** *Continuité :* $h(x) = x^3 + 2x - 1$ est un polynôme, donc continue sur $\mathbb{R}$, en particulier sur $[0\,;\,1]$.

*Existence :* calculons les valeurs aux bornes :
$$
h(0) = 0 + 0 - 1 = -1 < 0,
$$
$$
h(1) = 1 + 2 - 1 = 2 > 0.
$$

$h(0)$ et $h(1)$ ont des signes contraires et $h$ est continue sur $[0\,;\,1]$ : d’après le **théorème des valeurs intermédiaires**, il existe $c \in \,]0\,;\,1[$ tel que $h(c) = 0$.

*Dichotomie (précision $0{,}1$) :*

| Itération | $h$ à gauche | $h$ au milieu | $c$ appartient à |
| --- | --- | --- | --- |
| $[0\,;\,1]$ | $h(0) = -1 < 0$ | $h(0{,}5) = 0{,}125 + 1 - 1 = 0{,}125 > 0$ | $]0\,;\,0{,}5[$ |
| $[0\,;\,0{,}5]$ | $h(0) = -1 < 0$ | $h(0{,}25) = 0{,}015625 + 0{,}5 - 1 < 0$ | $]0{,}25\,;\,0{,}5[$ |
| $[0{,}25\,;\,0{,}5]$ | $h(0{,}25) < 0$ | $h(0{,}375) \approx 0{,}0527 + 0{,}75 - 1 = -0{,}197 < 0$ | $]0{,}375\,;\,0{,}5[$ |
| $[0{,}375\,;\,0{,}5]$ | $h(0{,}375) < 0$ | $h(0{,}4375) \approx 0{,}084 + 0{,}875 - 1 < 0$ | $]0{,}4375\,;\,0{,}5[$ |

La largeur finale est $0{,}5 - 0{,}4375 = 0{,}0625 < 0{,}1$ : la précision demandée est atteinte.

De plus, $h'(x) = 3x^2 + 2 > 0$ sur $\mathbb{R}$ : $h$ est strictement croissante, donc la solution est **unique**. Elle vérifie
$$
\boxed{0{,}4375 < c < 0{,}5}
$$
donc $0{,}4 < c < 0{,}5$ : $0{,}4$ est une valeur approchée de $c$ à $0{,}1$ près par défaut (la calculatrice donne $c \approx 0{,}453$).

*(4 points — 1 point continuité, 1 point TVI avec signes, 2 points dichotomie et conclusion)*

:::methode Ce que le correcteur attend
- La rationalisation **écrite** (produit par le conjugué) avant toute conclusion de limite.
- Le passage à l’infini justifié par la division par $x$ ou la comparaison des degrés.
- Pour le prolongement : calcul de $\lim_{x \to 0} g$, puis **égalité explicite** $\lim = g(0)$ pour conclure sur $k$.
- Le TVI cité avec la **continuité** et les **deux valeurs signées**.
- La dichotomie présentée sous forme de tableau d’itérations, avec l’arrêt dès que la largeur devient $< 0{,}1$.
:::
