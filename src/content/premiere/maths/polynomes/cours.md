---
titre: Polynômes
accroche: "Polynômes de degré au plus 4 · Trinôme du second degré · Factorisation : division euclidienne, identification · Tableau de signes"
series: L1a, L1b, L'1, L2, LA, S1, S3, STEG, STIDD
ordre: 2
duree: 45
demo: false
objectifs:
  - Polynômes de degré au plus 4
  - Trinôme du second degré
  - "Factorisation : division euclidienne, identification"
  - Tableau de signes
---

:::remarque À quoi ça sert au BAC ?
Les polynômes sont le langage de tout le programme d’analyse de Première : résoudre des équations, factoriser pour étudier un signe, dériver une fonction, étudier des variations. Le trinôme du second degré et le tableau de signes reviennent chaque année, que ce soit en algèbre pure ou dans un problème d’optimisation. C’est la base qui fait gagner les points « méthodiques » du sujet.
:::

## Rappels sur les polynômes

:::definition Polynôme
Un **polynôme** de variable $x$ est une expression de la forme
$$
P(x) = a_n x^n + a_{n-1} x^{n-1} + \dots + a_1 x + a_0
$$
où $a_n, \dots, a_0$ sont des réels, appelés **coefficients**. Si $a_n \neq 0$, le **degré** de $P$ est $n$, noté $\deg P = n$. Le coefficient $a_n$ est le **coefficient principal**.
:::

:::exemple Polynômes de degré au plus 4
- $Q(x) = 3$ : polynôme de degré $0$ (constante) ;
- $R(x) = 2x - 7$ : degré $1$ (polynôme du premier degré) ;
- $S(x) = -x^2 + 5x$ : degré $2$ ;
- $T(x) = x^4 - 3x^2 + 1$ : degré $4$ (les termes en $x^3$ et en $x$ ont un coefficient nul).
:::

:::remarque Terme dominant et signe à l’infini
Le terme de plus haut degré commande le comportement de $P$ quand $|x|$ est grand. Si $\deg P$ est **impair** et $a_n > 0$, alors $P(x) \to +\infty$ quand $x \to +\infty$ et $P(x) \to -\infty$ quand $x \to -\infty$. Si $\deg P$ est **pair** et $a_n > 0$, $P$ tend vers $+\infty$ aux deux extrémités.
:::

## Le trinôme du second degré

:::formule Forme canonique
Pour $a \neq 0$,
$$
ax^2 + bx + c = a\left(x + \frac{b}{2a}\right)^2 - \frac{\Delta}{4a}, \quad \text{avec} \quad \Delta = b^2 - 4ac.
$$

Le **discriminant** $\Delta = b^2 - 4ac$ décide du nombre de racines réelles.
:::

:::formule Résolution de $ax^2 + bx + c = 0$
- $\Delta > 0$ : deux racines réelles distinctes $x_1 = \dfrac{-b - \sqrt{\Delta}}{2a}$ et $x_2 = \dfrac{-b + \sqrt{\Delta}}{2a}$ ;
- $\Delta = 0$ : une racine réelle double $x_0 = -\dfrac{b}{2a}$ ;
- $\Delta < 0$ : aucune racine réelle.
:::

:::formule Somme et produit des racines
Si $x_1$ et $x_2$ sont les racines de $ax^2+bx+c$ :
$$
x_1 + x_2 = -\frac{b}{a}, \quad x_1 x_2 = \frac{c}{a}.
$$
:::

:::exemple Étude d’un trinôme
$Q(x) = x^2 - 6x + 5$. Ici $a = 1$, $b = -6$, $c = 5$, donc
$$
\Delta = 36 - 20 = 16 > 0, \quad \sqrt{\Delta} = 4,
$$
et les racines sont $x_1 = \dfrac{6-4}{2} = 1$, $x_2 = \dfrac{6+4}{2} = 5$. On factorise :
$$
x^2 - 6x + 5 = (x-1)(x-5).
$$
:::

