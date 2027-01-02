## Le plan d’étude

:::formule Les 7 étapes
$$
\text{Domaine} \to \text{Parité} \to \text{Limites} \to f'(x) \to \text{Signe de } f' \to \text{Variations} \to \text{Tracé}
$$
:::

:::remarque Ordre imposé au BAC
Respecter l’ordre : le domaine conditionne les limites, les limites conditionnent le tableau, le tableau conditionne le tracé. Un tableau de variations sans domaine ni limites est pénalisé.
:::

## Domaine de définition

:::formule Conditions d’existence
| Expression | Condition | Exemple | $D_f$ |
| --- | --- | --- | --- |
| $\dfrac{1}{g(x)}$ | $g(x) \neq 0$ | $\dfrac{1}{x^2 - 4}$ | $\mathbb{R} \setminus \{-2\,;\,2\}$ |
| $\sqrt{g(x)}$ | $g(x) \geq 0$ | $\sqrt{3 - x}$ | $]-\infty\,;\,3]$ |
| $\dfrac{1}{\sqrt{g(x)}}$ | $g(x) > 0$ | $\dfrac{1}{\sqrt{x}}$ | $]0\,;\,+\infty[$ |
| $\ln g(x)$ (Terminale) | $g(x) > 0$ | $\ln(x - 1)$ | $]1\,;\,+\infty[$ |
:::

:::remarque Plusieurs conditions
On prend l’**intersection** : $\dfrac{\sqrt{x}}{x - 4}$ donne $x \geq 0$ et $x \neq 4$, donc $[0\,;\,4[ \cup \,]4\,;\,+\infty[$.
:::

## Limites et asymptotes

:::formule Limites aux bornes
$$
\lim_{x \to a^+} f \qquad \lim_{x \to b^-} f \qquad \lim_{x \to +\infty} f \qquad \lim_{x \to -\infty} f
$$
:::

:::formule Règles d’asymptotes
$$
\lim_{x \to a^\pm} f(x) = \pm\infty \Rightarrow \text{asymptote verticale } x = a
$$
$$
\lim_{x \to \pm\infty} f(x) = \ell \in \mathbb{R} \Rightarrow \text{asymptote horizontale } y = \ell
$$
:::

:::formule Limites à l’infini d’un rapport de polynômes
| Comparaison des degrés | Limite |
| --- | --- |
| $\deg P < \deg Q$ | $0$ |
| $\deg P = \deg Q$ | $\dfrac{a_n}{b_m}$ |
| $\deg P > \deg Q$ | $\pm\infty$ |
:::

:::remarque Signe d’une limite infinie
Face à $\dfrac{c}{0^\pm}$, faire un tableau de signes du dénominateur : si $c > 0$ et le dénominateur est $0^+$ (positif), la limite est $+\infty$ ; si le dénominateur est $0^-$, la limite est $-\infty$.
:::

## Dérivée et tableau de signes

:::formule Méthode du signe
1. Factoriser $f'(x)$ (facteur commun, trinôme du second degré).
2. Lister les zéros des facteurs, **dans l’ordre croissant**.
3. Signe de chaque facteur (carrés toujours positifs).
4. Signe global (nombre de facteurs négatifs).
:::

:::formule Tableau de variations complet
$$
\begin{array}{c|c|c|c|c|c}
x & a & & b & & c \\ \hline
f'(x) & & + & 0 & - & \\ \hline
f(x) & \lim & \nearrow & f(b) & \searrow & \lim
\end{array}
$$
:::

## Tracé

:::formule Checklist du tracé
1. Domaine respecté (parenthèses = trou ou branche interrompue).
2. Asymptotes en **pointillé**.
3. Limites : branches qui « partent » vers $\pm\infty$ ou se collent aux asymptotes.
4. Flèches du tableau respectées ($\nearrow$, $\searrow$).
5. Points clés : $f(0)$, extrêmes, solutions de $f(x) = 0$.
:::

:::remarque Contrôle de cohérence
Après le tracé, re-vérifie : la courbe doit monter là où $f' > 0$, descendre là où $f' < 0$, et passer par les valeurs du tableau. Si ce n’est pas le cas, c’est le tableau qui doit être corrigé.
:::

## Exploitation du tracé

:::formule Résolution graphique
| Question | Méthode |
| --- | --- |
| $f(x) = k$ | intersections avec $y = k$ |
| $f(x) > k$ | partie de courbe **au-dessus** de $y = k$ |
| $f(x) = g(x)$ | intersections de $\mathcal{C}_f$ et $\mathcal{C}_g$ |
| $f(x) > g(x)$ | partie où $\mathcal{C}_f$ est **au-dessus** de $\mathcal{C}_g$ |
:::

:::remarque Solutions approchées
Si l’énoncé demande une valeur approchée, on affine par **dichotomie** sur l’intervalle donné par le tableau, ou on lit la courbe avec un encadrement justifié.
:::
