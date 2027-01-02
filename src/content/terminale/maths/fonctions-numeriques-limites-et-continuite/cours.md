---
titre: "Fonctions numériques : limites et continuité"
accroche: Courbes asymptotes · Limite d’une fonction composée · Théorème des valeurs intermédiaires
series: S1, S3, STIDD
ordre: 20
duree: 45
demo: false
statut: publie
objectifs:
  - Courbes asymptotes
  - Limite d’une fonction composée
  - Théorème des valeurs intermédiaires
partie: Analyse
source: https://samacours.com/programmes/terminale/mathematiques
---

:::remarque À quoi ça sert au BAC ?
Les limites et la continuité sont le socle de toute question d'étude de fonction : elles permettent de justifier les asymptotes, de résoudre les formes indéterminées, de conclure à l'existence d'une solution d'une équation grâce au théorème des valeurs intermédiaires et de prolonger une fonction par continuité.
:::

## Rappels sur la limite d'une fonction

:::definition Limite en un point
On dit que $f$ admet la limite $\ell$ en $a$, et on écrit $\lim\limits_{x \to a} f(x) = \ell$, lorsque la valeur de $f(x)$ se rapproche indéfiniment de $\ell$ quand $x$ se rapproche de $a$ (sans prendre la valeur $a$).
:::

:::formule Propriétés algébriques
Si $\lim\limits_{x \to a} f(x) = \ell$ et $\lim\limits_{x \to a} g(x) = m$ (limites finies), alors :

- $\lim\limits_{x \to a} \big(f \pm g\big)(x) = \ell \pm m$ ;
- $\lim\limits_{x \to a} \big(f \times g\big)(x) = \ell \times m$ ;
- $\lim\limits_{x \to a} \left(\dfrac{f}{g}\right)(x) = \dfrac{\ell}{m}$ si $m \neq 0$ ;
- $\lim\limits_{x \to a} \big(f^n\big)(x) = \ell^n$.
:::

:::definition Limites infinies, limites à gauche et à droite
- $\lim\limits_{x \to a} f(x) = +\infty$ : $f(x)$ devient aussi grand qu'on veut quand $x$ se rapproche de $a$.
- Limite **à droite** ($x \to a^+$, avec $x > a$) et **à gauche** ($x \to a^-$, avec $x < a$) : $f$ admet une limite en $a$ si et seulement si ses limites à gauche et à droite existent et sont égales. Exemple : $\lim\limits_{x \to 0^-} \dfrac1x = -\infty$ et $\lim\limits_{x \to 0^+} \dfrac1x = +\infty$, donc $\dfrac1x$ n'a pas de limite en $0$.
:::

:::formule Opérations avec des limites infinies
Avec $\ell$ réel :

| Limite de $f$ | Limite de $g$ | Limite de $f + g$ | Limite de $f \times g$ |
| --- | --- | --- | --- |
| $\ell$ | $+\infty$ | $+\infty$ | $+\infty$ si $\ell > 0$, $-\infty$ si $\ell < 0$ |
| $+\infty$ | $+\infty$ | $+\infty$ | $+\infty$ |
| $-\infty$ | $-\infty$ | $-\infty$ | $+\infty$ |
| $+\infty$ | $-\infty$ | **forme indéterminée** | $-\infty$ |
| $0$ | $\pm\infty$ | $\pm\infty$ | **forme indéterminée** |

Quotient : si $g \to \pm\infty$ et $f \to \ell$, alors $\dfrac{f}{g} \to 0$ ; si $g \to 0$ en gardant un signe constant et $f \to \ell \neq 0$, alors $\dfrac{f}{g} \to \pm\infty$ (règle des signes).
:::

:::remarque Limites à l'infini
Les mêmes propriétés valent quand $x \to +\infty$ ou $x \to -\infty$. En $\pm\infty$, un **polynôme** a la même limite que son terme de plus haut degré : $\lim\limits_{x \to -\infty} (-2x^3 + x) = \lim\limits_{x \to -\infty} (-2x^3) = +\infty$. Pour un quotient de polynômes, on compare les **degrés** :

$$
\lim_{x \to +\infty} \frac{a_n x^n + \dots}{b_p x^p + \dots} =
\begin{cases}
0 & \text{si } n < p \\
\dfrac{a_n}{b_p} & \text{si } n = p \\
\pm \infty & \text{si } n > p
\end{cases}
$$