:::erreur Erreurs sur le discriminant
1. Écrire $\Delta = b^2 + 4ac$ : c’est $b^2 - 4ac$.
2. Oublier le signe de $a$ dans la factorisation : $ax^2+bx+c = a(x-x_1)(x-x_2)$, pas $(x-x_1)(x-x_2)$.
3. Présenter le couple de racines dans le mauvais ordre : préciser $x_1 < x_2$.
:::

## Division euclidienne

:::formule Théorème de la division euclidienne
Soient $P$ et $D$ deux polynômes avec $D \neq 0$. Il existe un **unique** couple $(Q\,;\,R)$ de polynômes tel que
$$
P = D \times Q + R \quad \text{avec} \quad \deg R < \deg D.
$$
$Q$ est le **quotient**, $R$ le **reste**.
:::

:::methode Division rapide d’un polynôme par $(x - \alpha)$
1. Regarder le terme de plus haut degré : $a_n x^n \div x = a_n x^{n-1}$.
2. Multiplier le diviseur, soustraire, obtenir un nouveau polynôme.
3. Recommencer jusqu’à obtenir un reste de degré strictement inférieur à $1$, c’est-à-dire une constante.

Le reste est forcément une constante : $\deg R < \deg(x-\alpha) = 1$.
:::

:::formule Critère du reste
Le reste de la division de $P$ par $(x-\alpha)$ vaut $P(\alpha)$ : on a
$$
P(x) = (x-\alpha)Q(x) + P(\alpha).
$$

En particulier, $(x - \alpha)$ **divise** $P$ (le reste est nul) **si et seulement si** $P(\alpha) = 0$, c’est-à-dire si $\alpha$ est une racine de $P$.
:::

:::exemple Division par $(x - 2)$
$P(x) = x^3 - 3x^2 + 4$.

- $x^3 \div x = x^2$ ; $P - (x-2)x^2 = x^3 - 3x^2 + 4 - (x^3 - 2x^2) = -x^2 + 4$.
- $-x^2 \div x = -x$ ; $(-x^2 + 4) - (x-2)(-x) = -x^2 + 4 - (-x^2 + 2x) = -2x + 4$.
- $-2x \div x = -2$ ; $(-2x + 4) - (x-2)(-2) = -2x + 4 - (-2x + 4) = 0$.

Donc $P(x) = (x-2)(x^2 - x - 2) = (x-2)(x-2)(x+1)$ et $P(2) = 0$ $\checkmark$
:::

## Factorisation : méthodes complémentaires

:::methode Les quatre techniques de factorisation
1. **Facteur commun** : $xy + xz = x(y+z)$.
2. **Identités remarquables** :
   - $a^2 - b^2 = (a-b)(a+b)$
   - $a^2 + 2ab + b^2 = (a+b)^2$
   - $a^2 - 2ab + b^2 = (a-b)^2$
3. **Par regroupement** : on cherche à reconnaître une structure connue, souvent en réarrangeant les termes ou en complétant un carré.
4. **Par le discriminant** : on calcule $\Delta$ du trinôme et on écrit $ax^2+bx+c = a(x-x_1)(x-x_2)$.
:::

:::exemple Compléter un carré
Factoriser $P(x) = x^4 + 4$. On ajoute et on retranche $4x^2$ pour faire apparaître un carré (c’est l’**identité de Sophie Germain**) :
$$
x^4 + 4 = (x^4 + 4x^2 + 4) - 4x^2 = (x^2 + 2)^2 - (2x)^2 = (x^2 - 2x + 2)(x^2 + 2x + 2).
$$
Les deux facteurs ont un discriminant négatif ($\Delta = 4 - 8 = -4$) : $P$ ne s’annule pas sur $\mathbb{R}$, il est **positif** sur tout $\mathbb{R}$.
:::

:::piege Identifier sans deviner
Avant de conclure « c’est irréductible », vérifie toujours le discriminant du trinôme réduit : deux racines réelles signifient une factorisation possible. Le cas $x^4 + 4a^4$ demande de compléter le carré : c’est le piège classique des sujets de BAC.
:::

