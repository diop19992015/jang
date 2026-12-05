---
titre: Mesures électriques et loi d’Ohm
difficulte: 1
type: entrainement
indices:
  - Ampèremètre EN SÉRIE (borne + dans le sens du courant) ; voltmètre EN DÉRIVATION aux bornes du dipôle.
  - I = Q/Δt en ampères, avec Δt en secondes (1 min = 60 s).
  - Loi d’Ohm : U = R·I, R en Ω ; convertis les mA en A avant tout calcul.
---

## Énoncé

**Partie A. Intensité et charge**

1. Définir l’intensité du courant électrique et donner son unité SI.
2. Un courant de $I = 0{,}5\ \mathrm{A}$ circule pendant $\Delta t = 4\ \mathrm{min}$. Calculer la charge transportée.
3. Une charge de $Q = 180\ \mathrm{C}$ traverse une section en $2\ \mathrm{min}$. Calculer l’intensité.
4. Convertir : (a) $250\ \mathrm{mA}$ en $\mathrm{A}$ ; (b) $0{,}003\ \mathrm{A}$ en $\mathrm{mA}$.

**Partie B. Tension et énergie**

5. Définir la tension électrique entre deux points et donner son unité SI.
6. Une tension de $U = 6\ \mathrm{V}$ est appliquée aux bornes d’un conducteur. Quel travail fournit-on pour déplacer $Q = 2{,}5\ \mathrm{C}$ ?
7. Convertir : (a) $0{,}2\ \mathrm{kV}$ en $\mathrm{V}$ ; (b) $4500\ \mathrm{mV}$ en $\mathrm{V}$.

**Partie C. Instruments de mesure**

8. Comment branche-t-on un ampèremètre ? Que se passe-t-il si on le branche en dérivation ?
9. Comment branche-t-on un voltmètre par rapport au dipôle dont on mesure la tension ?
10. On mesure une intensité estimée à $0{,}7\ \mathrm{A}$ avec un ampèremètre ayant les calibres $1\ \mathrm{A}$, $5\ \mathrm{A}$ et $10\ \mathrm{A}$. Quel calibre choisir ? Justifier.
11. Sur le calibre $10\ \mathrm{V}$, l’aiguille indique 12 graduations sur 20. Quelle est la tension mesurée ?

**Partie D. Loi d’Ohm**

12. Écrire la loi d’Ohm et donner l’unité de la résistance.
13. Un résistor de $R = 25\ \Omega$ est traversé par $I = 0{,}4\ \mathrm{A}$. Calculer la tension à ses bornes.
14. Un résistor présente $U = 9\ \mathrm{V}$ à ses bornes pour $I = 150\ \mathrm{mA}$. Calculer sa résistance.
15. Que signifie, pour la caractéristique $U = f(I)$, le fait qu’elle soit une droite passant par l’origine ?

## Solution

**1. Intensité.**

L’**intensité** $I$ du courant est le rapport de la charge $Q$ transportée à la durée $\Delta t$ : $I = Q/\Delta t$. Son unité SI est l’**ampère** ($\mathrm{A}$).

**2. Charge transportée.**

Convertir : $\Delta t = 4\ \mathrm{min} = 4 \times 60 = 240\ \mathrm{s}$.

$$
Q = I \cdot \Delta t = 0{,}5 \times 240 = 120\ \mathrm{C}
$$

La charge transportée est $120\ \mathrm{C}$.

**3. Intensité.**

Convertir : $\Delta t = 2\ \mathrm{min} = 120\ \mathrm{s}$.

$$
I = \frac{Q}{\Delta t} = \frac{180}{120} = 1{,}5\ \mathrm{A}
$$

**4. Conversions.**

(a) $250\ \mathrm{mA} = 250 \times 10^{-3}\ \mathrm{A} = 0{,}25\ \mathrm{A}$.

(b) $0{,}003\ \mathrm{A} = 0{,}003 \times 10^{3}\ \mathrm{mA} = 3\ \mathrm{mA}$.