(dans le dernier cas, le signe est celui de $\dfrac{a_n}{b_p}$ ; en $-\infty$, il dépend aussi de la parité de $n - p$ : c'est la limite de $\dfrac{a_n}{b_p}x^{n-p}$.)
:::

:::formule Théorèmes de comparaison
- **Théorème des gendarmes** : si $g(x) \leq f(x) \leq h(x)$ au voisinage de $a$ et si $g$ et $h$ ont la même limite $\ell$ en $a$, alors $\lim\limits_{x \to a} f(x) = \ell$.
- **Minoration** : si $f(x) \geq g(x)$ et $\lim g = +\infty$, alors $\lim f = +\infty$. **Majoration** : si $f(x) \leq h(x)$ et $\lim h = -\infty$, alors $\lim f = -\infty$.

Exemple : pour $x > 0$, $-\dfrac1x \leq \dfrac{\sin x}{x} \leq \dfrac1x$, donc $\lim\limits_{x \to +\infty} \dfrac{\sin x}{x} = 0$.
:::

## Résoudre une forme indéterminée

:::definition Forme indéterminée
Une expression qui, telle quelle, ne permet pas de conclure : $\dfrac{0}{0}$, $\dfrac{\infty}{\infty}$, $\infty - \infty$, $0 \times \infty$. Le cas central au BAC est $\dfrac{0}{0}$ quand $x \to a$ ; pour $\dfrac{\infty}{\infty}$ ou $\infty - \infty$ en $\pm\infty$, on **factorise par le terme prépondérant**.
:::

:::methode Méthode face à $\dfrac{0}{0}$
1. Vérifier que le numérateur et le dénominateur s'annulent bien en $a$.
2. **Factoriser** le numérateur et le dénominateur par le facteur qui s'annule (ou **multiplier par le conjugué** s'il y a une racine).
3. Simplifier par ce facteur (qui n'est pas nul puisque $x \neq a$).
4. Calculer la limite de l'expression simplifiée.
:::

:::exemple Limite par factorisation
$$
\lim_{x \to 3} \frac{x^2 - 9}{x - 3} = \lim_{x \to 3} \frac{(x-3)(x+3)}{x-3} = \lim_{x \to 3} (x+3) = 6.
$$

Pour $x \neq 3$, le facteur $x-3$ se simplifie : c'est le point essentiel, $x$ n'atteint jamais $3$ dans la limite.
:::

:::exemple Limite par conjugué
$$
\lim_{x \to 0} \frac{\sqrt{x+4} - 2}{x} = \lim_{x \to 0} \frac{(x+4)-4}{x\big(\sqrt{x+4}+2\big)} = \lim_{x \to 0} \frac{x}{x\big(\sqrt{x+4}+2\big)} = \frac{1}{4}.
$$
:::

:::erreur Les erreurs qui coûtent des points
1. Calculer directement en remplaçant $x$ par $a$ dans une forme $\dfrac{0}{0}$ et écrire « $= 0$ » ou « $= 1$ » sans factoriser.
2. Simplifier par $x-3$ sans préciser que $x \neq 3$ (la limite ne concerne jamais la valeur en $a$).
3. Oublier de **développer** ou de **factoriser** avant de conclure : l'algèbre passe toujours avant la limite.
:::

## Courbes asymptotes

:::definition Asymptote verticale
La droite $x = a$ est asymptote verticale de $\mathcal{C}_f$ si

$$
\lim_{x \to a^-} f(x) = \pm\infty \quad \text{ou} \quad \lim_{x \to a^+} f(x) = \pm\infty .
$$

En pratique : $a$ est une valeur d'exclusion du domaine où $f$ diverge (dénominateur qui s'annule).
:::

:::definition Asymptote horizontale
La droite $y = \ell$ est asymptote horizontale si $\lim\limits_{x \to +\infty} f(x) = \ell$ ou $\lim\limits_{x \to -\infty} f(x) = \ell$ (avec $\ell$ fini).
:::

:::definition Asymptote oblique
La droite $y = mx + b$ ($m \neq 0$) est asymptote oblique de $\mathcal{C}_f$ en $+\infty$ si

$$
\lim_{x \to +\infty} \big(f(x) - (mx + b)\big) = 0 .
$$

**Méthode pour trouver $m$ et $b$** : si $\lim\limits_{x \to +\infty} \dfrac{f(x)}{x} = m \neq 0$ et $\lim\limits_{x \to +\infty} \big(f(x) - m x\big) = b$ (réel), alors $y = mx + b$ est asymptote oblique en $+\infty$. Le signe de $f(x) - (mx + b)$ donne la **position** de la courbe par rapport à l'asymptote. Même chose en $-\infty$.
:::

:::methode Rechercher toutes les asymptotes de $f(x) = \dfrac{2x^2+1}{x-1}$
1. **Verticales** : le dénominateur s'annule en $x=1$ ; $f(x) \to \pm\infty$ quand $x \to 1$, donc $x=1$ est asymptote verticale.
2. **À $+\infty$** : $\dfrac{f(x)}{x} \to 2 \neq 0$ et $f(x) - 2x = \dfrac{2x^2+1-2x(x-1)}{x-1} = \dfrac{2x+1}{x-1} \to 2$, donc $y = 2x+2$ est asymptote oblique.
3. **À $-\infty$** : même calcul, $y = 2x+2$.
:::

