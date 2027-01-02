---
titre: Effet photoélectrique : seuil et énergie cinétique
difficulte: 1
type: entrainement
indices:
  - Convertis la longueur d’onde en mètres avant tout calcul.
  - Utilise $E = hc/\lambda$ pour l’énergie du photon.
  - Vérifie toujours que $E > W$ avant de conclure.
---

## Énoncé

On donne : $h = 6{,}63 \times 10^{-34}$ J·s, $c = 3{,}00 \times 10^{8}$ m·s$^{-1}$, $1\ \text{eV} = 1{,}60 \times 10^{-19}$ J.

Une lumière monochromatique de longueur d’onde $\lambda = 450$ nm éclaire une cathode métallique de travail d’extraction $W = 2{,}0$ eV.

1. Convertir $\lambda$ en mètres et $W$ en joules.
2. Calculer l’énergie $E$ d’un photon de cette lumière, en joules puis en eV.
3. Calculer la fréquence seuil $\nu_0$ de ce métal.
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
E = \frac{4{,}42 \times 10^{-19}}{1{,}60 \times 10^{-19}} = 2{,}76\ \text{eV} \approx 2{,}8\ \text{eV}
$$

**3. Fréquence seuil.**

$$
\nu_0 = \frac{W}{h} = \frac{3{,}2 \times 10^{-19}}{6{,}63 \times 10^{-34}} = 4{,}8 \times 10^{14}\ \text{Hz}
$$

La fréquence seuil vaut $4{,}8 \times 10^{14}$ Hz, soit $\lambda_0 = c/\nu_0 \approx 620$ nm : elle se situe dans le visible, **côté rouge-orangé**.

**4. Énergie cinétique maximale.**

Puisque $E = 2{,}76$ eV $> W = 2{,}0$ eV, l’émission a lieu :
$$
E_c^{\max} = E - W = 2{,}76 - 2{,}0 = 0{,}76\ \text{eV}
$$

Soit, en joules :
$$
E_c^{\max} = 0{,}76 \times 1{,}60 \times 10^{-19} = 1{,}2 \times 10^{-19}\ \text{J}
$$

**5. Lumière rouge à 700 nm.**

$$
E_{\text{rouge}} = \frac{1{,}99 \times 10^{-25}}{7{,}0 \times 10^{-7}} = 2{,}8 \times 10^{-19}\ \text{J} = 1{,}8\ \text{eV}
$$

Comme $E_{\text{rouge}} = 1{,}8$ eV $< W = 2{,}0$ eV, le photon n’a pas assez d’énergie : **aucun électron n’est émis**, même si la lumière est très intense. Seule l’augmentation de la fréquence (lumière bleue ou ultraviolette) permettrait l’émission.

:::remarque Contrôle
$\lambda_0 = hc/W = 1{,}99 \times 10^{-25}/3{,}2 \times 10^{-19} \approx 620$ nm : la lumière à 450 nm ($\lambda < \lambda_0$) provoque l’émission, la rouge à 700 nm ($\lambda > \lambda_0$) non. Les résultats sont cohérents.
:::
