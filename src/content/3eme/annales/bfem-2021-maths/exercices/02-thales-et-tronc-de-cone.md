---
titre: Sujet type BFEM — Thalès et tronc de cône (d'après BFEM 2021)
difficulte: 3
type: bfem
annee: 2021
indices:
  - Traduis d'abord chaque « parallèle » en un rapport de Thalès.
  - Dans le cône, l'angle donné est l'angle entre l'axe et la génératrice.
  - Le volume du tronc vaut le volume du cône moins celui du petit cône enlevé.
---

## Énoncé

**1.** Dans la figure, $PQR$ est un triangle rectangle en $R$ ; le point $S$ appartient au segment $[PR]$ et le segment $[ST]$ est parallèle à $[QR]$. On donne $SR = 5$ cm, $QR = 8$ cm et $ST = 3$ cm. On pose $PS = x$ et $PR = y$.

*Description* : $P$ est le sommet en haut, $R$ l'angle droit en bas à gauche, $Q$ en bas à droite ; $S$ est sur $[PR]$ et $[ST]$ part de $S$ vers $(QR)$ en restant parallèle à $(QR)$, $T$ étant sur le segment $[PQ]$.

a) Établis le système $\begin{cases}y=x+5\\\dfrac{x}{y}=\dfrac{3}{8}\end{cases}$. *(2 pts)*

b) Résous ce système. *(1 pt)*

c) Calcule le cosinus de l'angle $\widehat{SPT}$. *(1 pt)*

**2.** Un cône de révolution a pour base un cercle de rayon $r = 6$ cm et pour hauteur $h = 8$ cm.

a) Calcule la génératrice $g$ de ce cône. *(0,5 pt)*

b) Calcule le volume $V$ de ce cône ($\pi\approx3{,}14$). *(1 pt)*

c) Ce cône est sectionné par un plan parallèle à sa base, à mi-hauteur : détermine le volume du tronc obtenu. *(1,5 pt)*

d) On fait fondre un tronc plein de cire pour couler de petites bougies de volume $v=20$ cm³ chacune. Combien de bougies au maximum peut-on couler ? *(1 pt)*

## Solution

**1. a)** $S$ appartient à $[PR]$ : $PR=PS+SR$ donc $y=x+5$.
$(ST)\parallel(QR)$, d'après Thalès dans le triangle $PQR$ :

$$
\frac{PS}{PR}=\frac{ST}{QR} \;\Longrightarrow\; \frac{x}{y}=\frac{3}{8}
$$

**b)** Substitution : $\dfrac{x}{x+5}=\dfrac38$ donne $8x=3x+15$, soit $x=3$ cm, et $y=8$ cm.

**c)** Le triangle $PST$ est rectangle en $S$ (car $(ST)\parallel(QR)$ et $(QR)\perp(PR)$) :

$$
PT=\sqrt{PS^2+ST^2}=\sqrt{9+9}=3\sqrt2\ \text{cm}
$$

$$
\cos\widehat{SPT}=\frac{PS}{PT}=\frac{3}{3\sqrt2}=\frac{\sqrt2}{2} \;\Longrightarrow\; \widehat{SPT}=45°
$$

**2. a)** Pythagore dans le triangle rectangle formé par la hauteur, le rayon et la génératrice :

$$
g=\sqrt{r^2+h^2}=\sqrt{36+64}=\sqrt{100}=10\ \text{cm}
$$

**b)**

$$
V=\frac13\pi r^2h=\frac13\times3{,}14\times36\times8=301{,}44\ \text{cm}^3
$$

**c)** Le plan coupe à mi-hauteur : le petit cône enlevé a $h'=4$ cm et, par réduction de rapport $\dfrac12$, $r'=3$ cm. Son volume est

$$
V'=\frac13\times3{,}14\times9\times4=37{,}68\ \text{cm}^3
$$

Volume du tronc :

$$
V-V'=301{,}44-37{,}68=263{,}76\ \text{cm}^3
$$

(On retrouve $V\left(1-k^3\right)=301{,}44\times\dfrac78=263{,}76$ avec $k=\dfrac12$.)

**d)**

$$
\frac{263{,}76}{20}=13{,}188
$$

On peut couler **au maximum 13 bougies** (partie entière) : les 3,76 cm³ restants ne suffisent pas pour une quatorzième.
