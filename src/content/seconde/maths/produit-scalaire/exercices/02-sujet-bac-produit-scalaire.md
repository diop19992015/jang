---
titre: Sujet type BAC — Produit scalaire et relations métriques
difficulte: 3
type: bac
annee: 2023
indices:
  - Exprime chaque vecteur en coordonnées avant de calculer le produit scalaire.
  - Utilise la condition u·v = 0 pour établir une perpendicularité.
  - Pour une longueur, applique la relation métrique avec le cosinus de l'angle donné.
---

## Énoncé

Dans un repère orthonormé $(O\,;\vec{i},\vec{j})$, on considère les points $A(0\,;0)$, $B(6\,;0)$, $C(2\,;4)$ et $D(8\,;4)$.

**Partie A — Calculs de produits scalaires**

1. Écrire les vecteurs $\overrightarrow{AB}$, $\overrightarrow{AC}$ et $\overrightarrow{BD}$.
2. Calculer $\overrightarrow{AB}\cdot\overrightarrow{AC}$.
3. Calculer $\overrightarrow{AB}\cdot\overrightarrow{BD}$ et en déduire une relation entre les directions $(AB)$ et $(BD)$.

**Partie B — Angle et orthogonalité**

4. Calculer les normes $\|\overrightarrow{AB}\|$ et $\|\overrightarrow{AC}\|$.
5. Calculer $\cos\widehat{BAC}$ et en déduire $\widehat{BAC}$.
6. Un vecteur $\vec{n}=(a\,;b)$ est perpendiculaire à $\overrightarrow{AC}$. Écrire une relation entre $a$ et $b$, puis donner un exemple de vecteur $\vec{n}$ non nul.

**Partie C — Relation métrique**

7. Le point $H$ est le projeté orthogonal de $C$ sur $(AB)$. Déterminer les coordonnées de $H$ et la longueur $CH$.
8. Calculer la longueur $BC$ en utilisant la relation métrique, puis vérifier par le calcul direct.

## Solution

**Partie A**

**1.**

$$
\overrightarrow{AB}=(6\,;0), \qquad
\overrightarrow{AC}=(2\,;4), \qquad
\overrightarrow{BD}=(8-6\,;4-0)=(2\,;4).
$$

**2.**

$$
\overrightarrow{AB}\cdot\overrightarrow{AC}=6\times2+0\times4=12.
$$

**3.**

$$
\overrightarrow{AB}\cdot\overrightarrow{BD}=6\times2+0\times4=12\neq0.
$$

Le produit scalaire n’est pas nul : $(AB)$ et $(BD)$ ne sont **pas perpendiculaires**. De plus, $\overrightarrow{BD}=\overrightarrow{AC}$ : les vecteurs sont égaux, donc $(BD)$ est parallèle à $(AC)$, ce qui est cohérent avec la figure $ABDC$ (un parallélogramme).

**Partie B**

**4.**

$$
\|\overrightarrow{AB}\|=\sqrt{6^2+0^2}=6, \qquad
\|\overrightarrow{AC}\|=\sqrt{2^2+4^2}=\sqrt{20}=2\sqrt{5}.
$$

**5.**

$$
\cos\widehat{BAC}=\frac{\overrightarrow{AB}\cdot\overrightarrow{AC}}{\|\overrightarrow{AB}\|\,\|\overrightarrow{AC}\|}=\frac{12}{6\times2\sqrt{5}}=\frac{12}{12\sqrt{5}}=\frac{1}{\sqrt{5}}=\frac{\sqrt{5}}{5}\approx0{,}447.
$$

Donc $\widehat{BAC}\approx63{,}4°$ (angle aigu, cohérent avec le produit scalaire positif).

**6.** $\vec{n}\perp\overrightarrow{AC} \iff \vec{n}\cdot\overrightarrow{AC}=0$ :

$$
2a+4b=0 \iff a=-2b.
$$

Un vecteur non nul : $b=1$ donne $\vec{n}=(-2\,;1)$. Vérification : $-2\times2+1\times4=0$ ✔.

**Partie C**

**7.** $(AB)$ est l’axe des abscisses ($y=0$). Le projeté orthogonal de $C(2\,;4)$ sur cette droite a la même abscisse que $C$ et pour ordonnée $0$ :

$$
H(2\,;0).
$$

La longueur $CH$ est la distance verticale :

$$
CH=|4-0|=4.
$$

**8.** Relation métrique dans le triangle $CBH$ rectangle en $H$ :

$$
BC^2=BH^2+CH^2.
$$

$BH=|6-2|=4$ et $CH=4$, donc :

$$
BC^2=16+16=32, \qquad BC=\sqrt{32}=4\sqrt{2}\approx5{,}66.
$$

Vérification par le calcul direct avec $B(6\,;0)$ et $C(2\,;4)$ :

$$
BC=\sqrt{(2-6)^2+(4-0)^2}=\sqrt{16+16}=\sqrt{32}=4\sqrt{2}. \checkmark
$$

:::remarque Ce que le correcteur attend
- Vecteurs correctement calculés (1 point).
- Produits scalaires avec interprétation du signe (1,5 points).
- Cosinus et angle avec formule complète (1,5 points).
- Condition d’orthogonalité $2a+4b=0$ et exemple (1 point).
- Projeté orthogonal et relation métrique avec vérification (2 points).
:::
