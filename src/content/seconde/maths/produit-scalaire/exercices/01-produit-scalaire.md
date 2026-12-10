---
titre: Produit scalaire, angles et orthogonalité
difficulte: 1
type: entrainement
indices:
  - Calcule d'abord le produit scalaire en coordonnées.
  - Pour l'angle, divise par le produit des normes.
  - Pour prouver la perpendicularité, montre que le produit scalaire est nul.
---

## Énoncé

Soient $\vec{u}=(3\,;4)$ et $\vec{v}=(1\,;-2)$.

**1.** Calculer $\vec{u}\cdot\vec{v}$.

**2.** Calculer les normes $\|\vec{u}\|$ et $\|\vec{v}\|$.

**3.** Calculer $\cos\theta$ où $\theta$ est l’angle entre $\vec{u}$ et $\vec{v}$, puis donner l’angle au degré près (on pourra utiliser $\cos\theta\approx-0{,}45$).

**4.** Déterminer si les vecteurs $\vec{a}=(2\,;5)$ et $\vec{b}=(5\,;-2)$ sont perpendiculaires.

**5.** Soit $A(1\,;1)$, $B(4\,;5)$, $C(-2\,;8)$.

a) Calculer $\overrightarrow{AB}\cdot\overrightarrow{AC}$.
b) Conclure sur la nature du triangle $ABC$ (angle en $A$).

**6.** Dans un triangle $ABC$, on donne $AB=7$, $BC=8$ et $\widehat{B}=60°$. Calculer $AC$.

## Solution

**1.** Produit scalaire :

$$
\vec{u}\cdot\vec{v}=3\times1+4\times(-2)=3-8=-5.
$$

**2.** Normes :

$$
\|\vec{u}\|=\sqrt{3^2+4^2}=\sqrt{25}=5, \qquad
\|\vec{v}\|=\sqrt{1^2+(-2)^2}=\sqrt{5}.
$$

**3.** Cosinus de l’angle :

$$
\cos\theta=\frac{\vec{u}\cdot\vec{v}}{\|\vec{u}\|\,\|\vec{v}\|}=\frac{-5}{5\sqrt{5}}=-\frac{1}{\sqrt{5}}\approx-0{,}45.
$$

Le produit scalaire est négatif : l’angle est **obtus**. Avec $\cos\theta=-\dfrac{1}{\sqrt{5}}\approx-0{,}45$, on obtient :

$$
\theta\approx116{,}6°, \text{ soit environ } 117°.
$$

**4.** Calcul du produit scalaire :

$$
\vec{a}\cdot\vec{b}=2\times5+5\times(-2)=10-10=0.
$$

Le produit scalaire est nul et aucun des vecteurs n’est nul : $\vec{a}$ et $\vec{b}$ sont **perpendiculaires**.

**5.** a) Vecteurs :

$$
\overrightarrow{AB}=(4-1\,;5-1)=(3\,;4), \qquad
\overrightarrow{AC}=(-2-1\,;8-1)=(-3\,;7).
$$

Produit scalaire :

$$
\overrightarrow{AB}\cdot\overrightarrow{AC}=3\times(-3)+4\times7=-9+28=19.
$$

b) Le produit scalaire vaut $19>0$ : l’angle $\widehat{BAC}$ est **aigu**. Le triangle $ABC$ n’est pas rectangle en $A$ (cela ne dit rien sur les autres angles).

**6.** On utilise la relation d’Al-Khachi avec l’angle en $B$ :

$$
AC^2=AB^2+BC^2-2\times AB\times BC\times\cos B
$$

$$
AC^2=49+64-2\times7\times8\times\frac{1}{2}=113-56=57.
$$

Donc $AC=\sqrt{57}\approx7{,}55$.
