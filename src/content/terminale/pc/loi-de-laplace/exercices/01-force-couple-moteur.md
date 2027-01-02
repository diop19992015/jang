---
titre: Force de Laplace et couple d’un moteur
difficulte: 1
type: entrainement
indices:
  - Vérifie que le fil est perpendiculaire au champ avant d’écrire $F = BIL$.
  - Pour le couple, utilise $\mathcal{C} = NBIS$.
  - Convertis la vitesse de rotation en rad·s$^{-1}$ pour la puissance.
---

## Énoncé

On donne : $B = 0{,}25$ T.

**Partie A**

Un fil droit de longueur $L = 12$ cm, perpendiculaire à un champ magnétique uniforme, est parcouru par un courant $I = 4{,}0$ A.

1. Calculer l’intensité de la force subie par le fil.
2. On oriente le fil à 30° du champ : que devient la force ?
3. Donner le sens de la force si le courant va vers l’est et le champ vers le haut (règle des trois doigts de la main droite).

**Partie B**

Une bobine de $N = 50$ spires, de surface $S = 4{,}0 \times 10^{-3}$ m², parcourue par $I = 2{,}0$ A, est placée de façon que le champ soit parallèle à son plan (le couple est alors maximal). On admet que le couple moyen du moteur en rotation a cette valeur.

4. Calculer le couple qui s’exerce sur la bobine.
5. Calculer la puissance mécanique développée à $n = 3\,000$ tr·min$^{-1}$ (en watts).
6. Si le moteur consomme $P_e = 60$ W, en déduire son rendement.

## Solution

**Partie A**

**1.** Le fil est perpendiculaire au champ ($\theta = 90°$) :
$$
F = BIL\sin 90° = 0{,}25 \times 4{,}0 \times 0{,}12 = 0{,}12 \ \text{N}.
$$

$L = 12$ cm $= 0{,}12$ m doit être converti en mètres. La force vaut **0,12 N**.

**2.** Si le fil forme 30° avec le champ :
$$
F = BIL\sin 30° = 0{,}12 \times 0{,}50 = 0{,}060 \ \text{N}.
$$

La force est divisée par deux : elle vaut **0,060 N**.

**3.** Règle des trois doigts de la main droite : pouce vers l’est (courant), index vers le haut (champ) ; le majeur pointe **vers le sud**. Vérification par le produit vectoriel, avec $\vec{e}_x$ vers l’est, $\vec{e}_y$ vers le nord et $\vec{e}_z$ vers le haut : $\vec{e}_x \wedge \vec{e}_z = -\vec{e}_y$, c’est-à-dire vers le sud. La force est horizontale, perpendiculaire au fil et au champ.

**Partie B**

**4.** Couple (maximal, car le champ est parallèle au plan de la bobine) :
$$
\mathcal{C} = N B I S = 50 \times 0{,}25 \times 2{,}0 \times 4{,}0 \times 10^{-3}
$$
$$
\mathcal{C} = 50 \times 0{,}25 = 12{,}5; \quad 12{,}5 \times 2{,}0 = 25; \quad 25 \times 4{,}0 \times 10^{-3} = 0{,}10 \ \text{N·m}.
$$

Le couple vaut **0,10 N·m**.

**5.** Puissance mécanique. Conversion de la vitesse :
$$
\omega = \frac{2\pi n}{60} = \frac{2\pi \times 3\,000}{60} = 314 \ \text{rad·s}^{-1}
$$
$$
P_{\text{méc}} = \mathcal{C}\,\omega = 0{,}10 \times 314 = 31 \ \text{W}.
$$

**6.** Rendement :
$$
\eta = \frac{P_{\text{méc}}}{P_{\text{élec}}} \times 100\,\% = \frac{31}{60} \times 100\,\% = 52\,\%.
$$

Le moteur convertit environ **52 %** de l’énergie électrique en énergie mécanique ; le reste se dissipe en chaleur (résistance des bobines, frottements).

:::remarque Cohérence
$\eta < 100\,\%$ est indispensable : un rendement supérieur à 100 % signalerait une erreur de calcul.
:::
