---
titre: "Transformations ponctuelles : rappels et compléments"
accroche: Homothétie et translation · Propriété caractéristique · Expression analytique
series: S1, S3, STIDD
ordre: 16
duree: 45
demo: false
objectifs:
  - Homothétie et translation
  - Propriété caractéristique
  - Expression analytique
---

:::remarque À quoi ça sert au BAC ?
Les transformations ponctuelles reviennent presque chaque année au BAC, souvent en première question d’un exercice de géométrie : on demande de reconnaître une translation ou une homothétie, d’en écrire l’expression analytique, ou d’en exploiter une propriété (alignement, milieu, parallélisme, rapport de longueurs). La propriété caractéristique permet de démontrer sans calcul lourd : ce sont des points rapides et sûrs à décrocher.
:::

## Rappels : vecteur et repère

Dans un repère orthonormé $(O\,;\vec{i},\vec{j})$, le vecteur $\overrightarrow{AB}$ a pour coordonnées $(x_B - x_A\,;\,y_B - y_A)$. Les deux transformations de ce chapitre se décrivent soit par un **vecteur** (translation), soit par un **centre et un rapport** (homothétie).

:::formule Égalité de deux vecteurs
$$
\overrightarrow{AB} = \overrightarrow{CD} \iff x_B - x_A = x_D - x_C \text{ et } y_B - y_A = y_D - y_C
$$
:::

## La translation

:::definition Translation
Soit $\vec{u}$ un vecteur du plan. La **translation** de vecteur $\vec{u}$, notée $T_{\vec{u}}$, est la transformation qui à tout point $M$ associe le point $M'$ tel que
$$
\overrightarrow{MM'} = \vec{u}.
$$
:::

:::formule Propriété caractéristique
$M'$ est l’image de $M$ par la translation de vecteur $\vec{u}$ **si et seulement si** $\overrightarrow{MM'} = \vec{u}$, autrement dit $M' = M + \vec{u}$.
:::

:::formule Expression analytique
Si $\vec{u}(a\,;\,b)$ et $M(x\,;\,y)$, alors
$$
M'(x+a\,;\,y+b).
$$
:::

:::exemple Image par une translation
Soit $\vec{u}(3\,;\,-2)$ et $M(1\,;\,5)$. Alors $M'(1+3\,;\,5-2) = M'(4\,;\,3)$.

Réciproquement, si $M(1\,;\,5)$ et $M'(5\,;\,1)$, alors $\overrightarrow{MM'} = (4\,;\,-4)$ : c’est bien la translation de vecteur $(4\,;\,-4)$ qui envoie $M$ sur $M'$.
:::

:::remarque Ce que la translation conserve
Une translation conserve les **distances**, les **angles**, les **alignements**, les **milieux** et le **parallélisme** : si $\overrightarrow{AB} = \overrightarrow{CD}$, cette égalité reste vraie après translation. Un segment et son image ont même longueur et sont parallèles (ou confondus).
:::

