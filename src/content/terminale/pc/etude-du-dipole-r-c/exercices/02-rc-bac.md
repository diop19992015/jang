---
titre: Sujet type BAC — Circuit R-C : charge, décharge et filtrage
difficulte: 3
type: bac
indices:
  - Calcule $\tau$ avant tout, avec les unités converties.
  - Sépare les trois temps : fermeture, $t = \tau$, ouverture.
  - Pour le filtre, rappelle $f_c = 1/(2\pi RC)$.
---

## Énoncé

On donne : $\mathcal{E} = 20$ V.

Le circuit comprend un générateur de tension constante $\mathcal{E}$, un commutateur K à deux positions, une résistance $R = 10\ \text{k}\Omega$ et un condensateur $C = 50\ \mu\text{F}$. En position 1, le générateur, $R$ et $C$ sont en série ; en position 2, le générateur est hors circuit et le condensateur est relié à la seule résistance $R$. Le condensateur est initialement non chargé. À $t = 0$, on place K en position 1.

**Partie A — Charge (5 points)**

1. Calculer la constante de temps du circuit. **(1 pt)**
2. Écrire l’expression de $u_C(t)$ et de $i(t)$ pendant la charge. **(2 pts)**
3. Calculer $u_C$ et $i$ à $t = 1{,}0$ s. **(1 pt)**
4. Combien de temps faut-il pour que le condensateur soit chargé à 99 % ? **(1 pt)**

**Partie B — Décharge (4 points)**

Après la charge complète, on bascule K en position 2 ; on prend une nouvelle origine des dates à cet instant. Le condensateur se décharge à travers la résistance $R$.

5. Écrire l’expression de $u_C(t)$ pendant la décharge. **(1,5 pt)**
6. Calculer $u_C$ après $t = 1{,}0$ s de décharge. **(1 pt)**
7. Calculer l’énergie initiale emmagasinée et expliquer son devenir. **(1,5 pt)**

**Partie C — Application (2 points)**

8. Ce circuit R-C est utilisé comme filtre passe-bas : calculer sa fréquence de coupure et interpréter. **(2 pts)**

## Solution

**Partie A**

**1.** Conversions : $R = 10\ \text{k}\Omega = 10^{4}\ \Omega$, $C = 50\ \mu\text{F} = 5 \times 10^{-5}$ F.
$$
\tau = R\,C = 10^{4} \times 5 \times 10^{-5} = 0{,}50\ \text{s}
$$

**2.** La loi d'additivité des tensions donne $RC\,\dfrac{du_C}{dt} + u_C = \mathcal{E}$. Le condensateur étant initialement non chargé, la solution est :
$$
u_C(t) = \mathcal{E}\left(1 - e^{-t/\tau}\right) = 20\left(1 - e^{-2t}\right) \ \text{(V)}
$$
car $1/\tau = 1/0{,}50 = 2\ \text{s}^{-1}$.

Le courant est :
$$
i(t) = \frac{\mathcal{E}}{R}\,e^{-t/\tau} = \frac{20}{10^{4}}\,e^{-2t} = 2{,}0 \times 10^{-3}\,e^{-2t} \ \text{(A)}
$$

**3.** À $t = 1{,}0$ s (soit $t = 2\tau$) :
$$
u_C(1) = 20\left(1 - e^{-2}\right) = 20 \times (1 - 0{,}135) = 17{,}3\ \text{V}
$$
$$
i(1) = 2{,}0 \times 10^{-3} \times e^{-2} = 2{,}0 \times 10^{-3} \times 0{,}135 = 0{,}27\ \text{mA}
$$

La tension a atteint 86,5 % de sa valeur finale, et le courant est tombé à 13,5 % de sa valeur initiale : c’est cohérent.

**4.** Condition $1 - e^{-t/\tau} = 0{,}99$ :
$$
e^{-t/\tau} = 0{,}01 \Rightarrow t = \tau \ln 100 = 0{,}50 \times 4{,}6 = 2{,}3\ \text{s}
$$

Il faut **2,3 s** (soit $4{,}6\,\tau$).

**Partie B**

**5.** L'équation devient $RC\,\dfrac{du_C}{dt} + u_C = 0$. Le condensateur étant chargé à $\mathcal{E} = 20$ V à l'instant du basculement :
$$
u_C(t) = \mathcal{E}\,e^{-t/\tau} = 20\,e^{-2t} \ \text{(V)}
$$

**6.** À $t = 1{,}0$ s :
$$
u_C(1) = 20 \times e^{-2} = 20 \times 0{,}135 = 2{,}7\ \text{V}
$$

**7.** Énergie initiale emmagasinée :
$$
W = \frac{1}{2}\,C\,\mathcal{E}^{2} = \frac{1}{2} \times 5 \times 10^{-5} \times 400 = 1{,}0 \times 10^{-2}\ \text{J} = 10\ \text{mJ}
$$

Cette énergie n’est pas perdue : pendant la décharge, elle est intégralement **dissipée en chaleur** par effet Joule dans la résistance $R$ (le condensateur restitue son énergie ; le courant s'annule quand $u_C$ devient nulle).

**Partie C**

**8.** Fréquence de coupure du filtre passe-bas :
$$
f_c = \frac{1}{2\pi\,R\,C} = \frac{1}{2\pi \times 0{,}50} = 0{,}32\ \text{Hz}
$$

Cette fréquence est très faible : le circuit laisse passer les signaux de fréquence inférieure à 0,32 Hz et atténue fortement ceux de fréquence supérieure. C’est un filtre qui élimine les variations rapides (bruit) et ne conserve que la composante continue ou très lente — utile pour lisser l’alimentation d’un circuit électronique.

:::methode Points clés
- $\tau = 0{,}50$ s avec les conversions montrées.
- Les deux expressions correctes (charge : $1 - e^{-t/\tau}$ ; décharge : $e^{-t/\tau}$).
- Les valeurs numériques à $t = 1$ s avec unités et comparaison à la valeur finale.
- L’énergie en joules et la phrase « dissipée en chaleur dans $R$ ».
- $f_c$ avec la formule et une interprétation physique.
:::
