## Constantes

:::formule Constantes à connaître
| Grandeur | Symbole | Valeur | Unité |
| --- | --- | --- | --- |
| Constante de Planck | $h$ | $6{,}63 \times 10^{-34}$ | J·s |
| Vitesse de la lumière | $c$ | $3{,}00 \times 10^{8}$ | m·s$^{-1}$ |
| Charge élémentaire | $e$ | $1{,}60 \times 10^{-19}$ | C |
| Électron-volt | 1 eV | $1{,}60 \times 10^{-19}$ | J |
| Produit $hc$ | — | $1{,}99 \times 10^{-25}$ | J·m |

Utile en pratique : $hc \approx 1240\ \text{eV·nm}$.
:::

:::formule Relation pratique $E(\text{eV})$ et $\lambda(\text{nm})$
$$
E(\text{eV}) = \frac{1240}{\lambda(\text{nm})}
$$

Exemples : $\lambda = 400$ nm → $E = 3{,}1$ eV ; $\lambda = 620$ nm → $E = 2{,}0$ eV.
:::

## Photon

:::formule Énergie et quantité de mouvement du photon
$$
\boxed{E = h\,\nu = \frac{h\,c}{\lambda}} \quad (\text{J})
$$

$$
p = \frac{h}{\lambda} = \frac{h\,\nu}{c} \quad (\text{kg·m·s}^{-1})
$$

| Grandeur | Unité SI |
| --- | --- |
| $E$ | J (ou eV) |
| $\nu$ | Hz |
| $\lambda$ | m (ou nm) |
| $p$ | kg·m·s$^{-1}$ |
:::

## Effet photoélectrique

:::formule Seuil
$$
h\,\nu_0 = W
\qquad
\nu_0 = \frac{W}{h} \quad (\text{Hz})
\qquad
\lambda_0 = \frac{h\,c}{W} \quad (\text{m})
$$

Condition d’émission : $\nu \geq \nu_0$ (équivalent $\lambda \leq \lambda_0$).
:::

:::formule Relation d’Einstein (1905)
$$
\boxed{E_c^{\max} = h\,\nu - W}
$$

$$
E_c^{\max} = h\,\nu\left(1 - \frac{\nu_0}{\nu}\right) = h\,c\left(\frac{1}{\lambda} - \frac{1}{\lambda_0}\right)
$$

| Grandeur | Unité SI | En pratique |
| --- | --- | --- |
| $E_c$ | J | eV |
| $W$ | J | eV |
:::

:::formule Potentiel d’arrêt et courant de saturation
Si l’on applique une tension qui freine les photoélectrons jusqu’à annuler le courant :
$$
e\,U_0 = E_c^{\max}
\qquad\Rightarrow\qquad
U_0 = \frac{E_c^{\max}}{e}
$$

$U_0$ (en volts) vaut numériquement $E_c^{\max}$ exprimée en eV.

Courant de saturation : $I_s = n\,e$ ($n$ : nombre d’électrons émis par seconde). Nombre de photons reçus par seconde : $N = \dfrac{P}{h\nu}$ ; rendement quantique $\dfrac{n}{N}$.
:::

:::remarque Exemple de calcul
$\lambda = 500$ nm, $W = 2{,}25$ eV :
$$
E = \frac{1240}{500} = 2{,}48\ \text{eV}, \qquad
E_c^{\max} = 2{,}48 - 2{,}25 = 0{,}23\ \text{eV}
$$
Émission possible, mais énergie cinétique faible : les photoélectrons sont peu rapides.
:::

## Interprétation et dualité

:::formule Tableau des influences
| Paramètre | Augmente si… | Effet mesuré |
| --- | --- | --- |
| Fréquence $\nu$ | lumière bleue > rouge | $E_c^{\max}$ augmente |
| Intensité | lampe plus puissante | nombre d’électrons (courant) augmente |
| Travail d’extraction $W_0$ | autre métal | seuil déplacé ($\nu_0$ plus grand, $\lambda_0$ plus petit) |
:::

:::formule Dualité de la lumière
| Expérience | Aspect révélé |
| --- | --- |
| Interférences de Young | ondulatoire |
| Diffraction | ondulatoire |
| Effet photoélectrique | corpusculaire |
| Effet Compton | corpusculaire |

Dualité de la matière (Davisson-Germer) : un électron de vitesse $v$ présente une longueur d’onde $\lambda = h/(m_e v)$.
:::

:::remarque Application : cellule photoélectrique et solaire
Dans une cellule photovoltaïque, chaque photon d’énergie supérieure au gap libère un porteur de charge ; au-delà, l’excès est perdu en chaleur. C’est pourquoi le spectre solaire et la longueur d’onde seuil du matériau (silicium : $\lambda_0 \approx 1{,}1\ \mu$m) déterminent le rendement des panneaux solaires.
:::
