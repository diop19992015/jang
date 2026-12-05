---
titre: Loi d’Ohm et associations de résistors
difficulte: 1
type: entrainement
indices:
  - Convertis d’abord : kΩ → Ω (× 1000) et mA → A (× 0,001).
  - Série : somme ; dérivation : produit sur somme pour deux résistors.
  - Vérifie toujours : Réq série > Ri, Réq dérivation < Ri.
---

## Énoncé

**Partie A. Loi d’Ohm**

1. Écrire la loi d’Ohm et donner les unités de chaque grandeur.
2. Un résistor de $R = 120\ \Omega$ est traversé par $I = 0{,}25\ \mathrm{A}$. Calculer la tension à ses bornes.
3. Une lampe est alimentée sous $U = 6\ \mathrm{V}$ et le courant qui la traverse vaut $I = 0{,}3\ \mathrm{A}$. Calculer la résistance de la lampe.
4. Calculer l’intensité qui traverse une résistance de $2\ \mathrm{k\Omega}$ sous $U = 12\ \mathrm{V}$ (donner le résultat en $\mathrm{A}$ puis en $\mathrm{mA}$).

**Partie B. Associations**

5. Donner $R_{\text{éq}}$ de $R_1 = 220\ \Omega$ et $R_2 = 330\ \Omega$ en **série**.
6. Donner $R_{\text{éq}}$ de $R_1 = 60\ \Omega$ et $R_2 = 90\ \Omega$ en **dérivation**.
7. Deux résistors identiques de $200\ \Omega$ sont en dérivation. Calculer $R_{\text{éq}}$.
8. Dans quelle association la résistance équivalente est-elle toujours plus petite que chacune des résistances ? Justifier par un exemple.

**Partie C. Circuit mixte**

9. $R_1 = 50\ \Omega$ est en série avec un bloc de $R_2 = 30\ \Omega$ et $R_3 = 60\ \Omega$ en dérivation.
   - Calculer la résistance équivalente du bloc $R_2 // R_3$.
   - Calculer $R_{\text{éq}}$ totale du circuit.
   - Calculer l’intensité totelle si le circuit est branché sur $U = 9\ \mathrm{V}$.

**Partie D. Diodes**

10. Définir la polarisation directe et la polarisation inverse d’une diode.
11. Pourquoi une LED doit-elle être protégée par une résistor ?

## Solution

**1. Loi d’Ohm.**

$$
U = R \cdot I
$$

$U$ en volts ($\mathrm{V}$), $R$ en ohms ($\Omega$), $I$ en ampères ($\mathrm{A}$). On en déduit $I = U/R$ et $R = U/I$.

**2. Tension.**

Données : $R = 120\ \Omega$, $I = 0{,}25\ \mathrm{A}$.

$$
U = R \cdot I = 120 \times 0{,}25 = 30\ \mathrm{V}
$$

La tension à ses bornes est $U = 30\ \mathrm{V}$.

**3. Résistance de la lampe.**

Données : $U = 6\ \mathrm{V}$, $I = 0{,}3\ \mathrm{A}$.

$$
R = \frac{U}{I} = \frac{6}{0{,}3} = 20\ \Omega
$$

La lampe a une résistance de $R = 20\ \Omega$.

**4. Intensité dans $2\ \mathrm{k\Omega}$.**

Données : $R = 2\ \mathrm{k\Omega} = 2000\ \Omega$, $U = 12\ \mathrm{V}$.

$$
I = \frac{U}{R} = \frac{12}{2000} = 6 \times 10^{-3}\ \mathrm{A} = 6\ \mathrm{mA}
$$

L’intensité est $I = 6\ \mathrm{mA}$. (Sans conversion, on aurait écrit le faux résultat $6\ \mathrm{A}$.)

**5. Série.**

$$
R_{\text{éq}} = R_1 + R_2 = 220 + 330 = 550\ \Omega
$$

$R_{\text{éq}} = 550\ \Omega$ (supérieure aux deux, comme en série).

**6. Dérivation.**

$$
R_{\text{éq}} = \frac{R_1 \cdot R_2}{R_1 + R_2} = \frac{60 \times 90}{60 + 90} = \frac{5400}{150} = 36\ \Omega
$$

$R_{\text{éq}} = 36\ \Omega$ (inférieure à $60\ \Omega$, la plus petite).

**7. Deux $200\ \Omega$ en dérivation.**

$$
R_{\text{éq}} = \frac{200 \times 200}{200 + 200} = \frac{40000}{400} = 100\ \Omega
$$

$R_{\text{éq}} = 100\ \Omega$ : pour deux résistors identiques, moitié de la valeur.

**8. Comparaison.**

C’est l’association en **dérivation** : $R_{\text{éq}}$ est toujours plus petite que chacune des résistances. Exemple : $60\ \Omega // 30\ \Omega = 20\ \Omega < 30\ \Omega$. En série, au contraire, $R_{\text{éq}}$ est plus grande que le plus grand ($100 + 220 = 320 > 220$).

**9. Circuit mixte.**

Bloc $R_2 // R_3$ :

$$
R_{23} = \frac{30 \times 60}{30 + 60} = \frac{1800}{90} = 20\ \Omega
$$

Totalement, $R_1$ est en série avec ce bloc :

$$
R_{\text{éq}} = R_1 + R_{23} = 50 + 20 = 70\ \Omega
$$

Intensité totale avec $U = 9\ \mathrm{V}$ :

$$
I = \frac{U}{R_{\text{éq}}} = \frac{9}{70} \approx 0{,}129\ \mathrm{A} \approx 129\ \mathrm{mA}
$$

**10. Polarisation de la diode.**

- **Directe** : l’anode (+) est reliée au côté positif, dans le sens de la flèche : la diode **conduit** ($U \approx 0{,}7\ \mathrm{V}$ pour le silicium).
- **Inverse** : l’anode est au côté négatif : la diode est **bloquée**, $I = 0\ \mathrm{A}$.

**11. LED protégée.**

En polarisation directe, la diode a une très faible résistance : branchée seule sur une pile, elle laisserait passer un courant trop grand et elle grillerait (effet thermique). La **résistor** limite le courant à une valeur raisonnable ($10$ à $20\ \mathrm{mA}$) : $R = (U_s - U_{\text{LED}})/I$.

:::remarque Contrôle des résultats
$R_{\text{éq}}$ en série doit être $> 330\ \Omega$ (ici $550$ ✓), en dérivation $< 60\ \Omega$ (ici $36$ ✓). Les intensités obtenues ($6\ \mathrm{mA}$, $129\ \mathrm{mA}$) sont d’ordre raisonnable : si tu trouves $6\ \mathrm{A}$ ou $1290\ \mathrm{A}$, revérifie les conversions.
:::