## Tableau de signes

:::definition Tableau de signes
Le **tableau de signes** d’un produit de facteurs donne le signe de chaque facteur, puis le signe du produit, sur chaque intervalle délimité par les **annulations** des facteurs.
:::

:::methode Construire un tableau de signes en 5 étapes
1. Écrire le produit factorisé.
2. Trouver l’ensemble d’annulation de **chaque** facteur (sur le domaine étudié).
3. Ranger les valeurs dans l’ordre croissant.
4. Remplir le signe de chaque facteur : un facteur linéaire $(x - \alpha)$ change de signe en $\alpha$ ; un carré $(x-\alpha)^2$ ou un facteur strictement positif est toujours $> 0$.
5. Déduire le signe du produit (produit des signes, $-$ si nombre impair de $-$).
:::

:::exemple Tableau de signes de $Q(x) = (x-1)(3-x)$
Facteurs : $x-1$ s’annule en $1$ (signe $-$ puis $+$), $3-x$ s’annule en $3$ (signe $+$ puis $-$).

| $x$ | $-\infty$ | | $1$ | | $3$ | | $+\infty$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $x - 1$ | | $-$ | $0$ | $+$ | | $+$ | |
| $3 - x$ | | $+$ | | $+$ | $0$ | $-$ | |
| $Q(x)$ | | $-$ | $0$ | $+$ | $0$ | $-$ | |

$Q(x) > 0$ sur $]1\,;\,3[$ et $Q(x) < 0$ sur $]-\infty\,;\,1[$ et $]3\,;\,+\infty[$.
:::

:::erreur Erreurs qui coûtent des points
1. Oublier le signe du coefficient $a$ quand le polynôme est écrit $a(x-x_1)(x-x_2)$ avec $a < 0$.
2. Ranger mal les valeurs : les bornes du tableau doivent être **croissantes**.
3. Changer le signe d’un facteur carré : $(x - 2)^2 \geq 0$ **toujours** (et $> 0$ sauf en $2$).
4. Laisser le tableau incomplet : le signe de $P$ doit figurer sur **toute** la ligne du bas.
:::

:::methode Lecture d’un tableau de signes
- $P(x) = 0$ exactement aux bornes marquées $0$ ;
- $P(x) > 0$ là où la ligne du bas porte $+$ ;
- Le tableau donne aussi les **intervalles de signe**, première étape de toute étude de fonction et de toute résolution d’inéquation.
:::

:::exemple Résolution d’une inéquation
Résoudre $(x-1)(3-x) > 0$. D’après le tableau : $x \in ]1\,;\,3[$.

On peut aussi raisonner par **signe de produit** : un produit est positif si ses deux facteurs ont le **même signe**. Deux cas :
- $x - 1 > 0$ et $3 - x > 0$, soit $x > 1$ et $x < 3$ : $x \in ]1\,;\,3[$ ;
- $x - 1 < 0$ et $3 - x < 0$, soit $x < 1$ et $x > 3$ : impossible.

Réponse : $x \in ]1\,;\,3[$.
:::

## Ce qu’il faut retenir

- Un polynôme de degré au plus $4$ se manipule comme une expression algébrique : développement, factorisation, division euclidienne.
- Le trinôme du second degré : $\Delta = b^2 - 4ac$ donne le nombre de racines ; $ax^2+bx+c = a(x-x_1)(x-x_2)$.
- Somme et produit des racines : $x_1 + x_2 = -\dfrac{b}{a}$ et $x_1 x_2 = \dfrac{c}{a}$.
- Division euclidienne par $(x-\alpha)$ : reste $= P(\alpha)$ ; $(x - \alpha)$ divise $P \iff P(\alpha) = 0$.
- Factoriser avant d’étudier un signe : facteur commun, identités remarquables, discriminant, complétion du carré.
- Le tableau de signes se lit de gauche à droite, avec des bornes croissantes, et le signe du **produit complet** en dernière ligne.