:::erreur Attention au sens du vecteur
Le vecteur va du **point de départ vers le point d’arrivée** : $\overrightarrow{MM'} \neq \overrightarrow{M'M}$. Si l’énoncé donne $\overrightarrow{M'M} = (2\,;\,3)$, alors $\vec{u} = (-2\,;\,-3)$.
:::

## L’homothétie

:::definition Homothétie
Soient $O$ un point du plan (le **centre**) et $k$ un réel (le **rapport**). L’**homothétie** de centre $O$ et de rapport $k$, notée $H(O\,;\,k)$, est la transformation qui à tout point $M$ associe le point $M'$ tel que
$$
\overrightarrow{OM'} = k\,\overrightarrow{OM}.
$$
:::

:::formule Propriété caractéristique
$M'$ est l’image de $M$ par $H(O\,;\,k)$ **si et seulement si** $\overrightarrow{OM'} = k\,\overrightarrow{OM}$. Si $k = 0$, tout point est envoyé en $O$.
:::

:::formule Expression analytique
Si $O(x_O\,;\,y_O)$, $M(x\,;\,y)$ et $M'(x'\,;\,y')$, alors
$$
x' = x_O + k(x - x_O), \qquad y' = y_O + k(y - y_O).
$$
Si $O$ est l’origine du repère : $M'(kx\,;\,ky)$.
:::

:::exemple Image par une homothétie
$O(1\,;\,2)$, $k = 3$ et $M(4\,;\,0)$ :
$$
x' = 1 + 3(4 - 1) = 10, \qquad y' = 2 + 3(0 - 2) = -4,
$$
donc $M'(10\,;\,-4)$.
:::

:::formule Effets des rapports particuliers
| Rapport $k$ | Effet de $H(O\,;\,k)$ |
| --- | --- |
| $k = 1$ | transformation **identique** : $M' = M$ |
| $k = 0$ | tous les points sont envoyés en $O$ |
| $k = -1$ | **symétrie centrale** de centre $O$ |
| $k = 2$ | les distances à $O$ sont **doublées** |
| $k = \dfrac{1}{2}$ | les distances à $O$ sont **divisées par 2** |
:::

:::formule Image d’un vecteur
Si $M_1'$ et $M_2'$ sont les images de $M_1$ et $M_2$ par $H(O\,;\,k)$, alors
$$
\overrightarrow{M_1'M_2'} = k\,\overrightarrow{M_1M_2}.
$$
Les droites $(M_1M_2)$ et $(M_1'M_2')$ sont donc **parallèles** (ou confondues) et les longueurs sont dans le rapport $|k|$.
:::

:::remarque Ce que l’homothétie conserve
L’homothétie conserve les **alignements**, le **parallélisme**, les **milieux**, les **rapports de longueurs** (en valeur absolue) et les **angles**. Les longueurs sont multipliées par $|k|$ et les **aires** par $k^2$.
:::

:::piege Le centre est le seul point fixe
Si $k \neq 1$, un point fixe vérifie $\overrightarrow{OM} = k\,\overrightarrow{OM}$, donc $(1-k)\overrightarrow{OM} = \vec{0}$ et $\overrightarrow{OM} = \vec{0}$ : le seul point fixe est $O$. Pour $k = 1$, tous les points sont fixes.
:::

## Reconnaître une transformation : méthode

:::methode Trois questions pour identifier la transformation
1. **Un vecteur constant ?** Si $\overrightarrow{MM'} = \vec{u}$ pour tout $M$, c’est une **translation** de vecteur $\vec{u}$.
2. **Un centre fixe ?** S’il existe $O$ tel que $\overrightarrow{OM'} = k\,\overrightarrow{OM}$, c’est une **homothétie** de centre $O$ et de rapport $k$.
3. Sinon, la transformation est une **composition** des deux (voir ci-dessous).
:::

:::exemple Application de la méthode
- $A(0\,;\,0) \mapsto A'(2\,;\,1)$, $B(4\,;\,2) \mapsto B'(6\,;\,3)$ : $\overrightarrow{AA'} = (2\,;\,1) = \overrightarrow{BB'}$ : vecteurs égaux, c’est la **translation** de vecteur $(2\,;\,1)$.
- $O(0\,;\,0)$, $M(2\,;\,4) \mapsto M'(6\,;\,12)$ : $\overrightarrow{OM'} = (6\,;\,12) = 3\,\overrightarrow{OM}$, donc $M'$ est l’image de $M$ par l’**homothétie** de centre $O$ et de rapport $3$.
:::

## Compositions simples

:::formule Compose de translations
$$
T_{\vec{v}} \circ T_{\vec{u}} = T_{\vec{u}+\vec{v}}
$$

La composée de deux translations est une translation, de vecteur la **somme** des vecteurs.
:::

:::formule Compose d’homothéties de même centre
$$
H(O\,;\,k') \circ H(O\,;\,k) = H(O\,;\,kk')
$$

Quand les centres coïncident, les rapports se **multiplient**.
:::

:::remarque Compose de deux symétries centrales
La composée de la symétrie centrale de centre $O$ puis de celle de centre $O'$ est la **translation** de vecteur $2\overrightarrow{OO'}$.

*Vérification :* $M \mapsto 2O - M \mapsto 2O' - (2O - M) = M + 2(O' - O)$.
:::

## Ce qu’il faut retenir

- **Translation** de vecteur $\vec{u}$ : $\overrightarrow{MM'} = \vec{u}$, donc $M'(x+a\,;\,y+b)$ si $\vec{u}(a\,;\,b)$.
- **Homothétie** de centre $O$ et de rapport $k$ : $\overrightarrow{OM'} = k\,\overrightarrow{OM}$, donc $x' = x_O + k(x-x_O)$ et $y' = y_O + k(y-y_O)$.
- $k = -1$ est une **symétrie centrale**, $k = 1$ l’identité : ces deux cas tombent souvent au BAC.
- L’homothétie envoie $\overrightarrow{M_1M_2}$ en $k\,\overrightarrow{M_1M_2}$ : parallélisme et rapports de longueurs se lisent aussitôt.
- Conserver : translation → distances, angles, milieux ; homothétie → alignements, parallélisme, rapports, angles ; **aires multipliées par $k^2$**.
- Pour reconnaître une transformation : chercher un **vecteur constant** (translation) ou un **centre fixe** avec $\overrightarrow{OM'} = k\,\overrightarrow{OM}$ (homothétie).
