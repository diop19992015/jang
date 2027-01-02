---
titre: Étude de fonction
accroche: Parité et éléments de symétrie · Asymptotes et branches paraboliques · Étude et représentation graphique
series: L1a, L1b, L'1, L2, LA, STEG
ordre: 8
duree: 45
demo: false
statut: publie
objectifs:
  - Parité et éléments de symétrie
  - Asymptotes et branches paraboliques
  - Étude et représentation graphique
partie: Analyse
source: https://samacours.com/programmes/terminale/mathematiques
---

:::remarque À quoi ça sert au BAC ?
L'étude de fonction est **la** question longue du sujet : $8$ à $10$ points sur $20$, toujours avec le même canevas (domaine, dérivée, variations, limites, parité, asymptotes, courbe). Savoir suivre la procédure étape par étape et rédiger chaque justification fait gagner plus de points que les calculs eux-mêmes.
:::

## Étape 1 : domaine et éléments de symétrie

:::formule Domaine de définition
Résoudre les interdits :

- dénominateur $\neq 0$ ;
- argument de $\ln$ $> 0$ ;
- argument de $\sqrt{\;}$ $\geq 0$.

Le domaine s'écrit sous forme d'**intervalles**.
:::

:::formule Parité
$f$ est **paire** si $D_f$ est symétrique et $f(-x) = f(x)$ pour tout $x \in D_f$ ;
$f$ est **impaire** si $D_f$ est symétrique et $f(-x) = -f(x)$ pour tout $x \in D_f$.

Une fonction paire admet une courbe **symétrique par rapport à l'axe des ordonnées** ; une fonction impaire, une courbe **symétrique par rapport à l'origine**.
:::