:::piege Confondre asymptote et limite finie
Si $\lim\limits_{x \to +\infty} f(x) = 5$, l'asymptote est la droite **horizontale** $y = 5$, jamais « $x = 5$ ». L'asymptote verticale s'écrit toujours $x = a$.
:::

## Limite d'une fonction composée

:::formule Théorème (limite d'une composée)
Soient $a$, $L$, $c$ des réels ou $\pm\infty$. Si

$$
\lim_{x \to a} f(x) = L \qquad \text{et} \qquad \lim_{X \to L} g(X) = c, \qquad \text{alors} \qquad \lim_{x \to a} g\big(f(x)\big) = c .
$$

Cas particulier : si $L$ est réel et $g$ est **continue en $L$**, alors $\lim\limits_{x \to a} g\big(f(x)\big) = g(L)$.
:::

:::remarque Cas des limites infinies
On pose $X = f(x)$ et on regarde le comportement de $g$ quand $X$ tend vers $L$ :

$$
\lim_{x \to 0^+} \frac{1}{\sqrt{x}} = +\infty \;\; (X = \sqrt{x} \to 0^+), \qquad
\lim_{x \to +\infty} e^{-x^2} = 0 \;\; (X = -x^2 \to -\infty \text{ et } e^X \to 0).
$$
:::

:::exemple Appliquer le théorème
Calculer $\lim\limits_{x \to 0} \ln(1+x^2)$.

La fonction $u \mapsto \ln u$ est continue en $1$ et $\lim\limits_{x \to 0} (1+x^2) = 1$. Donc

$$
\lim_{x \to 0} \ln(1+x^2) = \ln(1) = 0.
$$

Calculer $\lim\limits_{x \to +\infty} \dfrac{e^x}{x}$ : $e^x \to +\infty$ et $x \to +\infty$ ; on ne peut pas conclure avec le quotient (forme $\dfrac{\infty}{\infty}$) : ici $e^x$ croît bien plus vite que $x$, la limite vaut $+\infty$ (croissance comparée, chapitre suivant).
:::

:::erreur Composée mal maîtrisée
$\lim\limits_{x \to 0^+} \sin\!\left(\dfrac{1}{x}\right)$ **n'existe pas** : $X = \dfrac{1}{x}$ tend vers $+\infty$, mais $\sin X$ n'a **pas de limite** en $+\infty$ (elle oscille entre $-1$ et $1$). Le théorème de composition exige que la fonction extérieure ait une limite en $L$.
:::

## Continuité

:::definition Continuité en un point
$f$ est **continue en $a$** si $a$ appartient au domaine de $f$ et :

$$
\lim_{x \to a} f(x) = f(a).
$$

Autrement dit : calculer la limite revient à calculer la valeur.
:::

:::formule Continuité sur un intervalle
$f$ est continue sur $I$ si elle est continue en tout point intérieur de $I$ et continue « aux bornes » du côté de $I$.

Les fonctions usuelles sont continues sur tout leur domaine : polynômes ($\mathbb{R}$), $\dfrac{1}{x}$ ($\mathbb{R}^*$), $\sqrt{x}$ ($[0\,;\,+\infty[$), $\ln x$ ($]0\,;\,+\infty[$), $\sin$, $\cos$, $e^x$ ($\mathbb{R}$).
:::

:::formule Opérations conservent la continuité
Si $f$ et $g$ sont continues en $a$, alors $f \pm g$, $f \times g$ et $\dfrac{f}{g}$ (si $g(a) \neq 0$) sont continues en $a$. Si $f$ est continue en $a$ et $g$ continue en $f(a)$, alors $g \circ f$ est continue en $a$. Une fonction **dérivable** en $a$ est continue en $a$ (la réciproque est fausse : $x \mapsto |x|$ en $0$).
:::

:::methode Prouver la continuité d'une fonction rationnelle
1. Déterminer le domaine $D$ (exclure les zéros du dénominateur).
2. Pour tout $a \in D$ : écrire $\lim\limits_{x \to a} f(x)$, remplacer $x$ par $a$ (licite car le dénominateur ne s'annule pas).
3. Conclure : la limite vaut $f(a)$, donc $f$ est continue en $a$, donc sur $D$.
:::

:::exemple Fonction morceau par morceau
$$
f(x) =
\begin{cases}
\dfrac{x^2-4}{x-2} & \text{si } x \neq 2 \\[4pt]
k & \text{si } x = 2
\end{cases}
$$

Pour $x \neq 2$, $f(x) = x+2$, donc $\lim\limits_{x \to 2} f(x) = 4$. La fonction est continue en $2$ si et seulement si $k = 4$.
:::

:::definition Prolongement par continuité
Si $f$ n'est pas définie en $a$ mais admet en $a$ une limite **finie** $\ell$, la fonction $g$ définie par $g(x) = f(x)$ pour $x \neq a$ et $g(a) = \ell$ est continue en $a$ : c'est le **prolongement par continuité** de $f$ en $a$. Exemple : $x \mapsto \dfrac{\sin x}{x}$ se prolonge en $0$ par la valeur $1$.
:::

## Théorème des valeurs intermédiaires

:::formule TVI (théorème des valeurs intermédiaires)
Soit $f$ continue sur $[a\,;\,b]$. Pour tout réel $k$ compris entre $f(a)$ et $f(b)$, il existe au moins un réel $c \in [a\,;\,b]$ tel que :

$$
f(c) = k .
$$
:::

:::methode Démontrer l'existence d'une solution
1. Construire une fonction $f$ **continue** sur un intervalle $[a\,;\,b]$.
2. Calculer $f(a)$ et $f(b)$ et montrer qu'ils ont des **signes contraires** (équation $f(x)=0$) ou qu'un nombre donné est entre les deux.
3. Appliquer le TVI : il existe $c$ tel que $f(c) = 0$ (ou $f(c)=k$).
4. Si $f$ est **strictement monotone**, la solution est **unique**.
:::

:::exemple Existence et unicité
Montrer que l'équation $x^3 + x - 1 = 0$ admet une unique solution dans $[0\,;\,1]$.

Posons $f(x) = x^3 + x - 1$, polynôme donc continue sur $\mathbb{R}$.

- $f(0) = -1 < 0$ et $f(1) = 1 + 1 - 1 = 1 > 0$ : signes contraires, le TVI assure l'existence d'une solution $c \in [0\,;\,1]$.
- $f'(x) = 3x^2 + 1 > 0$ : $f$ est strictement croissante sur $\mathbb{R}$, donc la solution est **unique**.
:::

:::erreur Le TVI exige la continuité
Dire « $f(0) < 0 < f(1)$ donc il y a une solution » **sans** avoir vérifié la continuité est une faute. Exemple : la fonction qui vaut $-1$ en $0$, $1$ en $1$ et $0$ ailleurs n'est pas continue et peut « sauter » la valeur $0$ sans jamais l'atteindre.
:::

:::formule Théorème de la bijection
Si $f$ est **continue** et **strictement monotone** sur un intervalle $I$, alors $f$ réalise une **bijection** de $I$ sur l'intervalle $f(I)$ : pour tout $k \in f(I)$, l'équation $f(x) = k$ a **une unique** solution dans $I$.

Pour $I = [a\,;\,b]$ et $f$ croissante, $f(I) = [f(a)\,;\,f(b)]$ ; pour $I = \,]a\,;\,b[$, $f(I) = \,\big]\lim\limits_{a} f\,;\,\lim\limits_{b} f\big[$ (bornes inversées si $f$ est décroissante).
:::

:::remarque Fonction continue sur un segment
L'image d'un intervalle par une fonction continue est un intervalle. Si $f$ est continue sur $[a\,;\,b]$, elle y admet un **minimum** et un **maximum**, qui sont atteints : l'image de $[a\,;\,b]$ est un segment $[m\,;\,M]$.
:::

## Ce qu'il faut retenir

- Une limite se calcule **après** une simplification algébrique : face à $\dfrac{0}{0}$, factoriser ou conjuguer.
- À $+\infty$, pour un quotient de polynômes, comparer les **degrés**.
- **Asymptotes** : verticale $x = a$ si $f \to \pm\infty$ ; horizontale $y = \ell$ si limite finie à l'infini ; oblique $y = mx+b$ si $\dfrac{f(x)}{x} \to m \neq 0$ et $f(x) - mx \to b$.
- **Comparaison** : gendarmes pour une limite finie, minoration ou majoration pour une limite infinie.
- **Composée** : si $f \to L$ et $g(X) \to c$ quand $X \to L$, alors $g \circ f \to c$ ; si $g$ est continue en $L$, $c = g(L)$.
- **Prolongement par continuité** : limite finie en un point où $f$ n'est pas définie.
- **Continuité** en $a$ : $\lim\limits_{x \to a} f(x) = f(a)$ ; les sommes, produits, quotients et composées de fonctions continues restent continues.
- **TVI** : $f$ continue sur $[a\,;\,b]$ et $k$ entre $f(a)$ et $f(b)$ $\Rightarrow$ $\exists\, c \in [a\,;\,b]$ tel que $f(c) = k$ ; la stricte monotonie donne l'unicité (théorème de la bijection).
