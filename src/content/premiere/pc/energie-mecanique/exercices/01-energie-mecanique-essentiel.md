---
titre: Énergie potentielle et énergie mécanique : exercices d’entraînement
difficulte: 1
type: entrainement
indices:
  - Choisis d’abord le niveau zéro (le plus souvent : le sol).
  - Ec = ½mv² avec v en m·s⁻¹ ; Ep = mgz avec z en m.
  - Sans frottement : Em,i = Em,f. Avec frottements : Q = Em,i − Em,f.
---

## Énoncé

On prend $g = 9{,}8\ \mathrm{m \cdot s^{-2}}$.

1. Donner les formules de l’énergie potentielle de pesanteur, de l’énergie cinétique et de l’énergie mécanique, avec leurs unités.
2. Calculer l’énergie potentielle d’un livre de $0{,}8\ \mathrm{kg}$ posé à $1{,}5\ \mathrm{m}$ (niveau zéro au sol).
3. Calculer l’énergie cinétique d’un mobile de $3\ \mathrm{kg}$ se déplaçant à $6\ \mathrm{m \cdot s^{-1}}$.
4. Calculer l’énergie mécanique du mobile du précédent s’il se trouve à $2\ \mathrm{m}$ du sol.
5. Une balle de $0{,}2\ \mathrm{kg}$ est lâchée de $12{,}5\ \mathrm{m}$ ($v_i = 0$). Calculer son énergie mécanique initiale.
6. À l’arrivée au sol, quelle est son énergie potentielle ? Sa vitesse (sans frottement) ?
7. Une moto de $200\ \mathrm{kg}$ roule à $15\ \mathrm{m \cdot s^{-1}}$ à plat ($z = 0$). Quelle est son énergie mécanique ?
8. Un objet de $2\ \mathrm{kg}$ part de $z = 30\ \mathrm{m}$ avec $v_i = 0$ et n’a que $100\ \mathrm{J}$ d’énergie mécanique à l’arrivée au sol. Calculer l’énergie dissipée par les frottements.

## Solution

**1. Formules et unités.**

$$
E_{p} = m g z \qquad E_{c} = \frac{1}{2} m v^{2} \qquad E_{m} = E_{c} + E_{p}
$$

Toutes ces énergies s’expriment en **joules** ($\mathrm{J}$) : $m$ en $\mathrm{kg}$, $g$ en $\mathrm{m \cdot s^{-2}}$, $z$ en $\mathrm{m}$, $v$ en $\mathrm{m \cdot s^{-1}}$.

**2. Énergie potentielle du livre.**

$$
E_{p} = m g z = 0{,}8 \times 9{,}8 \times 1{,}5 = 11{,}76\ \mathrm{J} \approx 11{,}8\ \mathrm{J}
$$

**3. Énergie cinétique.**

$$
E_{c} = \frac{1}{2} m v^{2} = \frac{1}{2} \times 3 \times 6^{2} = 1{,}5 \times 36 = 54\ \mathrm{J}
$$

**4. Énergie mécanique.**

$$
E_{m} = E_{c} + E_{p} = 54 + 3 \times 9{,}8 \times 2 = 54 + 58{,}8 = 112{,}8\ \mathrm{J}
$$

**5. Énergie mécanique initiale de la balle.**

$v_i = 0$ donc $E_{c,i} = 0$ et toute l’énergie est potentielle :

$$
E_{m,i} = m g z = 0{,}2 \times 9{,}8 \times 12{,}5 = 24{,}5\ \mathrm{J}
$$

**6. Arrivée au sol.**

Au sol, $z_f = 0$ donc :

$$
E_{p,f} = 0\ \mathrm{J}
$$

Sans frottement, $E_{m,f} = E_{m,i} = 24{,}5\ \mathrm{J}$, donc $E_{c,f} = 24{,}5\ \mathrm{J}$. On en déduit la vitesse :

$$
v_{f} = \sqrt{\frac{2 E_{c,f}}{m}} = \sqrt{\frac{2 \times 24{,}5}{0{,}2}} = \sqrt{245} \approx 15{,}7\ \mathrm{m \cdot s^{-1}}
$$

Vérification par la chute libre : $v = \sqrt{2 g h} = \sqrt{2 \times 9{,}8 \times 12{,}5} = \sqrt{245}$ ✓.

**7. Énergie mécanique de la moto.**

$z = 0$ donc $E_p = 0$ :

$$
E_{m} = E_{c} = \frac{1}{2} \times 200 \times 15^{2} = 100 \times 225 = 22\,500\ \mathrm{J} = 22{,}5\ \mathrm{kJ}
$$

**8. Énergie dissipée par les frottements.**

Énergie initiale :

$$
E_{m,i} = m g z = 2 \times 9{,}8 \times 30 = 588\ \mathrm{J}
$$

Énergie dissipée :

$$
Q = E_{m,i} - E_{m,f} = 588 - 100 = 488\ \mathrm{J}
$$

Les frottements ont dissipé $Q = 488\ \mathrm{J}$ sous forme de chaleur.

:::remarque Contrôle des résultats
- Toutes les énergies sont en $\mathrm{J}$ et positives (sauf $E_p$ si $z < 0$).
- Sans frottement, $E_m$ est constant : les calculs 5 et 6 donnent bien $24{,}5\ \mathrm{J}$ des deux côtés.
- La vitesse finale ($15{,}7\ \mathrm{m \cdot s^{-1}}$) est cohérente avec la hauteur de $12{,}5\ \mathrm{m}$.
- $Q = 488\ \mathrm{J} < E_{m,i}$ : on ne peut pas dissiper plus que ce qu’on possède ✓.
:::
