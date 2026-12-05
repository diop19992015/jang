---
titre: Barycentres et alignement de points
difficulte: 1
type: entrainement
indices:
  - Applique la formule du barycentre en x puis en y.
  - Pour l'alignement, compare les vecteurs issus d'un même point.
  - Vérifie ton résultat par une relation de type GA + GB + GC = 0.
---

## Énoncé

**1.** Soient $A(1\,;3)$ et $B(7\,;9)$.

a) Calculer les coordonnées du milieu $M$ de $[AB]$.
b) Calculer les coordonnées du point $G$ barycentre de $A$ et $B$ avec les masses $a=3$ et $b=1$.

**2.** Déterminer les coordonnées du barycentre $G$ de $A(2\,;0)$, $B(8\,;0)$ et $C(0\,;6)$ avec des masses égales à 1.

**3.** Déterminer les coordonnées du barycentre $G$ de $A(-2\,;4)$, $B(6\,;0)$ et $C(2\,;8)$ avec des masses égales.

**4.** Montrer que les points $P(1\,;2)$, $Q(3\,;6)$ et $R(5\,;10)$ sont alignés.

**5.** Si $G$ est le barycentre de $A$, $B$, $C$ (masses égales), montrer que $\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=\vec{0}$ à l’aide des coordonnées dans le cas du point 3.

## Solution

**1.** a) Le milieu $M$ :

$$
M\left(\frac{1+7}{2}\,;\frac{3+9}{2}\right)=(4\,;6).
$$

b) Le barycentre avec $a=3$ et $b=1$ (somme des masses $=4$) :

$$
G\left(\frac{3\times1+1\times7}{4}\,;\frac{3\times3+1\times9}{4}\right)=\left(\frac{3+7}{4}\,;\frac{9+9}{4}\right)=(2{,}5\,;4{,}5).
$$

$G$ est plus proche de $A$ (masse 3) que de $B$ (masse 1) : c’est cohérent.

**2.** Masses égales, somme $=3$ :

$$
G\left(\frac{2+8+0}{3}\,;\frac{0+0+6}{3}\right)=\left(\frac{10}{3}\,;2\right).
$$

**3.** Somme des masses $=3$ :

$$
G\left(\frac{-2+6+2}{3}\,;\frac{4+0+8}{3}\right)=(2\,;4).
$$

**4.** On calcule les vecteurs issus de $P$ :

$$
\overrightarrow{PQ}=(3-1\,;6-2)=(2\,;4), \qquad \overrightarrow{PR}=(5-1\,;10-2)=(4\,;8).
$$

Or $(4\,;8)=2\times(2\,;4)$, donc $\overrightarrow{PR}=2\overrightarrow{PQ}$ : les vecteurs sont proportionnels, donc $P$, $Q$, $R$ sont **alignés**.

**5.** Avec $G=(2\,;4)$, $A=(-2\,;4)$, $B=(6\,;0)$, $C=(2\,;8)$ :

$$
\overrightarrow{GA}=(-2-2\,;4-4)=(-4\,;0)
$$

$$
\overrightarrow{GB}=(6-2\,;0-4)=(4\,;-4)
$$

$$
\overrightarrow{GC}=(2-2\,;8-4)=(0\,;4)
$$

Somme :

$$
\overrightarrow{GA}+\overrightarrow{GB}+\overrightarrow{GC}=(-4+4+0\,;0-4+4)=(0\,;0)=\vec{0}.
$$

La relation est bien vérifiée : c’est la définition du barycentre à masses égales.
