---
titre: Sujet type BFEM — Cône, tronc et masse volumique (d'après BFEM 2025)
difficulte: 3
type: bfem
annee: 2025
indices:
  - Génératrice d'abord : Pythagore avec le rayon et la hauteur.
  - Le tronc s'obtient en retirant le petit cône : pense à 1 − k³ (volume) et 1 − k² (aire).
  - Convertis en m³ avant d'utiliser la masse volumique en kg/m³.
---

## Énoncé

L'unité de longueur est le centimètre. On considère un cône de révolution de rayon de base $r=5$ cm et de hauteur $h=12$ cm. On prendra $\pi\approx3{,}14$ et on donnera les résultats à $10^{-2}$ près par excès.

**Partie I.**

**1.** Montre que la génératrice du cône mesure 13 cm. *(0,5 pt)*

**2.** Calcule l'aire latérale $a_L$ du cône. *(1 pt)*

**3.** Calcule le volume $v$ du cône. *(1 pt)*

**4.** Ce cône est sectionné par un plan parallèle à sa base avec un coefficient de réduction $k=\dfrac25$. Détermine la hauteur du tronc obtenu. *(1,5 pt)*

**Partie II.** Un atelier fabrique 60 lampes de bureau dont le pied, en verre massif, a la forme du tronc précédent.

**1.** Calcule le volume du pied d'une lampe (c'est-à-dire du tronc). *(2 pts)*

**2.** Le verre a une masse volumique de $2{,}5$ g/cm³. Calcule la masse totale de verre nécessaire à la fabrication des 60 lampes, à l'unité près par excès. *(2 pts)*

**3.** On veut vernir la surface latérale de chaque pied. Un pot de vernis couvre 0,25 m² et coûte 2000 F. Calcule la dépense minimale en vernis pour les 60 lampes. *(2 pts)*

## Solution

**Partie I. 1.** Pythagore dans le triangle rectangle formé par la hauteur, le rayon et la génératrice :

$$
g=\sqrt{r^2+h^2}=\sqrt{25+144}=\sqrt{169}=13\ \text{cm}
$$

**2.**

$$
a_L=\pi r g=3{,}14\times5\times13=204{,}10\ \text{cm}^2
$$

**3.**

$$
v=\frac13\pi r^2h=\frac13\times3{,}14\times25\times12=314{,}00\ \text{cm}^3
$$

**4.** Le petit cône enlevé a pour hauteur $12\times\dfrac25=4{,}8$ cm, donc la hauteur du tronc est

$$
12-4{,}8=7{,}2\ \text{cm}
$$

**Partie II. 1.** Volume du tronc :

$$
v_{\text{lampe}}=v\left(1-k^3\right)=314\times\left(1-\frac{8}{125}\right)=314\times0{,}936=293{,}904\ \text{cm}^3
$$

À $10^{-2}$ près par excès : **293,91 cm³**.

**2.** Masse d'un pied : $293{,}904\times2{,}5=734{,}76$ g, donc pour 60 lampes :

$$
M=60\times293{,}904\times2{,}5=44\,085{,}6\ \text{g}
$$

À l'unité près par excès : **44 086 g**, soit environ **44,09 kg** de verre.

**3.** Surface latérale d'un pied :

$$
a_L^{\text{lampe}}=a_L\left(1-k^2\right)=204{,}10\times\left(1-\frac{4}{25}\right)=204{,}10\times0{,}84=171{,}444\ \text{cm}^2
$$

Pour 60 lampes : $60\times171{,}444=10\,286{,}64$ cm² $=1{,}0287$ m².

$$
\text{Pots}=\left\lceil\frac{10\,286{,}64}{2500}\right\rceil=\left\lceil4{,}11\right\rceil=5
$$

Dépense minimale : $5\times2000=$ **10 000 F**.
