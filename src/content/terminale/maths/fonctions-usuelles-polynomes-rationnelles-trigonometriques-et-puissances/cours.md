---
titre: "Fonctions usuelles : polynômes, rationnelles, trigonométriques et puissances"
accroche: Programme officiel — Analyse.
series: S2, S4, S5
ordre: 34
duree: 45
demo: false
statut: publie
partie: Analyse
source: https://samacours.com/programmes/terminale/mathematiques
---

:::remarque À quoi ça sert au BAC ?
Ce chapitre regroupe les **familles de fonctions** sur lesquelles reposent tous les sujets d'analyse : polynômes et rationnelles (étude complète, asymptotes), trigonométriques (variations, équations, modélisation) et puissances (limites, croissances comparées). Un échantillon de ces savoir-faire tombe **chaque année** — souvent en question « maison » de 2 à 4 points avant la grande étude de fonction.
:::

## Polynômes

:::definition Polynôme
Un **polynôme** en $x$ est une combinaison finie de puissances entières de $x$ :

$$
P(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_1 x + a_0, \qquad a_i \in \mathbb{R},\ a_n \neq 0.
$$

Son **degré** est $n$ (degré du plus haut degré non nul). Un polynôme est **dérivable** et **continue** sur tout $\mathbb{R}$.
:::

:::formule Calculs avec les polynômes
- Dérivée : $(a_n x^n)' = n\,a_n x^{n-1}$ (terme à terme).
- Racines réelles : $P(\alpha) = 0 \iff (x - \alpha)$ est un **facteur** de $P$.
- Deux polynômes nuls sur un intervalle **infini** sont égaux coefficient à coefficient.
:::

:::exemple Factorisation et variations
Soit $P(x) = x^3 - 3x$. Alors $P(x) = x(x^2-3) = x(x-\sqrt{3})(x+\sqrt{3})$, de degré $3$, de racines $-\sqrt{3}$, $0$ et $\sqrt{3}$.

Dérivée : $P'(x) = 3x^2 - 3 = 3(x-1)(x+1)$, qui s'annule en $\pm 1$ : $P$ croît sur $]-\infty\,;\,-1]$, décroît sur $[-1\,;\,1]$, puis croît sur $[1\,;\,+\infty[$.
:::

:::methode Racines d'un trinôme du second degré
Pour $ax^2+bx+c$ ($a \neq 0$) : calculer $\Delta = b^2-4ac$, puis

- $\Delta > 0$ : deux racines réelles $\dfrac{-b\pm\sqrt{\Delta}}{2a}$, factorisation $a(x-x_1)(x-x_2)$ ;
- $\Delta = 0$ : racine double $-\dfrac{b}{2a}$, factorisation $a\left(x+\dfrac{b}{2a}\right)^2$ ;
- $\Delta < 0$ : pas de racine réelle, trinôme de signe $a$ sur $\mathbb{R}$.
:::

## Fonctions rationnelles

:::definition Fonction rationnelle
Une **fonction rationnelle** est un quotient $f(x) = \dfrac{P(x)}{Q(x)}$ de polynômes. Son **ensemble de définition** est $\{x \in \mathbb{R} : Q(x) \neq 0\}$ : il faut **toujours** exclure les racines de $Q$.
:::

:::formule Asymptotes d'une rationnelle
- **Verticale** en $x = \alpha$ si $\alpha$ est une racine simple (ou isolée) de $Q$ qui n'est pas racine de $P$ : alors $|f(x)| \to +\infty$ au voisinage de $\alpha$.
- **Horizontale** $y = L$ avec $L = \lim_{x\to\pm\infty} f(x)$ : si $\deg P < \deg Q$ alors $L = 0$ ; si $\deg P = \deg Q$ alors $L$ est le **quotient des coefficients du plus haut degré**.
- Si $\deg P > \deg Q$ (+ d'au moins 1), il n'y a pas d'asymptote horizontale mais une **asymptote oblique** $y = ax+b$ obtenue par division euclidienne.
:::

:::exemple Étude rapide de $f(x) = \dfrac{2x+1}{x-1}$
- Domaine : $\mathbb{R} \setminus \{1\}$.
- Asymptote verticale $x = 1$ (le numérateur vaut $3 \neq 0$ en $1$) ; degré égal, asymptote horizontale $y = \dfrac{2}{1} = 2$.
- Dérivée :

$$
f'(x) = \frac{2(x-1) - (2x+1)}{(x-1)^2} = \frac{-3}{(x-1)^2} < 0 \quad \text{partout sur le domaine}.
$$

- $f$ est donc strictement décroissante sur $]-\infty\,;\,1[$ **et** sur $]1\,;\,+\infty[$ — mais on ne peut pas dire « décroissante sur $\mathbb{R} \setminus \{1\}$ » : on a $f(0) = -1$ et $f(2) = 5$, or $0 < 2$ alors que $f(0) < f(2)$.
:::

:::erreur Attention au mot « décroissante »
Le résultat $f' < 0$ sur le domaine entier n'autorise **pas** à dire que $f$ est décroissante sur $\mathbb{R}\setminus\{1\}$ : la fonction saute de $-\infty$ à $+\infty$ en $1$. On dit « décroissante sur chaque intervalle du domaine ».
:::

## Fonctions trigonométriques

:::definition Cercle trigonométrique et fonctions
Dans le repère orthonormé du plan, le **cercle trigonométrique** est le cercle de centre $O$ et de rayon $1$. Pour un angle de mesure $\theta$ :

- $\cos\theta$ est l'abscisse et $\sin\theta$ l'ordonnée du point du cercle de cet angle ;
- $\tan\theta = \dfrac{\sin\theta}{\cos\theta}$, définie là où $\cos\theta \neq 0$.

Les fonctions sont $2\pi$-périodiques (la tangente est $\pi$-périodique).
:::

:::formule Identités fondamentales
$$
\sin^2\theta + \cos^2\theta = 1, \qquad \tan\theta = \frac{\sin\theta}{\cos\theta}, \qquad \cos(-\theta) = \cos\theta, \quad \sin(-\theta) = -\sin\theta
$$
:::

:::formule Dérivées et variations
$$
(\sin x)' = \cos x, \qquad (\cos x)' = -\sin x, \qquad (\tan x)' = \frac{1}{\cos^2 x}
$$

- $\sin$ est croissante sur $\left[-\dfrac{\pi}{2}\,;\,\dfrac{\pi}{2}\right]$, de $-1$ à $1$ ;
- $\cos$ est décroissante sur $\left[0\,;\,\pi\right]$, de $1$ à $-1$ ;
- $\tan$ est croissante sur chaque intervalle de définition, de $-\infty$ à $+\infty$.
:::

:::methode Résoudre une équation trigonométrique
1. Ramener tout en $\sin$ (ou tout en $\cos$) avec $\sin^2 + \cos^2 = 1$.
2. Isoler $\sin x = a$ ou $\cos x = a$ (avec $|a| \leq 1$, sinon pas de solution).
3. Dans $[0\,;\,2\pi[$, utiliser le cercle : deux solutions par règle quand $|a| < 1$, puis ajouter $2k\pi$.

Exemple : $\cos x = \dfrac{1}{2}$ dans $[0\,;\,2\pi[$ donne $x = \dfrac{\pi}{3}$ et $x = \dfrac{2\pi}{3}$ (symétrie par rapport à l'axe des abscisses), et les solutions générales sont $x = \pm\dfrac{\pi}{3} + 2k\pi$.
:::

:::exemple Équation avec $\sin$
Résoudre $\sin x = \dfrac{1}{2}$ dans $[0\,;\,2\pi[$.

Le point du cercle d'ordonnée $\dfrac{1}{2}$ a pour abscisse $\pm\dfrac{\sqrt{3}}{2}$, d'où $x = \dfrac{\pi}{6}$ (premier quadrant) et $x = \pi - \dfrac{\pi}{6} = \dfrac{5\pi}{6}$ (deuxième quadrant). Hors intervalle, on ajoute $2k\pi$ à chaque solution.
:::

## Puissances et croissances comparées

:::formule Puissances et dérivées
Pour $n \in \mathbb{Z}^*$ et $\alpha \in \mathbb{R}$ :

- $x^n$ est définie sur $\mathbb{R}^*$ si $n < 0$, sur $\mathbb{R}$ si $n \geq 0$ ; $(x^n)' = n x^{n-1}$ ;
- $x^\alpha$ est définie sur $]0\,;+\infty[$ ; $(x^\alpha)' = \alpha x^{\alpha-1}$.
:::

:::formule Limites et croissances comparées (en $+\infty$)
$$
\lim_{x \to +\infty} \frac{x^n}{e^x} = 0, \qquad \lim_{x \to +\infty} \frac{\ln x}{x^n} = 0,
$$

c'est-à-dire, du plus rapide au plus lent : $e^x \gg x^n \gg \ln x$.

À $0^+$ : $x^n \to 0$ pour $n > 0$, $e^x \to 1$, $\ln x \to -\infty$.
:::

:::formule Limites d'un quotient de polynômes
Soit $R(x) = \dfrac{P(x)}{Q(x)}$ avec $\deg P = p$ et $\deg Q = q$ :

- $p < q$ : $\lim_{x\to\pm\infty} R(x) = 0$ ;
- $p = q$ : limite $=$ rapport des coefficients du plus haut degré ;
- $p > q$ : $|R(x)| \to +\infty$ (signe selon les signes des coefficients de tête).
:::

:::exemple Calcul de limite
$$
\lim_{x \to +\infty} \frac{3x^2 + x}{x^2 - 5} = \frac{3}{1} = 3, \qquad
\lim_{x \to +\infty} \frac{x^3}{e^x} = 0, \qquad
\lim_{x \to 1^-} \frac{2x+1}{x-1} = -\infty.
$$

Pour le premier quotient, on peut aussi diviser numérateur et dénominateur par $x^2$ et passer aux limites terme à terme.
:::

:::piege Ne pas confondre les comportements aux bornes et en $+\infty$
La **limite en $+\infty$** décrit le comportement au bout à droite du graphe ; la **limite en $a$** décrit le voisinage du point $x = a$ (souvent $\pm\infty$ au voisinage d'une asymptote verticale). Les deux questions d'une étude de fonction sont notées séparément au BAC.
:::

## Ce qu'il faut retenir

- Polynôme : dérivé terme à terme, racines = facteurs, trinôme étudié via $\Delta$.
- Rationnelle : exclure les racines du dénominateur du domaine ; asymptotes verticales (racines de $Q$) et horizontales (rapport des coefficients de tête si degrés égaux, sinon $y = 0$).
- $f' < 0$ sur un domaine troué ne signifie pas « décroissante sur le domaine entier ».
- Trigonométrie : $\sin^2 + \cos^2 = 1$, $\tan = \sin/\cos$, dérivées de $\sin$, $\cos$, $\tan$, périodicité $2\pi$ (et $\pi$ pour $\tan$).
- Équations trigonométriques : isoler $\sin$ ou $\cos$, solutions dans $[0\,;\,2\pi[$, puis $+2k\pi$ (attention aux deux solutions !).
- Puissances : domaine à préciser ($x < 0$ interdit pour $x^{1/2}$ ou $x^{-3}$ non entier…), dérivée $\alpha x^{\alpha-1}$.
- En $+\infty$ : $e^x$ domine $x^n$, qui domine $\ln x$ ; quotient de polynômes : comparer les degrés.
