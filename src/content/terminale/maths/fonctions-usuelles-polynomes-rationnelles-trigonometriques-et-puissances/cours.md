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
Ce chapitre regroupe les **familles de fonctions** sur lesquelles reposent tous les sujets d'analyse : polynômes et rationnelles (étude complète, asymptotes), trigonométriques (variations, équations, modélisation) et puissances (limites, croissances comparées). Ces savoir-faire servent dans presque toutes les études de fonction.
:::

## Polynômes

:::definition Polynôme
Un **polynôme** en $x$ est une combinaison finie de puissances entières de $x$ :

$$
P(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_1 x + a_0, \qquad a_i \in \mathbb{R},\ a_n \neq 0.
$$

Son **degré** est $n$, l'exposant du terme de plus haut degré dont le coefficient est non nul. Une fonction polynôme est **continue** et **dérivable** sur tout $\mathbb{R}$.
:::

:::formule Calculs avec les polynômes
- Dérivée : $(a_n x^n)' = n\,a_n x^{n-1}$ (terme à terme).
- Racines réelles : $P(\alpha) = 0 \iff (x - \alpha)$ est un **facteur** de $P$, c'est-à-dire $P(x) = (x - \alpha)Q(x)$ avec $\deg Q = \deg P - 1$.
- Un polynôme non nul de degré $n$ a **au plus $n$ racines**.
- Deux polynômes qui prennent les mêmes valeurs pour une infinité de réels (par exemple sur un intervalle) ont les **mêmes coefficients** : c'est ce qui justifie l'identification des coefficients.
:::

:::exemple Factorisation et variations
Soit $P(x) = x^3 - 3x$. Alors $P(x) = x(x^2-3) = x(x-\sqrt{3})(x+\sqrt{3})$, de degré $3$, de racines $-\sqrt{3}$, $0$ et $\sqrt{3}$.

Dérivée : $P'(x) = 3x^2 - 3 = 3(x-1)(x+1)$, qui s'annule en $\pm 1$ : $P$ croît sur $]-\infty\,;\,-1]$, décroît sur $[-1\,;\,1]$, puis croît sur $[1\,;\,+\infty[$.
:::

:::methode Racines d'un trinôme du second degré
Pour $ax^2+bx+c$ ($a \neq 0$) : calculer $\Delta = b^2-4ac$, puis

- $\Delta > 0$ : deux racines réelles $\dfrac{-b\pm\sqrt{\Delta}}{2a}$, factorisation $a(x-x_1)(x-x_2)$ ;
- $\Delta = 0$ : racine double $-\dfrac{b}{2a}$, factorisation $a\left(x+\dfrac{b}{2a}\right)^2$ ;
- $\Delta < 0$ : pas de racine réelle, trinôme du signe de $a$ sur $\mathbb{R}$.

Signe : quand $\Delta > 0$, le trinôme est du signe de $a$ **à l'extérieur** des racines et du signe opposé **entre** les racines.
:::

## Fonctions rationnelles

:::definition Fonction rationnelle
Une **fonction rationnelle** est un quotient $f(x) = \dfrac{P(x)}{Q(x)}$ de polynômes. Son **ensemble de définition** est $\{x \in \mathbb{R} : Q(x) \neq 0\}$ : il faut **toujours** exclure les racines de $Q$.
:::

:::formule Asymptotes d'une rationnelle
- **Verticale** en $x = \alpha$ si $\alpha$ est une racine de $Q$ qui n'est pas racine de $P$ : alors $|f(x)| \to +\infty$ au voisinage de $\alpha$. Si $\alpha$ annule aussi $P$, il faut simplifier par $(x - \alpha)$ avant de conclure.
- **Horizontale** $y = L$ avec $L = \lim_{x\to\pm\infty} f(x)$ : si $\deg P < \deg Q$ alors $L = 0$ ; si $\deg P = \deg Q$ alors $L$ est le **quotient des coefficients du plus haut degré**.
- Si $\deg P = \deg Q + 1$, il n'y a pas d'asymptote horizontale mais une **asymptote oblique** $y = ax+b$, obtenue par division euclidienne : $f(x) = ax + b + \dfrac{R(x)}{Q(x)}$ avec $\deg R < \deg Q$. Si $\deg P \geq \deg Q + 2$, il n'y a ni asymptote horizontale ni asymptote oblique.

Exemple : $\dfrac{x^2 + 1}{x - 1} = x + 1 + \dfrac{2}{x - 1}$, donc $y = x + 1$ est asymptote oblique en $\pm\infty$.
:::

:::exemple Étude rapide de $f(x) = \dfrac{2x+1}{x-1}$
- Domaine : $\mathbb{R} \setminus \{1\}$.
- Asymptote verticale $x = 1$ (le numérateur vaut $3 \neq 0$ en $1$) ; degré égal, asymptote horizontale $y = \dfrac{2}{1} = 2$.
- Dérivée :

$$
f'(x) = \frac{2(x-1) - (2x+1)}{(x-1)^2} = \frac{-3}{(x-1)^2} < 0 \quad \text{partout sur le domaine}.
$$

- $f$ est donc strictement décroissante sur $]-\infty\,;\,1[$ **et** sur $]1\,;\,+\infty[$ — mais on ne peut pas dire « décroissante sur $\mathbb{R} \setminus \{1\}$ » : $f(0) = -1$ et $f(2) = 5$, donc $0 < 2$ et pourtant $f(0) < f(2)$.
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

$$
\sin(\pi - \theta) = \sin\theta, \qquad \cos(\pi - \theta) = -\cos\theta, \qquad \cos\!\left(\frac{\pi}{2} - \theta\right) = \sin\theta
$$
:::

:::formule Formules d'addition et de duplication
$$
\cos(a + b) = \cos a \cos b - \sin a \sin b, \qquad \sin(a + b) = \sin a \cos b + \cos a \sin b
$$

$$
\cos 2a = \cos^2 a - \sin^2 a = 2\cos^2 a - 1 = 1 - 2\sin^2 a, \qquad \sin 2a = 2 \sin a \cos a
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
3. Dans $[0\,;\,2\pi[$, utiliser le cercle : quand $|a| < 1$, il y a deux solutions ; on obtient ensuite toutes les solutions réelles en ajoutant $2k\pi$ ($k \in \mathbb{Z}$).

Règles : $\cos x = \cos x_0 \iff x = x_0 + 2k\pi$ ou $x = -x_0 + 2k\pi$ ; $\sin x = \sin x_0 \iff x = x_0 + 2k\pi$ ou $x = \pi - x_0 + 2k\pi$ ; $\tan x = \tan x_0 \iff x = x_0 + k\pi$.

Exemple : $\cos x = \dfrac{1}{2} = \cos\dfrac{\pi}{3}$. Les deux points du cercle d'abscisse $\dfrac12$ sont symétriques par rapport à l'axe des abscisses : dans $[0\,;\,2\pi[$, $x = \dfrac{\pi}{3}$ et $x = 2\pi - \dfrac{\pi}{3} = \dfrac{5\pi}{3}$ ; dans $\mathbb{R}$, $x = \pm\dfrac{\pi}{3} + 2k\pi$.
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
La **limite en $+\infty$** décrit le comportement au bout à droite du graphe ; la **limite en $a$** décrit le voisinage du point $x = a$ (souvent $\pm\infty$ au voisinage d'une asymptote verticale). Dans une étude de fonction, on calcule la limite à **chaque** borne du domaine, à gauche et à droite des valeurs interdites.
:::

## Ce qu'il faut retenir

- Polynôme : dérivé terme à terme, racines = facteurs, trinôme étudié via $\Delta$.
- Rationnelle : exclure les racines du dénominateur du domaine ; asymptotes verticales (racines de $Q$ qui n'annulent pas $P$), horizontales ($y = 0$ si $\deg P < \deg Q$, rapport des coefficients de tête si degrés égaux) et obliques (si $\deg P = \deg Q + 1$, par division euclidienne).
- $f' < 0$ sur un domaine troué ne signifie pas « décroissante sur le domaine entier ».
- Trigonométrie : $\sin^2 + \cos^2 = 1$, $\tan = \sin/\cos$, formules d'addition et de duplication, dérivées de $\sin$, $\cos$, $\tan$, périodicité $2\pi$ (et $\pi$ pour $\tan$).
- Équations trigonométriques : isoler $\sin$ ou $\cos$, solutions dans $[0\,;\,2\pi[$, puis $+2k\pi$ (attention aux deux solutions !).
- Puissances : domaine à préciser ($x^{-3}$ est définie sur $\mathbb{R}^*$, mais $x^{\alpha}$ avec $\alpha$ non entier seulement sur $]0\,;\,+\infty[$), dérivée $\alpha x^{\alpha-1}$.
- En $+\infty$ : $e^x$ domine $x^n$, qui domine $\ln x$ ; quotient de polynômes : comparer les degrés.
