---
titre: Limites
accroche: Limite à droite, à gauche, à l’infini · Opérations et formes indéterminées
series: S2, S4, S5
ordre: 36
duree: 45
demo: false
objectifs:
  - Limite à droite, à gauche, à l’infini
  - Opérations et formes indéterminées
---

## L’essentiel du chapitre

:::formule Limites latérales
$$
\lim_{x \to a} f = \ell \iff \lim_{x \to a^-} f = \ell \ \text{et} \ \lim_{x \to a^+} f = \ell
$$

Si les deux latérales diffèrent ou sont infinies : la limite n’existe pas (sous forme finie).
:::

:::formule Limites usuelles
$$
\lim_{x \to +\infty} \frac{1}{x} = 0 \qquad \lim_{x \to 0^+} \ln x = -\infty \qquad \lim_{x \to +\infty} \ln x = +\infty
$$

$$
\lim_{x \to 0} \sin x = 0 \qquad \lim_{x \to a} \sqrt{x} = \sqrt{a} \ (a \geq 0)
$$
:::

:::formule Rapport de polynômes à l’infini
| Comparaison des degrés | Limite |
| --- | --- |
| $\deg P < \deg Q$ | $0$ |
| $\deg P = \deg Q$ | $\dfrac{a_n}{b_m}$ (coefficients principaux) |
| $\deg P > \deg Q$ | $\pm\infty$ |
:::

:::formule Opérations (limites finies)
$$
\lim(f+g) = \ell + m \qquad \lim(f \cdot g) = \ell m \qquad \lim\frac{f}{g} = \frac{\ell}{m} \ (m \neq 0)
$$
:::

:::formule Formes indéterminées et traitement
| Forme | Traitement |
| --- | --- |
| $\dfrac{0}{0}$ | factoriser puis simplifier |
| $\dfrac{\infty}{\infty}$ | diviser par la plus grande puissance |
| $\infty - \infty$ | mettre sur le même dénominateur |
| $0 \times \infty$ | ramener à un quotient |
:::

:::formule Équivalents en $x \to 0$
$$
\sin x \sim x \qquad \ln(1 + x) \sim x \qquad e^x - 1 \sim x \qquad \sqrt{1+x} - 1 \sim \frac{x}{2}
$$
:::

## Méthode express

1. **Identifier le type** : en un point ? latérale ? à l’infini ?
2. **En un point** : calculer les deux limites latérales ; les comparer.
3. **À l’infini** : rapport de polynômes → comparer les degrés (ou diviser par la plus grande puissance).
4. **Forme indéterminée** : reconnaître la forme ($0/0$, $\infty/\infty$, $\infty-\infty$) puis appliquer le traitement adapté.
5. **Équivalents** : en $0$, remplacer $\sin x$, $\ln(1+x)$, $e^x - 1$ par $x$ (beaucoup plus rapide).
6. **Vérifier le signe** des limites infinies ($\dfrac{c}{0^+} = +\infty$ si $c > 0$).
7. **Conclure** : valeur finie, $+\infty$, $-\infty$ ou « n’existe pas ».

:::erreur Les erreurs qui coûtent des points
1. « $\infty - \infty = 0$ » ou « $\infty / \infty = 1$ » : ce sont des formes **indéterminées**.
2. Écrire la limite sans distinguer $0^+$ et $0^-$ (signe de $\dfrac{1}{x}$).
3. Donner $\dfrac{\infty}{\infty}$ en séparant les limites (interdit : non définies).
4. Oublier de simplifier avant de remplacer (toujours factoriser d’abord).
5. Annoncer la convergence d’une fonction qui oscille ($\sin \dfrac{1}{x}$).
:::

## Vocabulaire

- **Limite** : valeur approchée par $f(x)$ quand $x$ se rapproche d’un point ou tend vers l’infini.
- **Limite à droite / à gauche** ($a^+$, $a^-$) : par les valeurs supérieures / inférieures.
- **Limite à l’infini** : comportement de $f$ pour $|x|$ grand.
- **Forme indéterminée** : expression sans valeur a priori ($0/0$, $\infty-\infty$…).
- **Équivalent** : fonction qui se comporte comme une autre près de $0$ ($\sin x \sim x$).
- **Asymptote horizontale** : $y = \ell$ si $\lim\limits_{x \to \pm\infty} f = \ell$.
- **Divergence vers $+\infty$** : $f(x)$ devient arbitrairement grand.
