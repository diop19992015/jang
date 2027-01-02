---
titre: Effet photoélectrique : seuil et énergie cinétique
difficulte: 1
type: entrainement
indices:
  - Convertis la longueur d’onde en mètres et la fonction de travail en joules.
  - Utilise $E = hc/\lambda$ (ou $E = 1240/\lambda$ avec $\lambda$ en nm).
  - Vérifie toujours que $E > W$ avant de conclure.
---

## Énoncé

On donne : $h = 6{,}63 \times 10^{-34}$ J·s, $c = 3{,}00 \times 10^{8}$ m·s$^{-1}$, $1\ \text{eV} = 1{,}60 \times 10^{-19}$ J.

Une lumière monochromatique de longueur d’onde $\lambda = 450$ nm éclaire une cathode de fonction de travail $W = 2{,}0$ eV.

1. Convertir $\lambda$ en mètres et $W$ en joules.
2. Calculer l’énergie $E$ d’un photon de cette lumière, en joules puis en eV.
3. Calculer la fréquence seuil $\nu_0$ du métal.
4. Calculer l’énergie cinétique maximale des photoélectrons émis.
5. Que se passerait-il avec une lumière rouge de 700 nm d’intensité égale ?

## Solution

**1. Conversions.**

$$
\lambda = 450\ \text{nm} = 4{,}5 \times 10^{-7}\ \text{m}
$$
$$
W = 2{,}0\ \text{eV} = 2{,}0 \times 1{,}60 \times 10^{-19} = 3{,}2 \times 10^{-19}\ \text{J}
$$

**2. Énergie du photon.**

$$
E = \frac{h\,c}{\lambda} = \frac{6{,}63 \times 10^{-34} \times 3{,}00 \times 10^{8}}{4{,}5 \times 10^{-7}} = \frac{1{,}99 \times 10^{-25}}{4{,}5 \times 10^{-7}} = 4{,}4 \times 10^{-19}\ \text{J}
$$

En eV :
$$
E = \frac{4{,}42 \times 10^{-19}}{1{,}60 \times 10^{-19}} = 2{,}76\ \text{eV}
$$

Vérification avec le raccourci : $E = 1240/450 = 2{,}76$ eV.

**3. Fréquence seuil.**

$$
\nu_0 = \frac{W}{h} = \frac{3{,}2 \times 10^{-19}}{6{,}63 \times 10^{-34}} = 4{,}8 \times 10^{14}\ \text{Hz}
$$

La fréquence seuil vaut $4{,}8 \times 10^{14}$ Hz, ce qui correspond à $\lambda_0 = c/\nu_0 \approx 620$ nm (lumière rouge-orangée).

**4. Énergie cinétique maximale.**

Puisque $E = 2{,}76$ eV $> W = 2{,}0$ eV, l’émission a lieu :
$$
E_c^{\max} = E - W = 2{,}76 - 2{,}0 = 0{,}76\ \text{eV}
$$

Soit, en joules :
$$
E_c^{\max} = 4{,}42 \times 10^{-19} - 3{,}2 \times 10^{-19} = 1{,}2 \times 10^{-19}\ \text{J}
$$

**5. Lumière rouge à 700 nm.**

$$
E_{\text{rouge}} = \frac{1240}{700} = 1{,}8\ \text{eV}
$$

Comme $1{,}8$ eV $< W = 2{,}0$ eV, le photon n’a pas assez d’énergie : **aucun électron n’est émis**, même avec une lumière très intense. Seule une lumière plus bleue (ou ultraviolette), donc de fréquence supérieure au seuil, permettrait l’émission.

:::remarque Contrôle
$\nu_0 = 4{,}8 \times 10^{14}$ Hz correspond à $\lambda_0 = c/\nu_0 \approx 620$ nm : notre lumière à 450 nm est bien au-dessus du seuil, la rouge à 700 nm en dessous. Les résultats sont cohérents.
:::
