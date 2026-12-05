---
titre: Positions relatives et orthogonalité dans l’espace
difficulte: 1
type: entrainement
indices:
  - Cherche les vecteurs directeurs ou normaux avant de conclure.
  - Pour perpendiculaire au plan : deux droites concourantes suffisent.
  - Pour l'intersection : trouve deux points communs aux deux plans.
---

## Énoncé

On considère un cube $ABCDEFGH$ de côté 2, posé sur le sol $(ABC)$, avec :
- $A(0\,;0\,;0)$, $B(2\,;0\,;0)$, $C(2\,;2\,;0)$, $D(0\,;2\,;0)$ pour le dessus,
- $E(0\,;0\,;2)$, $F(2\,;0\,;2)$, $G(2\,;2\,;2)$, $H(0\,;2\,;2)$ pour le dessous.

*(On suppose $z$ vertical, positif vers le bas ; les points $E$, $F$, $G$, $H$ sont sous $A$, $B$, $C$, $D$.)*

**1.** Donner un vecteur directeur de la droite $(AG)$.

**2.** Montrer que $(AG)$ est perpendiculaire à la droite $(BD)$ en calculant un produit scalaire.

**3.** Déterminer si la droite $(EF)$ est parallèle, sécante ou autre par rapport au plan $(ABCD)$, et justifier.

**4.** Déterminer la nature de la droite $(GH)$ par rapport au plan $(ABCD)$.

**5.** Deux plans $(ABCD)$ et $(EFGH)$ sont-ils parallèles ? Justifier.

## Solution

**1.** Vecteur directeur de $(AG)$ avec $A(0\,;0\,;0)$ et $G(2\,;2\,;2)$ :

$$
\overrightarrow{AG}=(2\,;2\,;2).
$$

On peut aussi prendre $(1\,;1\,;1)$ comme vecteur directeur (proportionnel).

**2.** Vecteur directeur de $(BD)$ avec $B(2\,;0\,;0)$ et $D(0\,;2\,;0)$ :

$$
\overrightarrow{BD}=(-2\,;2\,;0).
$$

Produit scalaire :

$$
\overrightarrow{AG}\cdot\overrightarrow{BD}=2\times(-2)+2\times2+2\times0=-4+4+0=0.
$$

Le produit scalaire est nul : $(AG)$ et $(BD)$ sont **perpendiculaires**.

**3.** $(EF)$ a pour vecteur $\overrightarrow{EF}=(2\,;0\,;0)$, qui est un vecteur de direction $(Ox)$. Le plan $(ABCD)$ a pour vecteur normal $\vec{n}=(0\,;0\,;1)$ (il est horizontal).

$$
\overrightarrow{EF}\cdot\vec{n}=2\times0+0\times0+0\times1=0.
$$

Donc $(EF)$ est parallèle au plan $(ABCD)$ (ou contenu dans lui). Comme le point $E(0\,;0\,;2)$ n’appartient pas au plan $z=0$ (car $2\neq0$), la droite $(EF)$ est **strictement parallèle** au plan $(ABCD)$.

**4.** De même, $\overrightarrow{GH}=(0-2\,;2-2\,;2-2)=(-2\,;0\,;0)$, de direction $(Ox)$ :

$$
\overrightarrow{GH}\cdot\vec{n}=0.
$$

Et $G(2\,;2\,;2)$ n’est pas dans $z=0$. Donc $(GH)$ est aussi **parallèle** au plan $(ABCD)$. D’ailleurs $(GH)\parallel(EF)$, ce qui est cohérent avec les arêtes opposées d’un cube.

**5.** Le plan $(ABCD)$ est le plan $z=0$ et $(EFGH)$ le plan $z=2$ : deux plans horizontaux différents. Ils n’ont aucun point commun (une même abscisse et ordonnée ne peut avoir deux ordonnées verticales différentes) : les plans $(ABCD)$ et $(EFGH)$ sont **parallèles**.

On peut aussi utiliser les vecteurs normaux : $\vec{n_1}=(0\,;0\,;1)$ et $\vec{n_2}=(0\,;0\,;1)$ sont proportionnels, et les plans ne sont pas confondus (les points n’ont pas la même $z$).
