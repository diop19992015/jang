---
titre: Calcul dans ℝ
accroche: Fractions et radicaux · Égalités remarquables, développer et factoriser · Valeur absolue et intervalles · Équations et inéquations du premier degré
series: L1a, L1b, L'1, L2, LA, S1, S2, S3, S4, S5, STEG, STIDD
ordre: 1
duree: 45
demo: false
statut: publie
objectifs:
  - Fractions et radicaux
  - Égalités remarquables, développer et factoriser
  - Valeur absolue et intervalles
  - Équations et inéquations du premier degré
partie: Les huit chapitres du programme
source: https://samacours.com/programmes/seconde/mathematiques
---

:::remarque À quoi ça sert au BAC ?
Ce chapitre est l’outil de base de toute la mathématique de Seconde : sans maîtrise des fractions, des radicaux et des égalités remarquables, aucun exercice de fonctions, d’équations ou de statistiques n’est traitable. Au BAC, ces notions reviennent toujours, soit directement (résoudre une équation, simplifier une expression), soit dans la « boîte à outils » des exercices de spécialité.
:::

## Fractions

:::definition Fractions
Soient $a$ et $b$ des réels avec $b \neq 0$. La fraction $\dfrac{a}{b}$ est le quotient de $a$ par $b$. Les fractions sont égales si et seulement si leurs produits en croix sont égaux :
$$
\frac{a}{b}=\frac{c}{d} \iff a d=b c.
$$
:::

:::methode Calculer avec des fractions
1. **Addition et soustraction** : mettre au même dénominateur, puis additionner les numérateurs.
2. **Multiplication** : multiplier numérateurs entre eux et dénominateurs entre eux.
3. **Division** : multiplier par l’inverse du diviseur (le diviseur ne doit pas être nul).
:::

:::exemple Simplifier une expression
$$
\frac{2}{3}-\frac{1}{6}+\frac{3}{4}=\frac{8}{12}-\frac{2}{12}+\frac{9}{12}=\frac{15}{12}=\frac{5}{4}.
$$
:::

:::erreur Attention
Ne jamais additionner les dénominateurs ! $\dfrac{2}{3}+\dfrac{1}{3}=\dfrac{3}{3}=1$ et non $\dfrac{2}{6}$. Le dénominateur commun ne s’additionne pas, seuls les numérateurs s’additionnent une fois le dénominateur commun trouvé.
:::

## Radicaux

:::formule Propriétés des racines carrées
Pour tous réels $a \geq 0$ et $b \geq 0$ :
- $\sqrt{a}\times\sqrt{b}=\sqrt{ab}$
- $\dfrac{\sqrt{a}}{\sqrt{b}}=\sqrt{\dfrac{a}{b}}$ (avec $b>0$)
- $\left(\sqrt{a}\right)^2=a$
- $\sqrt{a^2}=|a|$ (égal à $a$ si $a\geq 0$, à $-a$ si $a<0$)
:::

:::methode Simplifier un radical
1. Décomposer le radicande en produits de facteurs premiers.
2. Sortir du radical tout facteur présent en paire.
3. Rationaliser au besoin en multipliant par le conjugué.

Exemple : $\sqrt{72}=\sqrt{36\times 2}=6\sqrt{2}$ et $\dfrac{1}{\sqrt{3}}=\dfrac{\sqrt{3}}{\sqrt{3}\times\sqrt{3}}=\dfrac{\sqrt{3}}{3}$.
:::

:::piege Le piège de $\sqrt{a+b}$
On a $\sqrt{a+b}\neq\sqrt{a}+\sqrt{b}$ en général. Ainsi $\sqrt{9+16}=\sqrt{25}=5$, alors que $\sqrt{9}+\sqrt{16}=3+4=7$. Les racines ne se distribuent pas sur les sommes.
:::

## Puissances

:::formule Règles de calcul sur les puissances
Pour tous réels $a$ et $b$ non nuls et tous entiers relatifs $m$ et $n$ :
- $a^m\times a^n=a^{m+n}$ et $\dfrac{a^m}{a^n}=a^{m-n}$
- $\left(a^m\right)^n=a^{mn}$
- $(ab)^n=a^nb^n$ et $\left(\dfrac{a}{b}\right)^n=\dfrac{a^n}{b^n}$
- $a^0=1$ et $a^{-n}=\dfrac{1}{a^n}$
:::

:::exemple Écriture scientifique
Tout nombre décimal non nul s’écrit $a\times10^n$ avec $1\leq |a|<10$ et $n$ entier relatif. Ainsi $0{,}00052=5{,}2\times10^{-4}$ et $\dfrac{6\times10^{5}}{3\times10^{-2}}=2\times10^{7}$.
:::

:::piege Puissance d’une somme
$(a+b)^2\neq a^2+b^2$ et $2^3\times 2^4=2^7$ (et non $2^{12}$ ni $4^7$) : on additionne les exposants d’une même base, on ne les multiplie pas.
:::

## Égalités remarquables, développer, factoriser

:::formule Les trois égalités remarquables
- $(a+b)^2=a^2+2ab+b^2$
- $(a-b)^2=a^2-2ab+b^2$
- $(a-b)(a+b)=a^2-b^2$
:::

:::methode Développer et factoriser
- **Développer** : appliquer les égalités remarquables ou la distributivité, puis regrouper les termes de même degré.
- **Factoriser** : écrire l’expression comme un produit de facteurs. On repère d’abord un facteur commun, puis les égalités remarquables.

