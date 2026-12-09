---
titre: Sujet type BFEM — Pyramide, section et échelle (d'après BFEM 2023)
difficulte: 3
type: bfem
annee: 2023
indices:
  - La hauteur de la pyramide est perpendiculaire au plan de la base : Pythagore s'applique.
  - Compare les deux rapports SI/SA et SJ/SB pour invoquer la réciproque de Thalès.
  - Échelle 1/2 : ÷2 en longueur, ÷4 en aire, ÷8 en volume.
---

## Énoncé

**1.** La figure $SABCD$ représente une pyramide de sommet $S$ dont la base est le carré $ABCD$ ($A$, $B$, $C$, $D$ sont des sommets consécutifs). Le pied de la hauteur est $A$ : le segment $[SA]$ est perpendiculaire au plan de la base. On donne $SA = 9$ cm, $AB = 6$ cm et $AD = 6$ cm.

*Description* : le carré $ABCD$ est posé à l'horizontale ; le sommet $S$ est situé au-dessus du sommet $A$.

a) Calcule le volume $V_1$ de la pyramide $SABCD$. *(1 pt)*

b) Calcule la longueur $SB$. *(1 pt)*

**2.** Soit $I$ un point de $[SA]$ tel que $SI = 6$ cm, et $J$ le point de $[SB]$ tel que $SJ = 2\sqrt{13}$ cm.

a) Montre que les droites $(IJ)$ et $(AB)$ sont parallèles. *(1,5 pt)*

b) Calcule la longueur $IJ$. *(0,5 pt)*

**3.** Le plan passant par $I$ et parallèle à la base découpe la pyramide.

a) Calcule le volume de la petite pyramide supérieure $SIJ\dots$. *(1 pt)*

b) Calcule le volume du tronc situé entre la section et la base. *(0,5 pt)*

**4.** Un artisan veut fabriquer des moules de forme identique à la petite pyramide de la question 3a, mais à l'échelle $\dfrac12$ (chaque longueur du moule vaut la moitié de celle de la petite pyramide).

a) Quel est le volume d'un moule ? *(1 pt)*

b) Combien de moules au plus peut-il remplir avec la matière du tronc ? *(1 pt)*

## Solution

**1. a)** La base est un carré d'aire $6\times6=36$ cm² :

$$
V_1=\frac13\times36\times9=108\ \text{cm}^3
$$

**b)** Le triangle $SAB$ est rectangle en $A$ (car $[SA]\perp$ plan de la base, donc $[SA]\perp(AB)$) :

$$
SB=\sqrt{SA^2+AB^2}=\sqrt{81+36}=\sqrt{117}=3\sqrt{13}\ \text{cm}
$$

**2. a)**

$$
\frac{SI}{SA}=\frac{6}{9}=\frac23 \qquad \frac{SJ}{SB}=\frac{2\sqrt{13}}{3\sqrt{13}}=\frac23
$$

Les deux rapports sont égaux et les points $S$, $I$, $A$ d'une part et $S$, $J$, $B$ d'autre part sont alignés dans le même ordre : d'après la **réciproque du théorème de Thalès**, $(IJ)\parallel(AB)$.

**b)** $IJ=\dfrac23\times AB=\dfrac23\times6=4$ cm.

**3. a)** La petite pyramide est la réduction de $SABCD$ de rapport $k=\dfrac23$ ; les volumes se réduisent avec le cube :

$$
V_{\text{petite}}=\left(\frac23\right)^3\times108=\frac{8}{27}\times108=32\ \text{cm}^3
$$

**b)**

$$
V_{\text{tronc}}=108-32=76\ \text{cm}^3
$$

**4. a)** À l'échelle $\dfrac12$, le volume est divisé par $2^3=8$ :

$$
V_{\text{moule}}=\frac{32}{8}=4\ \text{cm}^3
$$

**b)**

$$
n=\left\lfloor\frac{76}{4}\right\rfloor=19
$$

L'artisan peut couler **au maximum 19 moules**.
