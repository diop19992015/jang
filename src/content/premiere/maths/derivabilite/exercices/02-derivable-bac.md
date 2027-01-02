---
titre: Sujet type BAC — Nombre dérivé et étude d’un quotient
difficulte: 3
type: bac
indices:
  - Pour $f'(0)$ avec la définition, réduis au même dénominateur puis simplifie par $h$.
  - Pour vérifier, écris $f$ sous la forme $2 - \dfrac{3}{x + 2}$ : c’est plus simple à dériver.
  - Pour la tangente en $a = -1$, calcule d’abord $f(-1)$ et $f'(-1)$.
---

## Énoncé

Soit $f$ la fonction définie sur $]-2\,;\,+\infty[$ par
$$
f(x) = \frac{2x + 1}{x + 2}.
$$

**Partie A — Nombre dérivé**

1. Calculer $\dfrac{f(0 + h) - f(0)}{h}$ pour $h \neq 0$, $h > -2$.
2. En déduire $f'(0)$.

**Partie B — Fonction dérivée**

3. Déterminer $f'(x)$ pour tout $x \in D_f$, en utilisant la formule du quotient.
4. Vérifier votre résultat en écrivant $f(x) = 2 - \dfrac{3}{x + 2}$.

**Partie C — Tangente**

5. Déterminer l’équation de la tangente $T$ à la courbe de $f$ au point d’abscisse $-1$.

**Partie D — Interprétation**

6. $f'(x)$ ne s’annule jamais. Que peut-on en conclure sur les variations de $f$ sur $]-2\,;\,+\infty[$ ? Justifier.

## Solution

**Partie A**

**1.** Calculons $f(0) = \dfrac{1}{2}$ et, pour $h > -2$,
$$
f(h) = \frac{2h + 1}{h + 2}.
$$
Donc
$$
\frac{f(h) - f(0)}{h} = \frac{\dfrac{2h + 1}{h + 2} - \dfrac{1}{2}}{h} = \frac{\dfrac{2(2h + 1) - (h + 2)}{2(h + 2)}}{h} = \frac{4h + 2 - h - 2}{2h(h + 2)} = \frac{3h}{2h(h + 2)}.
$$
En simplifiant par $h \neq 0$ :
$$
\frac{f(h) - f(0)}{h} = \frac{3}{2(h + 2)}.
$$

*(1 point)*

**2.** Quand $h \to 0$ :
$$
\lim_{h \to 0} \frac{3}{2(h + 2)} = \frac{3}{4}.
$$

$$
\boxed{f'(0) = \frac{3}{4}}
$$

*(1 point)*

**Partie B**

**3.** Avec $u(x) = 2x + 1$ et $v(x) = x + 2$ : $u'(x) = 2$, $v'(x) = 1$. Pour tout $x \in D_f$ :
$$
f'(x) = \frac{u'v - uv'}{v^2} = \frac{2(x + 2) - (2x + 1) \times 1}{(x + 2)^2} = \frac{2x + 4 - 2x - 1}{(x + 2)^2} = \frac{3}{(x + 2)^2}.
$$

$$
\boxed{f'(x) = \frac{3}{(x + 2)^2}}
$$

*(1 point)*

**4.** Écrivons $f$ sous forme de somme :
$$
f(x) = \frac{2x + 1}{x + 2} = \frac{2(x + 2) - 3}{x + 2} = 2 - \frac{3}{x + 2}.
$$
En dérivant : la constante $2$ a pour dérivée $0$ et, avec $\left(\dfrac{1}{v}\right)' = -\dfrac{v'}{v^2}$ pour $v(x) = x + 2$ :
$$
f'(x) = -3 \times \left(-\frac{1}{(x + 2)^2}\right) = \frac{3}{(x + 2)^2}.
$$

Résultat identique à la question 3 $\checkmark$

*(1 point)*

**Partie C**

**5.** $f(-1) = \dfrac{-2 + 1}{-1 + 2} = \dfrac{-1}{1} = -1$ : le point de tangence est $A(-1\,;\,-1)$.

$$
f'(-1) = \frac{3}{(-1 + 2)^2} = 3.
$$

Équation de $T$ :
$$
y = f'(-1)(x + 1) + f(-1) = 3(x + 1) - 1,
$$
soit
$$
\boxed{T:\ y = 3x + 2}
$$

*(1 point)*

**Partie D**

**6.** Pour tout $x \in \,]-2\,;\,+\infty[$, on a $(x + 2)^2 > 0$ (carré d’un réel non nul), donc
$$
f'(x) = \frac{3}{(x + 2)^2} > 0.
$$

La dérivée est **strictement positive sur tout le domaine** : d’après le théorème des variations, $f$ est **strictement croissante sur $]-2\,;\,+\infty[$**.

Remarque complémentaire : comme $f'(x) \neq 0$ partout, $f$ n’admet aucun extremum local. On peut aussi vérifier le comportement aux bornes :
$$
\lim_{x \to -2^+} f(x) = -\infty \qquad \text{et} \qquad \lim_{x \to +\infty} f(x) = 2,
$$
ce qui donne une asymptote verticale en $x = -2$ et une asymptote horizontale $y = 2$ : $f$ est strictement croissante de $-\infty$ jusqu’à $2$.

*(1 point — 1/2 pour le signe de $f'$, 1/2 pour la conclusion « strictement croissante » avec justification)*

:::methode Ce que le correcteur attend
- Le quotient $\dfrac{f(h) - f(0)}{h}$ **réduit** à une expression sans forme indéterminée, avec la simplification par $h$ justifiée ($h \neq 0$).
- La dérivée obtenue par la **formule du quotient**, vérifiée par une autre méthode (bonus de rigueur).
- La tangente : $f(a)$, $f'(a)$, équation **développée**.
- La conclusion sur les variations appuyée sur le **signe explicite** de $f'(x)$, pas seulement « ça monte ».
:::
