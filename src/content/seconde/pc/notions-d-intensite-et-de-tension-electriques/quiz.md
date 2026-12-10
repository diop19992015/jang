---
titre: Quiz — P3. Notions d’intensité et de tension électriques
demo: false
---

## Question

Comment doit-on brancher un ampèremètre et un voltmètre dans un circuit ?

- [ ] Ampèremètre en dérivation, voltmètre en série
- [x] Ampèremètre **en série**, voltmètre **en dérivation** aux bornes du dipôle
- [ ] Les deux en série
- [ ] Les deux en dérivation

> L’ampèremètre doit mesurer **tout le courant** de la boucle : il s’intercale en série, borne + dans le sens du courant. Le voltmètre compare les tensions aux **bornes** du dipôle : il se connecte en parallèle (dérivation). Un ampèremètre mis en dérivation provoque un **court-circuit** car sa résistance est très faible.

## Question

On veut mesurer une intensité d’environ $0{,}8\ \mathrm{A}$ avec un ampèremètre possédant les calibres $600\ \mathrm{mA}$, $3\ \mathrm{A}$ et $10\ \mathrm{A}$. Quel calibre choisir ?

- [ ] Le calibre $600\ \mathrm{mA}$, le plus précis
- [ ] Le calibre $10\ \mathrm{A}$, le plus sûr
- [x] Le calibre $3\ \mathrm{A}$ : le plus proche mais supérieur à la valeur mesurée
- [ ] Peu importe, tous donnent la même lecture

> $0{,}8\ \mathrm{A} = 800\ \mathrm{mA} > 600\ \mathrm{mA}$ : le calibre $600\ \mathrm{mA}$ serait **dépassé** (aiguille en butée, risque de destruction). La règle : prendre le calibre **le plus proche mais supérieur** → $3\ \mathrm{A}$, précis et sans dépassement. Le $10\ \mathrm{A}$ marcherait aussi mais la lecture y serait moins fine (moins de précision).

## Question

À l’oscilloscope, la forme d’onde occupe 4 divisions horizontales pour une période, la base de temps étant réglée à $5\ \mathrm{ms/div}$. Que vaut la fréquence ?

- [x] $T = 4 \times 5 = 20\ \mathrm{ms}$, donc $f = 1/T = 50\ \mathrm{Hz}$
- [ ] $50\ \mathrm{Hz}$
- [ ] $0{,}8\ \mathrm{Hz}$
- [ ] $200\ \mathrm{Hz}$

> $T = n_t \times \text{base de temps} = 4 \times 5\ \mathrm{ms} = 20\ \mathrm{ms} = 0{,}02\ \mathrm{s}$. Ensuite $f = 1/T = 1/0{,}02 = 50\ \mathrm{Hz}$ : c’est bien la fréquence du secteur. Sans la base de temps, « 4 divisions » ne veut dire rien — toujours lire les réglages.

## Question

Un résistor traversé par $I = 0{,}25\ \mathrm{A}$ présente une tension $U = 5\ \mathrm{V}$ à ses bornes. Sa caractéristique $U = f(I)$ est une droite passant par l’origine. Que peut-on en conclure ?

- [x] $R = U/I = 5/0{,}25 = 20\ \Omega$ et $U = R \cdot I$ s’applique (composant ohmique)
- [ ] $R = 0{,}05\ \Omega$ car il faut faire $I/U$
- [ ] La résistance vaut $20\ \Omega$ uniquement à $0{,}25\ \mathrm{A}$
- [ ] Le composant n’est pas ohmique car ce n’est pas une courbe

> Une droite passant par l’origine signifie $U$ **proportionnel** à $I$ : le composant est **ohmique** et $R = U/I = 20\ \Omega$ est **constant**. Attention aux conversions (mA → A) et au sens du rapport : $R = U/I$ et non $I/U$. Le point $5/0{,}25$ donne $20$, pas $0{,}05$.
