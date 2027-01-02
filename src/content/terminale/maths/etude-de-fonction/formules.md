## Parité et symétries

:::formule Parité
$$
f(-x) = f(x) \;\Rightarrow\; f \text{ paire (symétrie axe des ordonnées)}
$$

$$
f(-x) = -f(x) \;\Rightarrow\; f \text{ impaire (symétrie par rapport à l'origine)}
$$

Préalable : $D_f$ doit être **stable par opposé**.
:::

:::formule Symétrie par rapport à $x = a$ et périodicité
$$
f(a+x) = f(a-x) \;\Rightarrow\; \text{symétrie par rapport à } x = a
$$

$$
f(x + p) = f(x) \;\Rightarrow\; f \text{ périodique de période } p
$$
:::

:::remarque Exemples
$x^2$, $|x|$, $\cos x$ : **paires**. $x$, $x^3$, $\sin x$ : **impaires**. $\dfrac{x}{1+x^2}$ : impaire. $\dfrac{1}{x-1}$ : ni paire ni impaire ($D_f$ non symétrique).
:::

## Limites et asymptotes

:::formule Asymptote verticale
$$
\lim_{x \to a^-} f(x) = \pm\infty \;\text{ ou }\; \lim_{x \to a^+} f(x) = \pm\infty \;\Rightarrow\; x = a \text{ est asymptote verticale}
$$
:::

:::formule Asymptote horizontale
$$
\lim_{x \to +\infty} f(x) = L \Rightarrow y = L \text{ (à droite)}
\qquad
\lim_{x \to -\infty} f(x) = L' \Rightarrow y = L' \text{ (à gauche)}
$$
:::

:::formule Asymptote oblique
$$
\lim_{x \to \pm\infty} \frac{f(x)}{x} = m \neq 0
\quad \text{et} \quad
\lim_{x \to \pm\infty} \big(f(x) - m x\big) = p
\;\Rightarrow\; y = mx + p
$$
:::

:::formule Limites en $\pm\infty$ d'un quotient de polynômes
$$
\frac{a_n x^n + \dots}{b_m x^m + \dots} :
\begin{cases}
n < m : 0\\
n = m : \dfrac{a_n}{b_m}\\
n = m + 1 : \text{asymptote oblique (division euclidienne)}\\
n = m + 2 : \text{parabole asymptote (division euclidienne)}
\end{cases}
$$
:::

Pour $n > m$, la limite en $\pm\infty$ est infinie ; son signe est celui de $\dfrac{a_n}{b_m} x^{n-m}$.

## Branches infinies

:::formule Étude de $\dfrac{f(x)}{x}$ (quand $f(x) \to \pm\infty$)
| $\lim \dfrac{f(x)}{x}$ | puis | Conclusion |
| --- | --- | --- |
| $\pm\infty$ | | branche parabolique de direction $(Oy)$ |
| $0$ | | branche parabolique de direction $(Ox)$ |
| $a \neq 0$ | $f(x) - ax \to b$ | asymptote oblique $y = ax + b$ |
| $a \neq 0$ | $f(x) - ax \to \pm\infty$ | branche parabolique de direction $y = ax$ |
:::

:::formule Parabole asymptote par division euclidienne
$$
P(x) = Q(x)\,S(x) + R(x) \;\Rightarrow\; f(x) = S(x) + \frac{R(x)}{Q(x)}
$$

Comme $\dfrac{R(x)}{Q(x)} \to 0$ en $\pm\infty$, la parabole $y = S(x)$ (si $\deg S = 2$) est asymptote à la courbe de $f$.
:::

:::exemple
$$
f(x) = \frac{x^4 + 1}{x^2} = x^2 + \frac{1}{x^2} \;\Rightarrow\; y = x^2 \text{ est une parabole asymptote}
$$

La distance verticale $f(x) - x^2 = \dfrac{1}{x^2}$ tend vers $0$.
:::

:::remarque Vocabulaire
Asymptote oblique = **droite** ; parabole asymptote = **courbe** ; branche parabolique = **direction** sans asymptote.
:::

:::formule Centre de symétrie
$$
\Omega(a\,;\,b) \text{ centre de symétrie} \iff f(2a - x) + f(x) = 2b \text{ pour tout } x \in D_f \;(\text{avec } 2a - x \in D_f)
$$
:::

## Dérivée et tableau de variations

:::formule Protocole
1. $D_f$ (intervalles).
2. $f'(x)$, factorisé.
3. Tableau de signes de $f'$ (points critiques).
4. Tableau de variations : $\pm\infty$, points critiques, **valeurs** de $f$ et **limites aux bornes**.
:::

:::formule Lecture du tableau
| Lecture | Question |
| --- | --- |
| Nombre de solutions de $f(x) = k$ | intersections avec $y = k$ |
| $f(x) \leq k$ | abscisses où la courbe est sous $y = k$ |
| Extremum | $f'$ change de signe |
| Tangente horizontale | abscisse où $f'(x) = 0$ |
:::

## Protocole graphique

:::formule Étapes du tracé
1. Asymptotes en **tirets** (verticales, horizontales, obliques).
2. Points particuliers : intersections aux axes, extremums, $f(a)$ demandées.
3. Limites : flèches vers $\pm\infty$ ou vers les asymptotes.
4. Variations : relier en respectant les croissances/décroissances.
5. Symétrie : appliquer la parité si elle existe.
:::

:::remarque Vérification finale
La courbe ne coupe **jamais** une asymptote verticale ; elle peut couper une asymptote horizontale ou oblique. Les valeurs du tableau de variations doivent se retrouver sur la courbe.
:::

## À mémoriser absolument

- Parité : domaine symétrique **puis** $f(-x) = \pm f(x)$.
- Asymptote verticale : limite infinie en un point du domaine.
- $\lim_{x \to \pm\infty} \dfrac{P}{Q}$ : comparer les degrés ($0$, rapport des coeffs, oblique, branche parabolique).
- Division euclidienne pour les asymptotes obliques et les paraboles asymptotes ; $\dfrac{f(x)}{x}$ pour les branches paraboliques.
- Tableau de variations complet : valeurs aux points critiques **et** limites aux bornes.
- Courbe : asymptotes en tirets + points particuliers + respect des limites.
