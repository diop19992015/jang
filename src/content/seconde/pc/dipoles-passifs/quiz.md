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
