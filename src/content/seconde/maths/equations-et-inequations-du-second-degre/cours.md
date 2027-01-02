---
titre: Équations et inéquations du second degré
accroche: Forme canonique et discriminant · Somme et produit des racines · Signe du trinôme
series: L1a, L1b, L'1, L2, LA, S1, S2, S3, S4, S5, STEG, STIDD
ordre: 7
duree: 45
demo: false
statut: publie
objectifs:
  - Forme canonique et discriminant
  - Somme et produit des racines
  - Signe du trinôme
partie: Les huit chapitres du programme
source: https://samacours.com/programmes/seconde/mathematiques
---

:::remarque À quoi ça sert au BAC ?
L’équation du second degré est au cœur de nombreux exercices : aire maximale, intersection de courbes, optimisation. Le discriminant $\Delta$, la somme et le produit des racines sont des outils attendus par le correcteur dans toutes les séries ; maîtriser le signe d’un trinôme permet aussi de résoudre des inéquations du second degré.
:::

## Discriminant et résolution

:::definition Trinôme du second degré
Soit $a$, $b$, $c$ des réels avec $a\neq0$ :

$$
P(x)=ax^2+bx+c
$$

L’équation associée est $ax^2+bx+c=0$.
:::

:::formule Discriminant
$$
\Delta=b^2-4ac
$$
:::

:::formule Résolution selon le signe de $\Delta$
- $\Delta>0$ : deux solutions distinctes $x_1=\dfrac{-b-\sqrt{\Delta}}{2a}$ et $x_2=\dfrac{-b+\sqrt{\Delta}}{2a}$ ;
- $\Delta=0$ : une solution double $x_0=-\dfrac{b}{2a}$ ;
- $\Delta<0$ : aucune solution dans $\mathbb{R}$.
:::

:::exemple Résoudre $x^2-5x+6=0$
$\Delta=25-24=1>0$, donc :

$$
x_1=\frac{5-1}{2}=2, \qquad x_2=\frac{5+1}{2}=3.
$$
:::

:::erreur Attention
Lorsque $\Delta<0$, dire « pas de solution » (et non « deux solutions complexes » au programme de Seconde). De plus, vérifier $a\neq0$ : si $a=0$, l’équation redevient du premier degré.
:::

## Forme canonique et sommet

:::formule Mise sous forme canonique
En complétant le carré :

$$
ax^2+bx+c=a\left(x+\frac{b}{2a}\right)^2-\frac{\Delta}{4a}
$$

La parabole a pour sommet $S\left(-\dfrac{b}{2a}\,;-\dfrac{\Delta}{4a}\right)$.
:::

:::methode Compléter le carré
1. Sortir $a$ : $a\left(x^2+\dfrac{b}{a}x\right)+c$.
2. Ajouter et retirer $\left(\dfrac{b}{2a}\right)^2$ à l’intérieur.
3. Reconnaître $(x+u)^2$.
:::

:::exemple
$x^2-6x+5=(x-3)^2-9+5=(x-3)^2-4$.
:::

## Somme et produit des racines

:::formule Relations de Viète
Si l’équation $ax^2+bx+c=0$ admet les racines $x_1$ et $x_2$ (avec $\Delta\geq0$) :

$$
x_1+x_2=-\frac{b}{a}, \qquad x_1\times x_2=\frac{c}{a}
$$
:::

:::methode Retrouver une équation à partir des racines
Si $x_1$ et $x_2$ sont connues :

$$
x^2-(x_1+x_2)x+x_1x_2=0
$$

Exemple : racines 2 et 3 → $x^2-5x+6=0$.
:::

:::exemple Utiliser Viète sans résoudre
Les racines de $2x^2-8x+3=0$ vérifient :

$$
x_1+x_2=\frac{8}{2}=4, \qquad x_1x_2=\frac{3}{2}.
$$

Par exemple, $x_1^2+x_2^2=(x_1+x_2)^2-2x_1x_2=16-3=13$.
:::

:::piege Le signe de la somme
La somme vaut $-b/a$ (attention au signe moins) et le produit $c/a$. Un oubli de signe sur $-b/a$ est la faute la plus fréquente dans ce type d’exercice.
:::

## Signe du trinôme

:::formule Théorème du signe
Pour $P(x)=ax^2+bx+c$ avec $\Delta>0$ et $a>0$ :

- $P(x)>0$ sur $]-\infty\,;x_1[\ \cup\ ]x_2\,;+\infty[$ ;
- $P(x)<0$ sur $]x_1\,;x_2[$ ;
- $P(x)=0$ en $x_1$ et $x_2$ (avec $x_1<x_2$).

Si $a<0$, les signes sont **inversés** : le trinôme est négatif à l’extérieur de l’intervalle.
:::

:::methode Résoudre une inéquation du second degré
1. Calculer $\Delta$ puis les racines $x_1<x_2$.
2. Si $\Delta<0$ : le trinôme ne s’annule pas, son signe est celui de $a$ partout.
3. Dessiner le tableau de signes (ou se rappeler l’allure de la parabole).
4. Lire la solution selon le signe demandé ($>$ ou $<$).
:::

:::exemple Résoudre $x^2-x-6>0$
$\Delta=1+24=25$, racines $x_1=-2$ et $x_2=3$. Comme $a=1>0$ :

$$
P(x)>0 \text{ sur } ]-\infty\,;-2[\ \cup\ ]3\,;+\infty[.
$$
:::

:::formule Tableau de signes
| $x$ | $-\infty$ |  | $x_1$ |  | $x_2$ |  | $+\infty$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $a$ |  | $+$ |  | $+$ |  | $+$ |  |
| $x-x_1$ |  | $-$ | $0$ | $+$ |  | $+$ |  |
| $x-x_2$ |  | $-$ |  | $-$ | $0$ | $+$ |  |
| $P(x)$ |  | $+$ | $0$ | $-$ | $0$ | $+$ |  |

Le signe de $P$ s’obtient en multipliant les signes des lignes.
:::

## Vocabulaire du chapitre

- **Trinôme** : $ax^2+bx+c$ avec $a\neq0$.
- **Discriminant** : $\Delta=b^2-4ac$.
- **Racine** : valeur de $x$ annulant le trinôme.
- **Forme canonique** : $a(x-\alpha)^2+\beta$, sommet $(\alpha\,;\beta)$.
- **Parabole** : courbe représentative d’une fonction du second degré.
- **Sommet et axe de symétrie** : le sommet est le point le plus haut ou le plus bas de la parabole ; l’axe de symétrie est la droite d’équation $x=-\dfrac{b}{2a}$.

## Ce qu’il faut retenir

- Calculer $\Delta$ avant tout : il donne le nombre de solutions.
- Racines : $x=\dfrac{-b\pm\sqrt{\Delta}}{2a}$, avec $a\neq0$.
- Somme $=-b/a$, produit $=c/a$ (Viète).
- La forme canonique donne le sommet de la parabole.
- Signe du trinôme : signe de $a$ à l’extérieur des racines, signe contraire entre elles ; si $\Delta<0$, signe de $a$ pour tout réel $x$.
- Toujours vérifier le sens de l’inéquation et les bornes ouvertes ou fermées.
