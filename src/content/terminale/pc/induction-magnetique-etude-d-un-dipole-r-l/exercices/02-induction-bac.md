---
titre: Sujet type BAC — Flux, loi de Lenz et circuit R-L
difficulte: 3
type: bac
indices:
  - Calcule le flux avant de le dériver : $\Phi = BS\cos\theta$ avec $\theta$ mesuré depuis la normale.
  - Pour le sens, décris trois étapes : flux initial, variation, flux induit.
  - Sépare les parties : induction d’abord, régime transitoire ensuite.
---

## Énoncé

On donne : la bobine comporte $N = 200$ spires.

**Partie A — Flux et loi de Lenz (4 points)**

Une bobine de forme carrée de côté $a = 10$ cm est placée dans un champ magnétique uniforme perpendiculaire à son plan. Le champ varie de façon linéaire de $B = 0{,}20$ T à $B = 0{,}50$ T en $t = 5{,}0$ ms.

1. Calculer le flux à travers une spire au départ. **(1 pt)**
2. Calculer la fem induite dans la bobine. **(1,5 pt)**
3. La bobine est maintenant hors du champ précédent. On éloigne rapidement d’une de ses faces le pôle nord d’un aimant. Quelle est la nature de cette face pendant le mouvement ? Justifier par la loi de Lenz. **(1,5 pt)**

**Partie B — Circuit R-L (5 points)**

On place la bobine ($L = 0{,}80$ H, résistance négligeable) en série avec une résistance $R = 16\ \Omega$ et un générateur de fem $\mathcal{E} = 32$ V. Le courant est nul à $t = 0$.

4. Calculer la constante de temps du circuit. **(1 pt)**
5. Écrire l’expression de $i(t)$ et donner la valeur de $i_{\infty}$. **(1,5 pt)**
6. Calculer $i$ à $t = 0{,}10$ s. **(1,5 pt)**
7. Calculer l’énergie emmagasinée dans la bobine en régime permanent. **(1 pt)**

## Solution

**Partie A**

**1.** Le champ étant perpendiculaire au plan de la bobine, il est **parallèle à la normale** : $\theta = 0°$ et $\cos\theta = 1$. Surface d’une spire :
$$
S = a^{2} = (0{,}10)^{2} = 1{,}0 \times 10^{-2} \ \text{m}^{2}
$$
$$
\Phi_1 = B\,S = 0{,}20 \times 1{,}0 \times 10^{-2} = 2{,}0 \times 10^{-3} \ \text{Wb}.
$$

**2.** La fem induite est :
$$
e = -N\frac{\Delta\Phi}{\Delta t} = -N\,S\,\frac{\Delta B}{\Delta t}
$$
$$
\frac{\Delta B}{\Delta t} = \frac{0{,}50 - 0{,}20}{5{,}0 \times 10^{-3}} = \frac{0{,}30}{5{,}0 \times 10^{-3}} = 60 \ \text{T·s}^{-1}
$$
$$
|e| = 200 \times 1{,}0 \times 10^{-2} \times 60 = 120 \ \text{V}.
$$

La fem induite vaut **120 V** (le signe négatif traduit la loi de Lenz).

**3.** Le champ de l’aimant, qui sort de son pôle nord, traverse la bobine en s’éloignant de l’aimant. Quand on éloigne l’aimant, ce champ et donc le flux **diminuent**. D’après la loi de Lenz, le courant induit crée un champ qui **s’oppose à cette diminution** : il est de même sens que le champ de l’aimant dans la bobine. Les lignes de ce champ induit entrent donc dans la bobine par la face tournée vers l’aimant : cette face est une **face sud**, qui **attire** le pôle nord qu’on éloigne. Le courant induit s’oppose ainsi au mouvement qui lui a donné naissance ; le sens du courant s’en déduit (vu de l’aimant, il tourne dans le sens des aiguilles d’une montre).

**Partie B**

**4.** Constante de temps :
$$
\tau = \frac{L}{R} = \frac{0{,}80}{16} = 0{,}050 \ \text{s} = 50 \ \text{ms}.
$$

**5.** Expression du courant :
$$
i(t) = \frac{\mathcal{E}}{R}\left(1 - e^{-t/\tau}\right) = \frac{32}{16}\left(1 - e^{-t/0{,}050}\right) = 2{,}0\left(1 - e^{-20t}\right) \ \text{(A)}
$$
$$
i_{\infty} = \frac{\mathcal{E}}{R} = \frac{32}{16} = 2{,}0 \ \text{A}.
$$

**6.** À $t = 0{,}10$ s, soit $t = 2\tau$ :
$$
i(0{,}10) = 2{,}0\left(1 - e^{-2}\right) = 2{,}0 \times (1 - 0{,}135) = 2{,}0 \times 0{,}865 = 1{,}7 \ \text{A}.
$$

Après 100 ms, le courant a atteint 86,5 % de sa valeur finale.

**7.** Énergie en régime permanent :
$$
W = \frac{1}{2}L\,i_{\infty}^{2} = \frac{1}{2} \times 0{,}80 \times (2{,}0)^{2} = 0{,}40 \times 4{,}0 = 1{,}6 \ \text{J}.
$$

:::methode Points clés
- Flux en Wb avec $\theta$ justifié (angle à la normale).
- Dérivée du flux et fem en volts, avec $N$ multiplié.
- Explication de Lenz en trois temps (flux, variation, flux induit).
- $\tau$, $i(t)$, $i_\infty$ et $W$ avec unités et vérification $i < i_\infty$.
:::