:::methode Tester la parité
1. Vérifier que $D_f$ est stable par opposé ($x \in D_f \Rightarrow -x \in D_f$). Si ce n'est pas le cas, $f$ n'est ni paire ni impaire.
2. Calculer $f(-x)$.
3. Comparer à $f(x)$ et à $-f(x)$ : ni l'un ni l'autre $\Rightarrow$ fonction **ni paire ni impaire** (c'est le cas le plus fréquent).
:::

:::exemple Parité de $f(x) = \dfrac{x}{1+x^2}$
$D_f = \mathbb{R}$, qui est symétrique. Pour tout $x$ :

$$
f(-x) = \frac{-x}{1+(-x)^2} = \frac{-x}{1+x^2} = -f(x).
$$

Donc $f$ est **impaire** : sa courbe est symétrique par rapport à l'origine.
:::

:::formule Autres éléments de symétrie
- Si $f(x + p) = f(x)$ pour tout $x$, alors $f$ est **périodique** de période $p$ (ex. $\sin x$, période $2\pi$).
- Si $f(a + x) = f(a - x)$ pour tout $x$, la courbe est symétrique par rapport à la **droite $x = a$**.
:::

## Étape 2 : limites aux bornes et asymptotes

:::formule Limites et comportement
Pour chaque borne $a$ du domaine (zéro de dénominateur, $0$, $\pm\infty$), calculer $\lim_{x \to a} f(x)$, avec le signe $+$ ou $-$ selon le côté étudié.
:::

:::formule Asymptotes verticales
Si $\lim\limits_{x \to a^-} f(x) = \pm\infty$ ou $\lim\limits_{x \to a^+} f(x) = \pm\infty$, alors la droite d'équation $x = a$ est une **asymptote verticale**.

En pratique : les racines du dénominateur (qui annulent aussi le numérateur ou non) sont des candidats naturels.
:::

:::formule Asymptotes horizontales
$$
\lim_{x \to +\infty} f(x) = L \Rightarrow y = L \text{ est asymptote horizontale à droite}
$$

$$
\lim_{x \to -\infty} f(x) = L' \Rightarrow y = L' \text{ est asymptote horizontale à gauche}
$$
:::

:::formule Asymptotes obliques
Si $\lim\limits_{x \to \pm\infty} \dfrac{f(x)}{x} = m \neq 0$ et que $\lim\limits_{x \to \pm\infty} \big(f(x) - m x\big) = p$, alors $y = mx + p$ est une **asymptote oblique**.

Les fonctions de la forme $f(x) = \dfrac{P(x)}{Q(x)}$ avec $\deg P = \deg Q + 1$ en admettent une.
:::

:::exemple Asymptotes de $f(x) = \dfrac{2x+1}{x-1}$
- $x = 1$ : $\lim\limits_{x \to 1^+} f(x) = +\infty$ et $\lim\limits_{x \to 1^-} f(x) = -\infty$ → asymptote verticale $x = 1$.
- En $+\infty$ : en divisant par $x$, $f(x) = \dfrac{2 + 1/x}{1 - 1/x} \to 2$ → asymptote horizontale $y = 2$.

Le même calcul en $-\infty$ donne aussi $y = 2$.
:::

:::remarque Comment trouver les asymptotes rapidement
1. **Verticales** : résoudre « dénominateur $= 0$ » puis calculer les limites (avec signe).
2. **Horizontales** : limite en $\pm\infty$ d'un quotient de polynômes de même degré = rapport des coefficients dominants.
3. **Obliques** : degré du numérateur = degré du dénominateur $+ 1$ : division euclidienne.
:::

## Étape 3 : dérivée, variations, branches infinies

:::formule Dérivée et variations
Calculer $f'(x)$, le factoriser, dresser le tableau de signes de $f'$, puis le **tableau de variations** avec les valeurs aux points critiques et les limites aux bornes.
:::

:::formule Branches infinies : les quatre cas
Lorsque $\lim\limits_{x \to +\infty} f(x) = \pm\infty$ (de même en $-\infty$), on étudie $\lim\limits_{x \to +\infty} \dfrac{f(x)}{x}$ :

- $\dfrac{f(x)}{x} \to \pm\infty$ : **branche parabolique de direction $(Oy)$** (exemple : $x^2$) ;
- $\dfrac{f(x)}{x} \to 0$ : **branche parabolique de direction $(Ox)$** (exemple : $\sqrt{x}$) ;
- $\dfrac{f(x)}{x} \to a \neq 0$ et $f(x) - ax \to \pm\infty$ : **branche parabolique de direction la droite $y = ax$** ;
- $\dfrac{f(x)}{x} \to a \neq 0$ et $f(x) - ax \to b$ (réel) : **asymptote oblique** $y = ax + b$.
:::

:::formule Parabole asymptote
Si $\lim\limits_{x \to \pm\infty} \big(f(x) - (ax^2 + bx + c)\big) = 0$ avec $a \neq 0$, on dit que la parabole $\mathcal{P} : y = ax^2 + bx + c$ est **asymptote** à la courbe de $f$ en $\pm\infty$ : la courbe s'en approche indéfiniment.
:::

:::methode Parabole asymptote d'un quotient
Pour $f(x) = \dfrac{P(x)}{D(x)}$ avec $\deg P = \deg D + 2$ :

1. Effectuer la **division euclidienne** : $P = D \times Q + R$ avec $\deg R < \deg D$.
2. $f(x) = Q(x) + \dfrac{R(x)}{D(x)}$ avec $\dfrac{R(x)}{D(x)} \to 0$ : la parabole asymptote est $y = Q(x)$ (de degré $2$).
:::

:::exemple Parabole asymptote
$$
f(x) = \frac{x^4 + 1}{x^2} = x^2 + \frac{1}{x^2}, \qquad f(x) - x^2 = \frac{1}{x^2} \xrightarrow[x \to \pm\infty]{} 0.
$$

La parabole $y = x^2$ est asymptote à $\mathcal{C}_f$ en $\pm\infty$. Comme $\dfrac{f(x)}{x} \to \pm\infty$, la courbe présente aussi une branche parabolique de direction $(Oy)$.
:::

:::erreur Ne pas mélanger les mots
- Une **asymptote oblique** est une droite dont la courbe se rapproche ; une **parabole asymptote** est une courbe dont elle se rapproche.
- Une **branche parabolique** indique seulement une **direction** ($(Oy)$, $(Ox)$ ou $y = ax$) dans laquelle la courbe part à l'infini, **sans** s'approcher d'une droite.
:::

## Étape 4 : représentation graphique

:::methode Construire la courbe au BAC
1. Tracer les **asymptotes** en tirets (verticales puis horizontales/obliques).
2. Placer les **points particuliers** : intersections aux axes, extremums, points dont la tangente est horizontale.
3. Reporter les **limites** : ce que fait la courbe aux bornes et en $\pm\infty$.
4. Relier en respectant le sens de variation de chaque morceau et la symétrie (parité).
5. Vérifier la cohérence : la courbe ne coupe **jamais** une asymptote verticale ; elle peut couper une asymptote horizontale ou oblique, mais s'en rapproche en $\pm\infty$. La **position** de la courbe par rapport à l'asymptote s'obtient par le signe de $f(x) - (ax+b)$.
:::

:::exemple Étude complète — $f(x) = \dfrac{x^2}{x-1}$
- **Domaine** : $\mathbb{R} \setminus \{1\}$.
- **Parité** : $D_f$ n'est pas symétrique ($-1 \in D_f$ mais $1 \notin D_f$) → ni paire ni impaire.
- **Asymptotes** : $x = 1$ (verticale) ; division : $\dfrac{x^2}{x-1} = x + 1 + \dfrac{1}{x-1}$, donc asymptote oblique $y = x + 1$ ; pas d'asymptote horizontale.
- **Dérivée** : $f'(x) = \dfrac{2x(x-1) - x^2}{(x-1)^2} = \dfrac{x(x-2)}{(x-1)^2}$ : nulle en $0$ et $2$.
- **Variations** : maximum local en $0$ : $f(0) = 0$ ; minimum local en $2$ : $f(2) = 4$.
- **Position** : $f(x) - (x+1) = \dfrac{1}{x-1}$, qui tend vers $0$ en $\pm\infty$ (d'où l'asymptote oblique, car le degré du numérateur dépasse de $1$ celui du dénominateur). Cette différence est positive pour $x > 1$ (courbe au-dessus de l'asymptote) et négative pour $x < 1$ (courbe au-dessous).

La courbe passe par $(0\,;\,0)$ et $(2\,;\,4)$. Elle admet pour **centre de symétrie** le point $\Omega(1\,;\,2)$, intersection des deux asymptotes : on vérifie que $f(2 - x) + f(x) = 4$ pour tout $x \neq 1$.
:::

## Méthode générale de l'étude complète

:::methode Les 8 questions types du BAC (dans l'ordre)
1. Domaine de définition.
2. Limites aux bornes et asymptotes.
3. Dérivée et signe.
4. Tableau de variations et extremums.
5. Parité (et période).
6. Équations et inéquations : $f(x) = k$, $f(x) \leq k$ (lecture du tableau).
7. Représentation graphique (asymptotes en tirets, points particuliers).
8. Branches infinies, position par rapport à une asymptote ou centre de symétrie (si demandé).
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier les **limites aux bornes du domaine** (signe $+$ ou $-$ selon le côté).
2. Écrire une asymptote verticale sans calculer la limite.
3. Représenter la courbe **à la main libre** sans avoir tracé les asymptotes en tirets ni placé les points particuliers.
4. Conclure sur la parité sans vérifier d'abord la **symétrie du domaine**.
5. Confondre asymptote oblique (droite), parabole asymptote (courbe) et branche parabolique (simple direction).
:::

## Ce qu'il faut retenir

- Procédure en 4 temps : **domaine $\to$ limites/asymptotes $\to$ dérivée/variations $\to$ graphique**.
- Parité : domaine symétrique **puis** $f(-x) = \pm f(x)$ ; sinon « ni paire ni impaire ».
- Asymptote verticale $x = a$ si limite infinie ; horizontale $y = L$ si limite finie en $\pm\infty$ ; oblique $y = mx + p$ si $f(x)/x \to m \neq 0$.
- Branches infinies : étudier $\dfrac{f(x)}{x}$ puis $f(x) - ax$ ; pour un quotient avec $\deg P = \deg Q + 2$, la division euclidienne donne une parabole asymptote.
- Centre de symétrie $\Omega(a\,;\,b)$ : $f(2a - x) + f(x) = 2b$ pour tout $x$ du domaine.
- Le tableau de variations doit mentionner **valeurs aux points critiques + limites aux bornes**.
- Sur le graphique : asymptotes en tirets, points particuliers, respect des limites.
