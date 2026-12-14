---
titre: Quiz — P5. Dipôles passifs
demo: false
---

## Question

Un résistor de $R = 250\ \Omega$ est traversé par $I = 0{,}08\ \mathrm{A}$. Quelle est la tension à ses bornes ?

- [ ] $3{,}125\ \mathrm{V}$
- [x] $U = R \cdot I = 250 \times 0{,}08 = 20\ \mathrm{V}$
- [ ] $2\ \mathrm{V}$
- [ ] $2000\ \mathrm{V}$

> La loi d’Ohm s’écrit $U = R \cdot I$ : $250 \times 0{,}08 = 20\ \mathrm{V}$. Les autres résultats viennent d’opérations inversées ($R = U/I$ ou $I = U/R$ mal utilisées) : pose toujours la formule avec les unités avant de calculer.

## Question

Deux résistors de $40\ \Omega$ et $60\ \Omega$ sont montés en dérivation. Quelle est la résistance équivalente ?

- [x] $R_{\text{éq}} = \dfrac{40 \times 60}{40 + 60} = 24\ \Omega$
- [ ] $100\ \Omega$
- [ ] $2400\ \Omega$
- [ ] $50\ \Omega$

> En dérivation, $R_{\text{éq}} = \dfrac{R_1 R_2}{R_1 + R_2} = \dfrac{2400}{100} = 24\ \Omega$. Le résultat est forcément **plus petit** que $40\ \Omega$ : $100\ \Omega$ serait la somme (montage en série), $2400$ oublie la somme au dénominateur.

## Question

Que vaut $R_{\text{éq}}$ de $100\ \Omega$ et $220\ \Omega$ en série ?

- [x] $R_{\text{éq}} = 100 + 220 = 320\ \Omega$
- [ ] $64{,}5\ \Omega$
- [ ] $150\ \Omega$
- [ ] $120\ \Omega$

> En **série**, les résistors s’additionnent : $R_{\text{éq}} = 320\ \Omega$, valeur **supérieure** au plus grand. $64{,}5\ \Omega$ serait le résultat en dérivation : là, l’équivalent est toujours **inférieur** au plus petit.

## Question

Une diode est polarisée en inverse. Quel est son comportement ?

- [ ] Elle conduit un courant très élevé
- [ ] Elle se comporte comme un court-circuit
- [ ] Elle s’ouvre uniquement si la tension dépasse 220 V
- [x] Elle est bloquée : $I = 0\ \mathrm{A}$

> En polarisation **inverse**, la diode bloque : $I = 0\ \mathrm{A}$. En **directe** (sens de la flèche), elle conduit et présente une chute de tension d’environ $0{,}7\ \mathrm{V}$ (silicium). C’est ce clapet unidirectionnel qui sert de redresseur.

## Question

Quelle est la loi d'Ohm pour un résistor ?

- [ ] $U = \dfrac{R}{I}$
- [x] $U = R \cdot I$
- [ ] $U = R + I$
- [ ] $I = R \cdot U$

> $U$ en volts, $R$ en ohms, $I$ en ampères.

## Question

Un résistor est soumis à $U = 12\ \mathrm{V}$ et traversé par $I = 0{,}04\ \mathrm{A}$. Quelle est sa résistance ?

- [ ] $0{,}48\ \Omega$
- [x] $300\ \Omega$
- [ ] $3\ \Omega$
- [ ] $48\ \Omega$

> $R = \dfrac{U}{I} = \dfrac{12}{0{,}04} = 300\ \Omega$.

## Question

Un résistor de $2{,}2\ \mathrm{k\Omega}$ est soumis à $11\ \mathrm{V}$. Quelle est l'intensité du courant ?

- [ ] $5\ \mathrm{A}$
- [x] $5\ \mathrm{mA}$
- [ ] $0{,}2\ \mathrm{A}$
- [ ] $24{,}2\ \mathrm{A}$

> $I = \dfrac{11}{2\,200} = 0{,}005\ \mathrm{A} = 5\ \mathrm{mA}$.

## Question

Quelle est la forme de la caractéristique $U = f(I)$ d'un résistor ?

- [ ] Une courbe en cloche
- [x] Une droite passant par l'origine
- [ ] Une droite horizontale
- [ ] Une parabole

> C'est une relation de proportionnalité ; la pente de la droite vaut $R$.

## Question

Deux résistors identiques de $100\ \Omega$ sont en dérivation. Quelle est la résistance équivalente ?

- [ ] $200\ \Omega$
- [ ] $100\ \Omega$
- [x] $50\ \Omega$
- [ ] $10\ \Omega$

> $\dfrac{100 \times 100}{100 + 100} = 50\ \Omega$.

## Question

En dérivation, comment se compare $R_{\text{éq}}$ aux résistances associées ?

- [ ] Elle est plus grande que la plus grande.
- [x] Elle est plus petite que la plus petite.
- [ ] Elle est égale à leur somme.
- [ ] Elle est égale à leur moyenne.

> Ajouter une branche en dérivation offre un chemin supplémentaire au courant.

## Question

Dans un circuit en série, comment varie l'intensité d'un résistor à l'autre ?

- [x] Elle est la même partout.
- [ ] Elle s'additionne.
- [ ] Elle diminue après chaque résistor.
- [ ] Elle est nulle dans le dernier.

> Dans un circuit série, l'intensité est la même en tout point.

## Question

Deux résistors en dérivation sont parcourus par $I_1 = 0{,}2\ \mathrm{A}$ et $I_2 = 0{,}3\ \mathrm{A}$. Quelle est l'intensité dans la branche principale ?

- [ ] $0{,}1\ \mathrm{A}$
- [x] $0{,}5\ \mathrm{A}$
- [ ] $0{,}06\ \mathrm{A}$
- [ ] $0{,}3\ \mathrm{A}$

> Loi des nœuds : $I = I_1 + I_2$.

## Question

Quelle puissance dissipe un résistor de $50\ \Omega$ traversé par $0{,}2\ \mathrm{A}$ ?

- [ ] $10\ \mathrm{W}$
- [x] $2\ \mathrm{W}$
- [ ] $0{,}2\ \mathrm{W}$
- [ ] $250\ \mathrm{W}$

> $P = RI^2 = 50 \times 0{,}04 = 2\ \mathrm{W}$.

## Question

Comment s'appelle la transformation de l'énergie électrique en chaleur dans un résistor ?

- [ ] L'effet photoélectrique
- [x] L'effet Joule
- [ ] L'induction
- [ ] L'électrolyse

> Un résistor est un dipôle passif : il dissipe l'énergie sous forme de chaleur.

## Question

Dans quel sens une diode laisse-t-elle passer le courant ?

- [x] De l'anode vers la cathode (sens direct)
- [ ] De la cathode vers l'anode
- [ ] Dans les deux sens
- [ ] Dans aucun sens

> Polarisée en direct (anode reliée au $+$), la diode conduit ; en inverse, elle bloque le courant.

## Question

Trois résistors de $10\ \Omega$, $20\ \Omega$ et $30\ \Omega$ sont en série. Quelle est la résistance équivalente ?

- [ ] $20\ \Omega$
- [ ] $5{,}5\ \Omega$
- [x] $60\ \Omega$
- [ ] $6\,000\ \Omega$

> En série, les résistances s'additionnent.
