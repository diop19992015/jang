---
titre: Sujet type BAC — Limites et formes indéterminées
difficulte: 3
type: bac
annee: 2023
indices:
  - Pour $\dfrac{x^2 + 2x - 3}{x - 1}$, factorise le numérateur : le facteur $(x - 1)$ apparaît.
  - Pour les limites à l’infini, compare les degrés ou divise par $x^2$.
  - Pour le $+\infty - +\infty$, mets les deux termes sur le même dénominateur.
---

## Énoncé

On considère la fonction $f$ définie par
$$
f(x) = \frac{x^2 + 2x - 3}{x - 1}, \qquad x \neq 1.
$$

**Partie A — Limite en un point**

1. Factoriser $x^2 + 2x - 3$, puis calculer $\lim\limits_{x \to 1} f(x)$.
2. Calculer $f(2)$ et $f(0{,}99)$, et interpréter.

**Partie B — Limites à l’infini**

3. Calculer $\lim\limits_{x \to +\infty} f(x)$ en divisant par $x$.
4. Calculer $\lim\limits_{x \to -\infty} \dfrac{3x^3 + 2x}{x^3 - 5}$.

**Partie C — Formes indéterminées**

5. Calculer $\lim\limits_{x \to 0} \dfrac{e^x - 1}{x}$.
6. Calculer $\lim\limits_{x \to 0^+} \left(\dfrac{1}{x} - \dfrac{1}{e^x - 1}\right)$.

**Partie D — Application**

7. En déduire l’asymptote oblique de la courbe de $f$ (la droite $y = x + 3$ en est une candidate : vérifier que $f(x) - (x + 3) \to 0$).

## Solution

**Partie A**

**1.** Cherchons deux produits de réels dont la somme vaut $2$ et le produit $-3$ : $3$ et $-1$.
$$
x^2 + 2x - 3 = (x + 3)(x - 1).
$$
Donc, pour $x \neq 1$ :
$$
f(x) = \frac{(x + 3)(x - 1)}{x - 1} = x + 3.
$$
$$
\boxed{\lim_{x \to 1} f(x) = 1 + 3 = 4}
$$

*(1 point)*

**2.** $f(2) = 2 + 3 = 5$ et $f(0{,}99) = 0{,}99 + 3 = 3{,}99$.

Quand $x$ se rapproche de $1$, $f(x)$ se rapproche de $4$ : $f(0{,}99) = 3{,}99$ n'en diffère que de $0{,}01$. La limite est donc cohérente, et la fonction présente un **trou** au point $x = 1$ (elle n'y est pas définie, mais tend vers $4$).

*(1 point)*

**Partie B**

**3.** Divisons numérateur et dénominateur par $x$ :
$$
f(x) = \frac{x + 2 - \frac{3}{x}}{1 - \frac{1}{x}}.
$$
Quand $x \to +\infty$ : $\dfrac{3}{x} \to 0$ et $\dfrac{1}{x} \to 0$, donc
$$
\boxed{\lim_{x \to +\infty} f(x) = \frac{+\infty + 2 - 0}{1 - 0} = +\infty}
$$

La fonction diverge vers $+\infty$ (le numérateur $x + 3$ croît indéfiniment).

*(1 point)*

**4.** Degrés égaux ($3 = 3$) : on divise par $x^3$ :
$$
\frac{3x^3 + 2x}{x^3 - 5} = \frac{3 + \frac{2}{x^2}}{1 - \frac{5}{x^3}} \xrightarrow[x \to -\infty]{} \frac{3 + 0}{1 - 0} = \boxed{3}
$$

*(Attention : $\dfrac{2x}{x^3} = \dfrac{2}{x^2} \to 0$ même quand $x \to -\infty$, car $x^2$ est positif.)*

*(1 point)*

**Partie C**

**5.** On a une forme $\dfrac{0}{0}$ ($e^0 - 1 = 0$). En $0$, $e^x - 1 \sim x$ :
$$
\boxed{\lim_{x \to 0} \frac{e^x - 1}{x} = 1}
$$

*Autre méthode (développement) :* $e^x - 1 = x + \dfrac{x^2}{2} + \dots$, donc $\dfrac{e^x - 1}{x} = 1 + \dfrac{x}{2} + \dots \to 1$.

*(1 point)*

**6.** On a la forme $(+\infty) - (+\infty)$. Mettons sur le même dénominateur :
$$
\frac{1}{x} - \frac{1}{e^x - 1} = \frac{(e^x - 1) - x}{x(e^x - 1)}.
$$
En $0$ : numérateur $e^0 - 1 - 0 = 0$ et dénominateur $0$ : forme $\dfrac{0}{0}$.

Utilisons les équivalents en $0$ : $e^x - 1 \sim x$ (donc $e^x - 1 - x \sim x - x$… attention, il faut un ordre supérieur) :

*développement :* $e^x = 1 + x + \dfrac{x^2}{2} + o(x^2)$, donc $e^x - 1 - x = \dfrac{x^2}{2} + o(x^2)$, et $x(e^x - 1) \sim x \cdot x = x^2$.

$$
\frac{e^x - 1 - x}{x(e^x - 1)} \sim \frac{\frac{x^2}{2}}{x^2} = \frac{1}{2}
$$

$$
\boxed{\lim_{x \to 0^+} \left(\frac{1}{x} - \frac{1}{e^x - 1}\right) = \frac{1}{2}}
$$

*(2 points — 1 point pour la mise sur le même dénominateur, 1 point pour le résultat)*

**Partie D**

**7.** On cherche une asymptote oblique $y = ax + b$ avec $a = \lim\limits_{x \to +\infty} \dfrac{f(x)}{x}$ et $b = \lim\limits_{x \to +\infty} (f(x) - ax)$.

$$
a = \lim_{x \to +\infty} \frac{f(x)}{x} = \lim_{x \to +\infty} \frac{x + 3}{x} = 1 \quad (\text{car } f(x) = x + 3 \text{ pour } x \neq 1).
$$

$$
b = \lim_{x \to +\infty} \big(f(x) - x\big) = \lim_{x \to +\infty} (x + 3 - x) = 3.
$$

Vérification demandée : $f(x) - (x + 3) = (x + 3) - (x + 3) = 0$ pour tout $x \neq 1$ : la limite est bien $0$.

$$
\boxed{\text{La droite } y = x + 3 \text{ est une asymptote oblique de la courbe de } f}
$$

*(2 points — 1 point pour le calcul de $a$ et $b$, 1 point pour la vérification et la conclusion)*

:::methode Ce que le correcteur attend
- La **factorisation** écrite avant la simplification (jamais « on simplifie » sans montrer le facteur commun).
- Les limites à l’infini traitées par la **comparaison des degrés** ou la division par la puissance dominante.
- Les formes indéterminées **identifiées** ($0/0$, $\infty - \infty$) avant d’être traitées.
- L’asymptote oblique obtenue par $a = \lim \dfrac{f(x)}{x}$ puis $b = \lim (f(x) - ax)$.
- Les interprétations : trou en $x = 1$, asymptote verticale si elle existe.
:::
