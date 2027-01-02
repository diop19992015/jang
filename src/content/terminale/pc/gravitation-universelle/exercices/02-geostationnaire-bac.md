---
titre: Sujet type BAC — Satellite géostationnaire et pesanteur
difficulte: 3
type: bac
indices:
  - Pour un géostationnaire, la période est imposée : $T = 24$ h en secondes.
  - Utilise $r^3 = GMT^2/4\pi^2$ avant de calculer l’altitude.
  - Ne confonds pas distance au centre et altitude.
---

## Énoncé

On donne : $G = 6{,}67 \times 10^{-11}$ N·m²·kg$^{-2}$, $M_T = 5{,}97 \times 10^{24}$ kg, $R_T = 6{,}37 \times 10^{6}$ m, $g_0 = 9{,}81$ m·s$^{-2}$.

Un satellite de télécommunication est placé sur une **orbite géostationnaire** : il reste fixe au-dessus d’un même point de l’équateur.

**Partie A — Orbite (5 points)**

1. Justifier que la période du satellite est égale à la période de rotation de la Terre ; on prendra $T = 24$ h, à convertir en secondes. **(1 pt)**
2. Établir la relation $r^{3} = \dfrac{G M T^{2}}{4\pi^{2}}$ à partir de l’égalité attraction = force centripète. **(2 pts)**
3. Calculer le rayon $r$ de l’orbite. **(1 pt)**
4. En déduire l’altitude $h$ du satellite et sa vitesse linéaire. **(1 pt)**

**Partie B — Pesanteur et mise en orbite (4 points)**

5. Calculer l’intensité de la pesanteur à l’altitude du satellite. **(2 pts)**
6. Expliquer pourquoi ce satellite est en apesanteur apparente alors que la pesanteur y est encore importante. **(1 pt)**
7. Comparer sa vitesse à celle d’un satellite en orbite basse ($h = 500$ km) et justifier le résultat. **(1 pt)**

## Solution

**Partie A**

**1.** Un satellite géostationnaire reste fixe au-dessus d’un même point de la Terre : il doit tourner dans le plan de l’équateur, dans le même sens que la Terre, et faire un tour pendant que la Terre fait un tour sur elle-même. Sa période est donc la période de rotation de la Terre, un jour sidéral (23 h 56 min ≈ 86 164 s) ; avec l’approximation de l’énoncé :
$$
T = 24 \ \text{h} = 24 \times 3\,600 = 86\,400 \ \text{s}.
$$

**2.** Dans le référentiel géocentrique, supposé galiléen, le satellite n’est soumis qu’à l’attraction terrestre ; le théorème du centre d’inertie donne une accélération centripète de valeur $v^2/r$ (mouvement circulaire uniforme) :
$$
G\frac{M m}{r^{2}} = m\frac{v^{2}}{r}
$$
La masse du satellite se simplifie et $v = \dfrac{2\pi r}{T}$ :
$$
\frac{GM}{r^{2}} = \frac{1}{r}\left(\frac{2\pi r}{T}\right)^{2} = \frac{4\pi^{2} r}{T^{2}}
$$
$$
GM = \frac{4\pi^{2} r^{3}}{T^{2}} \Rightarrow \boxed{r^{3} = \frac{G M T^{2}}{4\pi^{2}}}
$$

**3.** Numériquement :
$$
r^{3} = \frac{6{,}67 \times 10^{-11} \times 5{,}97 \times 10^{24} \times (8{,}64 \times 10^{4})^{2}}{4\pi^{2}}
$$
$$
r^{3} = \frac{3{,}98 \times 10^{14} \times 7{,}46 \times 10^{9}}{39{,}5} = 7{,}53 \times 10^{22} \ \text{m}^{3}
$$
$$
r = \sqrt[3]{7{,}53 \times 10^{22}} = 4{,}22 \times 10^{7} \ \text{m} = 42\,200 \ \text{km}.
$$

**4.** Altitude :
$$
h = r - R_T = 4{,}22 \times 10^{7} - 6{,}37 \times 10^{6} = 3{,}58 \times 10^{7} \ \text{m} \approx 35\,800 \ \text{km}.
$$

Vitesse linéaire :
$$
v = \frac{2\pi r}{T} = \frac{2\pi \times 4{,}22 \times 10^{7}}{8{,}64 \times 10^{4}} = 3\,070 \ \text{m·s}^{-1} \approx 3{,}1 \ \text{km·s}^{-1}.
$$

**Partie B**

**5.** La pesanteur à l’altitude $h$ vaut $g = \dfrac{GM}{r^{2}}$ :
$$
g = \frac{3{,}98 \times 10^{14}}{(4{,}22 \times 10^{7})^{2}} = \frac{3{,}98 \times 10^{14}}{1{,}78 \times 10^{15}} = 0{,}22 \ \text{m·s}^{-2}.
$$

La pesanteur n’est plus que de **0,22 m·s$^{-2}$**, soit environ 44 fois moins qu’à la surface. (On retrouve ce résultat par $g = g_0 R_T^2/r^2$.)

**6.** Le satellite n’est soumis qu’à l’attraction terrestre : il est en **chute libre**, sa vitesse l’empêchant de se rapprocher de la Terre (il « tombe » en tournant autour d’elle). Son contenu a exactement la même accélération $\vec{g}$ : il n’y a plus de réaction d’appui entre eux, c’est l’**apesanteur apparente**. La pesanteur existe bel et bien ($0{,}22$ m·s$^{-2}$), mais elle ne se manifeste pas par un poids ressenti.

**7.** Pour une orbite basse ($r = 6{,}87 \times 10^{6}$ m), $v = \sqrt{GM/r} = 7{,}6$ km·s$^{-1}$, soit bien plus que $3{,}1$ km·s$^{-1}$. C’est cohérent avec $v = \sqrt{GM/r}$ : **plus le rayon est grand, plus la vitesse est faible**. Le géostationnaire, très éloigné, tourne lentement (il doit coïncider avec la rotation terrestre), tandis qu’un satellite proche doit aller très vite pour ne pas tomber sur la Terre.

:::methode Points clés
- La conversion $T = 86\,400$ s justifiée par la définition du géostationnaire.
- L’établissement de la relation avec $v = 2\pi r/T$ substitué.
- $r$ puis $h$ calculés et distingués (piège classique).
- Le résultat de 5 avec unité, et l’explication « chute libre continue » en 6.
:::
