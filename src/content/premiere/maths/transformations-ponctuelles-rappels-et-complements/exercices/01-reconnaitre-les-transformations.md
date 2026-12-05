---
titre: Reconnaître et exploiter une translation ou une homothétie
difficulte: 1
type: entrainement
indices:
  - Calcule d’abord les vecteurs $\overrightarrow{AA'}$ et $\overrightarrow{BB'}$ pour la première question.
  - Pour l’homothétie, cherche un centre $O$ tel que $\overrightarrow{OM'} = k\,\overrightarrow{OM}$ avec le même $k$ pour tous les points.
  - L’image d’un vecteur par $H(O\,;\,k)$ vaut $k$ fois ce vecteur : utilise-le pour le parallélisme et les rapports de longueurs.
---

## Énoncé

**Partie A — Translation**

Dans un repère orthonormé $(O\,;\,\vec{i},\vec{j})$, on considère les points $A(1\,;\,3)$, $B(5\,;\,1)$ et leurs images $A'(4\,;\,2)$, $B'(8\,;\,0)$ par une transformation $\mathcal{T}$.

1. Calculer les vecteurs $\overrightarrow{AA'}$ et $\overrightarrow{BB'}$.
2. En déduire que $\mathcal{T}$ est une translation. Donner son vecteur.
3. Donner les coordonnées du point image de $P(-2\,;\,7)$ par $\mathcal{T}$.

**Partie B — Homothétie**

Soient $O(1\,;\,-1)$, $M(3\,;\,5)$ et $M'(7\,;\,17)$.

4. Montrer qu’il existe un réel $k$ tel que $\overrightarrow{OM'} = k\,\overrightarrow{OM}$, et calculer $k$.
5. Dire quelle transformation envoie $M$ sur $M'$.
6. On considère ensuite le point $N(5\,;\,1)$ et son image $N'$ par la même homothétie. Calculer les coordonnées de $N'$.

**Partie C — Propriétés**

7. Si $A_1B_1C_1$ est le triangle image de $ABC$ par l’homothétie précédente (centre $O$, rapport $k$), que peut-on dire de $(AB)$ et $(A_1B_1)$ ? Que vaut le rapport $\dfrac{A_1B_1}{AB}$ ?

## Solution

**1.** Par définition, $\overrightarrow{AA'} = (x_{A'} - x_A\,;\,y_{A'} - y_A)$ :
$$
\overrightarrow{AA'} = (4 - 1\,;\,2 - 3) = (3\,;\,-1),
$$
$$
\overrightarrow{BB'} = (8 - 5\,;\,0 - 1) = (3\,;\,-1).
$$

**2.** On obtient $\overrightarrow{AA'} = \overrightarrow{BB'} = (3\,;\,-1)$ : les deux vecteurs d’image sont égaux. D’après la propriété caractéristique de la translation, $A'$ est l’image de $A$ par la translation de vecteur $\vec{u} = (3\,;\,-1)$ si et seulement si $\overrightarrow{AA'} = \vec{u}$ ; de même pour $B$. Comme le même vecteur convient aux deux points, $\mathcal{T}$ est la **translation de vecteur $\vec{u}(3\,;\,-1)$**.

**3.** On ajoute le vecteur de translation aux coordonnées de $P$ :
$$
P'(-2 + 3\,;\,7 + (-1)) = P'(1\,;\,6).
$$

**4.** Calculons $\overrightarrow{OM}$ et $\overrightarrow{OM'}$ :
$$
\overrightarrow{OM} = (3 - 1\,;\,5 - (-1)) = (2\,;\,6), \qquad
\overrightarrow{OM'} = (7 - 1\,;\,17 - (-1)) = (6\,;\,18).
$$
Or $(6\,;\,18) = 3 \times (2\,;\,6)$, donc bien
$$
\overrightarrow{OM'} = 3\,\overrightarrow{OM},
$$
ce qui donne $k = 3$. La condition est satisfaite : les deux coordonnées donnent le même rapport, la relation est donc vérifiée.

**5.** Puisque $\overrightarrow{OM'} = k\,\overrightarrow{OM}$ avec $k = 3$, la propriété caractéristique de l’homothétie nous donne : $M'$ est l’image de $M$ par **l’homothétie de centre $O(1\,;\,-1)$ et de rapport $k = 3$**.

**6.** L’expression analytique de cette homothétie est $x' = 1 + 3(x - 1)$ et $y' = -1 + 3(y + 1)$. Pour $N(5\,;\,1)$ :
$$
x_{N'} = 1 + 3(5 - 1) = 1 + 12 = 13, \qquad
y_{N'} = -1 + 3(1 + 1) = -1 + 6 = 5.
$$
Donc $N'(13\,;\,5)$.

**7.** L’homothétie envoie le vecteur $\overrightarrow{AB}$ en $k\,\overrightarrow{AB}$ : les vecteurs $\overrightarrow{A_1B_1}$ et $\overrightarrow{AB}$ sont proportionnels, donc les droites $(AB)$ et $(A_1B_1)$ sont **parallèles (ou confondues)**. De plus
$$
\frac{A_1B_1}{AB} = |k| = 3 :
$$
les longueurs sont multipliées par $3$, tandis que les aires le seraient par $k^2 = 9$.

:::remarque Contrôle
Les trois résultats sont cohérents entre eux : translation → vecteurs d’image égaux ; homothétie → rapport constant ; conservation du parallélisme et rapports de longueurs. Dans un exercice, écris toujours la propriété caractéristique sous la forme « si et seulement si » avant de conclure.
:::
