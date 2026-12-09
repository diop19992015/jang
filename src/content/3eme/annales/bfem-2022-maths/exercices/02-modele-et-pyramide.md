---
titre: Sujet type BFEM — Achat, système et pyramide (d'après BFEM 2022)
difficulte: 3
type: bfem
annee: 2022
indices:
  - Traduis « nombre total » et « budget total » en deux relations distinctes.
  - Dans la résolution graphique, retiens uniquement les points à coordonnées entières.
  - Pour la pyramide, trouve d'abord l'aire de la base avec la formule du volume.
---

## Énoncé

**1. Marché de Thiès.** Une association achète des sacs de riz et des cartons d'huile pour une distribution. Un sac de riz coûte 6 000 F et un carton d'huile 4 500 F. L'association veut 20 colis pour 105 000 F. On note $x$ le nombre de sacs de riz et $y$ celui des cartons d'huile.

a) Traduis la situation par un système d'équations. *(1 pt)*

b) Résous ce système. *(1,5 pt)*

**2.** L'association reçoit ensuite une commande d'**au moins** 20 colis, sans dépasser 135 000 F.

a) Écris le système d'inéquations correspondant. *(1 pt)*

b) Résous-le graphiquement et donne, pour $x=10$, les valeurs possibles de $y$. *(1,5 pt)*

**3. Pyramide.** Une pyramide régulière $SABC$ de sommet $S$ a une base carrée $ABC$ ($A$, $B$, $C$ sont trois sommets consécutifs du carré) ; sa hauteur mesure $h=9$ dm et son volume $V_1=54$ dm³. Une section parallèle à la base donne un carré de côté 3 dm.

a) Calcule l'aire de la base et son côté $a$. *(1 pt)*

b) Détermine le coefficient de réduction $k$ de la section. *(0,5 pt)*

c) Calcule le volume du petit cône enlevé au-dessus de la section. *(1 pt)*

d) Calcule le volume du tronc obtenu. *(1 pt)*

## Solution

**1. a)**

$$
\begin{cases}x+y=20\\6000x+4500y=105\,000\end{cases}
$$

En divisant la seconde par 1500 : $4x+3y=70$.

**b)** $y=20-x$ donne $4x+60-3x=70$, soit

$$
x=10 \quad\text{et}\quad y=10
$$

L'association achète 10 sacs de riz et 10 cartons d'huile.

**2. a)** Avec $x$ et $y$ entiers naturels :

$$
\begin{cases}x+y\geqslant20\\6000x+4500y\leqslant135\,000\end{cases}
\qquad\text{soit}\qquad
\begin{cases}x+y\geqslant20\\4x+3y\leqslant90\end{cases}
$$

**b)** On trace $(D_1)$ : $x+y=20$ (pleine, l'inégalité étant large) et $(D_2)$ : $4x+3y=90$. La région solution est celle qui est **au-dessus de $(D_1)$** et **en dessous de $(D_2)$** dans le premier quadrant.

Pour $x=10$ : $10+y\geqslant20$ donne $y\geqslant10$, et $40+3y\leqslant90$ donne $y\leqslant16{,}67$. Comme $y$ est un entier :

$$
y\in\{10\,;11\,;12\,;13\,;14\,;15\,;16\}
$$

**3. a)** $V_1=\dfrac13\mathcal Bh$ donc

$$
\mathcal B=\frac{3\times54}{9}=18\ \text{dm}^2 \qquad a=\sqrt{18}=3\sqrt2\ \text{dm}
$$

**b)** Le côté de la section mesure 3 dm, donc

$$
k=\frac{3}{3\sqrt2}=\frac{1}{\sqrt2}=\frac{\sqrt2}{2}\approx0{,}707
$$

**c)** Le petit cône enlevé est la réduction de la pyramide de rapport $k$ :

$$
V_{\text{petit}}=k^3V_1=\left(\frac{\sqrt2}{2}\right)^3\times54=\frac{2\sqrt2}{8}\times54=\frac{\sqrt2}{4}\times54=13{,}5\sqrt2\approx19{,}09\ \text{dm}^3
$$

**d)** Volume du tronc :

$$
V_{\text{tronc}}=54-13{,}5\sqrt2\approx54-19{,}09=34{,}91\ \text{dm}^3
$$

(Le tronc représente environ 64,6 % du volume total.)
