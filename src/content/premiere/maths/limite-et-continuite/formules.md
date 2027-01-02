## Limites de base

:::formule Limites constantes et identité
$$
\lim_{x \to a} c = c \qquad \lim_{x \to a} x = a \qquad \lim_{x \to a} x^n = a^n
$$
:::

:::formule Limites à l’infini
$$
\lim_{x \to +\infty} \frac{1}{x^k} = 0 \ (k > 0) \qquad \lim_{x \to +\infty} \sqrt{x} = +\infty
$$
:::

:::formule Limites latérales de $\dfrac{1}{x}$
$$
\lim_{x \to 0^+} \frac{1}{x} = +\infty \qquad \lim_{x \to 0^-} \frac{1}{x} = -\infty
$$

D’où $\lim_{x \to 0} \dfrac{1}{x}$ n’existe pas.
:::

## Opérations

:::formule Algèbre des limites (limites finies)
$$
\lim(f + g) = \lim f + \lim g \qquad \lim(f \cdot g) = \lim f \cdot \lim g \qquad \lim\frac{f}{g} = \frac{\lim f}{\lim g} \ (\lim g \neq 0)
$$
:::

:::formule Comparaison de degrés pour $\dfrac{P(x)}{Q(x)}$
| Rapport des degrés | Limite en $\pm\infty$ |
| --- | --- |
| $\deg P < \deg Q$ | $0$ |
| $\deg P = \deg Q$ | $\dfrac{a_n}{b_m}$ |
| $\deg P > \deg Q$ | $\pm\infty$ (signe à déterminer) |
:::

:::remarque Règle du plus grand degré
Pour $x \to +\infty$, $\dfrac{P(x)}{Q(x)} \approx \dfrac{a_n x^n}{b_m x^m} = \dfrac{a_n}{b_m} x^{n-m}$ : on raisonne comme sur un monôme.
:::

## Formes indéterminées

:::formule Méthodes
- $\dfrac{0}{0}$ avec racines : multiplier par le **conjugué** $\dfrac{\sqrt{A} + \sqrt{B}}{\sqrt{A} + \sqrt{B}}$.
- $\dfrac{0}{0}$ : **factoriser** et annuler le facteur nul (règle : $x \to a \Rightarrow x \neq a$).
- $\dfrac{\infty}{\infty}$ : diviser numérateur et dénominateur par la plus grande puissance de $x$.
:::

:::formule Exemples types
$$
\lim_{x \to 3} \frac{x^2 - 9}{x - 3} = 6 \qquad
\lim_{x \to 0} \frac{\sqrt{x + 4} - 2}{x} = \frac{1}{4} \qquad
\lim_{x \to +\infty} \frac{3x^2 + 1}{x^2 - 5} = 3
$$
:::

:::remarque Interdits
$\dfrac{\infty}{\infty}$, $\infty - \infty$, $0 \times \infty$ n’ont **aucune valeur** : elles « indiquent seulement » qu’un travail algébrique est nécessaire.
:::

## Continuité

:::formule Définition en un point
$$
f \text{ continue en } a \iff a \in D_f \ \text{et} \ \lim_{x \to a} f(x) = f(a)
$$
:::

:::formule Continuité aux bornes
$f$ est continue sur $[a\,;\,b[$ si elle est continue en tout point de $]a\,;\,b[$ et si
$$
\lim_{x \to a^+} f(x) = f(a).
$$
Aucune condition n’est demandée en $b$, qui est exclu de l’intervalle.
:::

:::formule Ensembles de continuité des usuelles
| Fonction | Ensemble de continuité |
| --- | --- |
| Polynôme | $\mathbb{R}$ |
| $\dfrac{1}{x}$ | $\mathbb{R}^*$ |
| $\sqrt{x}$ | $[0\,;\,+\infty[$ |
| $\ln x$ | $]0\,;\,+\infty[$ |
| $\sin x$, $\cos x$ | $\mathbb{R}$ |
| $f \circ g$ | là où $g$ puis $f$ sont continues |
:::

:::formule Prolongement par continuité
Si $f$ n’est pas définie en $a$ mais $\lim_{x \to a} f(x) = l$ :
$$
f(a) := l \quad \text{rend } f \text{ continue en } a.
$$
:::

## Théorème des valeurs intermédiaires

:::formule TVI
$f$ continue sur $[a\,;\,b]$, $a < b$, et $k$ compris entre $f(a)$ et $f(b)$ :
$$
\exists \, c \in [a\,;\,b] \ : \ f(c) = k
$$

Si $k$ est strictement entre $f(a)$ et $f(b)$, alors $c \in \,]a\,;\,b[$.
:::

:::formule Version « racine » (la plus utilisée)
$$
f \text{ continue sur } [a\,;\,b] \ \text{et} \ f(a) \cdot f(b) < 0 \ \Longrightarrow \ \exists \, c \in \,]a\,;\,b[ \ : \ f(c) = 0
$$
:::

:::methode Rédaction type BAC
1. « $f$ est continue sur $[a\,;\,b]$ car … » (composition d’usuelles).
2. « $f(a) = \dots < 0$ et $f(b) = \dots > 0$. »
3. « D’après le théorème des valeurs intermédiaires, il existe $c \in \,]a\,;\,b[$ tel que $f(c) = 0$. »
4. Unicité : seulement si la monotonie est **démontrée**.
:::

:::remarque Limites et TVI combinés
Quand la solution n’est pas trouvable algébriquement, on localise d’abord un intervalle $[a\,;\,b]$ par calcul de $f(a)$ et $f(b)$, puis on affine (dichotomie ou théorème) : c’est un exercice classique de BAC.
:::