**5. Tension.**

La **tension** $U_{AB}$ est le rapport du travail $W_{AB}$ fourni pour déplacer une charge $Q$ de A à B : $U_{AB} = W_{AB}/Q$ ; unité SI : le **volt** ($\mathrm{V}$).

**6. Travail fourni.**

$$
W = U \cdot Q = 6 \times 2{,}5 = 15\ \mathrm{J}
$$

Le travail fourni est $15\ \mathrm{J}$ (c’est l’énergie électrique convertie).

**7. Conversions de tension.**

(a) $0{,}2\ \mathrm{kV} = 0{,}2 \times 10^{3}\ \mathrm{V} = 200\ \mathrm{V}$.

(b) $4500\ \mathrm{mV} = 4500 \times 10^{-3}\ \mathrm{V} = 4{,}5\ \mathrm{V}$.

**8. Ampèremètre.**

L’ampèremètre se branche **en série** : il est inséré dans la boucle pour que tout le courant le traverse, la borne **+** en entrée (sens du courant). S’il était mis **en dérivation**, sa résistance très faible créerait un **court-circuit** : intensité très élevée, fusible grillé, appareil abîmé.

**9. Voltmètre.**

Le voltmètre se branche **en dérivation** (en parallèle) : ses bornes sont reliées **aux deux bornes du dipôle** étudié, la borne + côté pôle positif, sans ouvrir le circuit principal.

**10. Choix du calibre.**

La valeur $0{,}7\ \mathrm{A}$ est inférieure à $1\ \mathrm{A}$ : le calibre $1\ \mathrm{A}$ est le plus proche mais supérieur. On le choisit donc (mesure sans dépassement et lecture la plus fine possible) ; les calibres $5\ \mathrm{A}$ et $10\ \mathrm{A}$ protégeraient aussi l’appareil mais avec moins de précision.

**11. Lecture rapportée au calibre.**

$$
U = \frac{12}{20} \times 10 = 6\ \mathrm{V}
$$

La tension mesurée est $6\ \mathrm{V}$ : la lecture brute (12) n’a de sens qu’en la rapportant au calibre choisi ($10\ \mathrm{V}$).

**12. Loi d’Ohm.**

$$
U = R \cdot I
$$

La tension aux bornes d’un résistor est proportionnelle à l’intensité ; la constante de proportionnalité est la **résistance** $R$, dont l’unité est l’**ohm** ($\Omega$), avec $1\ \Omega = 1\ \mathrm{V/A}$.

**13. Tension du résistor.**

$$
U = R \cdot I = 25 \times 0{,}4 = 10\ \mathrm{V}
$$

La tension aux bornes est $10\ \mathrm{V}$.

**14. Résistance.**

Convertir : $I = 150\ \mathrm{mA} = 150 \times 10^{-3}\ \mathrm{A} = 0{,}15\ \mathrm{A}$.

$$
R = \frac{U}{I} = \frac{9}{0{,}15} = 60\ \Omega
$$

La résistance vaut $60\ \Omega$. (Sans la conversion, on aurait écrit $9/150 = 0{,}06$ : faux de 1000 !)

**15. Interprétation de la caractéristique.**

Une droite passant par l’origine signifie que $U$ est **proportionnel** à $I$ : le résistor est **ohmique**, sa résistance $R$ (la **pente** de la droite) est **constante**, quel que soit le point de mesure — c’est justement la loi d’Ohm $U = R \cdot I$.

:::remarque Contrôle des résultats
$Q = 120\ \mathrm{C}$ : $0{,}5\ \mathrm{A}$ pendant 4 min est cohérent ✓. $W = 15\ \mathrm{J}$ pour 6 V et 2,5 C ✓. $R = 60\ \Omega$ : $U/I = 9/0{,}15$, et $60 \times 0{,}15 = 9\ \mathrm{V}$ se vérifie ✓. Toutes les conversions mA → A ont été faites avant les calculs ✓.
:::