Exemple : $x^2-9=(x-3)(x+3)$, et $x^2+6x+9=(x+3)^2$.
:::

:::exemple Développer puis factoriser
$$
(x+2)^2-3x = x^2+4x+4-3x = x^2+x+4.
$$
$$
x^2+x+4 \text{ ne se factorise pas sur } \mathbb{R} \text{ (discriminant } 1-16=-15<0).
$$
:::

## Valeur absolue et intervalles

:::definition Valeur absolue
Pour tout réel $x$, $|x|$ est la distance de $x$ à l’origine : $|x|=x$ si $x \geq 0$ et $|x|=-x$ si $x<0$.
:::

:::formule Équations et inéquations avec la valeur absolue
Pour $a \geq 0$ :
- $|x|=a \iff x=a$ ou $x=-a$
- $|x|\leq a \iff -a\leq x\leq a$
- $|x|\geq a \iff x\leq -a$ ou $x\geq a$
:::

:::exemple Résoudre $|x-3|=5$
$x-3=5$ ou $x-3=-5$, donc $x=8$ ou $x=-2$.
:::

:::definition Intervalles
| Notation | Ensemble |
| --- | --- |
| $[a\,;b]$ | $a\leq x\leq b$ |
| $[a\,;b[$ | $a\leq x<b$ |
| $]a\,;b]$ | $a<x\leq b$ |
| $]a\,;b[$ | $a<x<b$ |
| $[a\,;+\infty[$ | $x\geq a$ |
| $]-\infty\,;b[$ | $x<b$ |
:::

:::erreur Attention
$]-\infty\,;a]$ s’écrit avec un crochet fermé vers $a$ (borne incluse) et un crochet **ouvert** du côté de $-\infty$ : l’infini n’est jamais atteint, donc le crochet est toujours tourné vers l’extérieur. Ne confonds pas $[a\,;b[$ et $]a\,;b]$.
:::

## Équations du premier degré à une inconnue

:::definition Équation du premier degré
Une équation du premier degré à une inconnue $x$ s’écrit $ax+b=0$ avec $a\neq 0$. Elle admet une unique solution $x=-\dfrac{b}{a}$.
:::

:::methode Résoudre une équation
1. Développer et réduire si nécessaire.
2. Regrouper tous les termes contenant $x$ d’un côté et les autres de l’autre.
3. Factoriser $x$, puis diviser par le coefficient (non nul).

Exemple : $3x+7=2x-5$ donne $3x-2x=-5-7$, donc $x=-12$.
:::

:::exemple Équation avec fractions
$$
\frac{x}{2}+\frac{x-1}{3}=5 \iff 3x+2(x-1)=30 \iff 5x-2=30 \iff x=\frac{32}{5}.
$$
:::

## Inéquations du premier degré

:::formule Règle de résolution
Résoudre $ax+b>0$ se fait comme une équation, **sauf** : si $a<0$, on inverse le sens de l’inéquation en divisant par $a$.

Exemple : $-2x+6>0 \iff -2x>-6 \iff x<3$.
:::

:::methode Résoudre une inéquation et donner la solution sur ℝ
1. Développer, réduire, isoler le terme en $x$.
2. Diviser par le coefficient en inversant le sens si ce coefficient est négatif.
3. Écrire la solution sous forme d’intervalle.

Exemple : $5-3x\leq 2 \iff -3x\leq -3 \iff x\geq 1$, soit $[1\,;+\infty[$.
:::

:::piege Le changement de sens
Le seul cas où le sens change, c’est lors d’une multiplication ou d’une division par un **négatif**. Diviser par un nombre négatif inverse l’inéquation : c’est la faute qui coûte le plus de points dans ce chapitre.
:::

:::exemple Enchaînement complet
Résoudre $|2x-1|\leq 7$.

$$
-7\leq 2x-1\leq 7 \iff -6\leq 2x\leq 8 \iff -3\leq x\leq 4.
$$

La solution est l’intervalle $[-3\,;4]$.
:::

## Vocabulaire du chapitre

- **Rationnel** : nombre qui s’écrit $\dfrac{p}{q}$ avec $p, q \in \mathbb{Z}$ et $q\neq 0$.
- **Irrationnel** : réel qui n’est pas rationnel ($\sqrt{2}$, $\pi$…).
- **Développer** : transformer un produit en somme.
- **Factoriser** : transformer une somme en produit.
- **Égalité remarquable** : identité vraie pour toutes les valeurs des lettres.
- **Ensemble de définition** : ensemble des valeurs où l’expression a un sens.

## Ce qu’il faut retenir

- Les fractions : même dénominateur pour additionner, inverse pour diviser.
- Les radicaux : $\sqrt{a^2}=|a|$, et $\sqrt{a+b}\neq\sqrt{a}+\sqrt{b}$.
- Les puissances : $a^m\times a^n=a^{m+n}$, $a^{-n}=\dfrac{1}{a^n}$, écriture scientifique $a\times10^n$ avec $1\leq|a|<10$.
- Les trois égalités remarquables sont la base du développement et de la factorisation.
- La valeur absolue donne deux cas à traiter, ou un encadrement.
- Une équation du premier degré a une unique solution ; une inéquation a une solution en intervalle.
- Attention au **changement de sens** quand on multiplie ou on divise par un négatif.
