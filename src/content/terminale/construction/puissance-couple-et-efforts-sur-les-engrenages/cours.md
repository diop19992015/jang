---
titre: Puissance, couple et efforts sur les engrenages
accroche: Puissance mécanique, couple, rendement d’une chaîne de transmission et efforts tangentiel, radial et axial sur les dentures.
series: S3, STIDD
ordre: 3
duree: 50
coefficient: 8
demo: false
statut: publie
partie: Transmission de puissance
source: https://officedubac.sn/wp-content/uploads/2024/07/Construction-S3-1er-gr-2024.pdf
objectifs:
  - Relier puissance, couple et vitesse angulaire
  - Calculer la puissance de sortie avec le rendement global
  - Calculer l’effort tangentiel sur une roue dentée
  - Calculer les efforts radial et axial sur une denture droite ou hélicoïdale
prerequis:
  - La transmission de puissance (rapports, fréquences de rotation)
  - Trigonométrie : tangente et cosinus
---

:::remarque À quoi ça sert au BAC ?
Après les vitesses, le sujet fait calculer la **puissance de sortie**, le **couple de sortie** et les **efforts sur une roue dentée** (tangentiel, axial, radial). Ces résultats servent ensuite à vérifier un arbre ou à choisir des roulements.
:::

## Puissance et couple

:::formule Puissance en rotation
$$
P = C \times \omega \qquad \omega = \frac{2\pi N}{60}
$$
$P$ en watts (W), $C$ en newtons-mètres (N·m), $\omega$ en radians par seconde, $N$ en tours par minute.
:::

## Le rendement

:::formule Rendement
$$
\eta = \frac{P_{\text{sortie}}}{P_{\text{entrée}}} \qquad \eta_{\text{global}} = \eta_1 \times \eta_2 \times \dots
$$
Le rendement est toujours **inférieur à 1** : une partie de la puissance est perdue en frottements et en chaleur.
:::

:::exemple Couple de sortie
Moteur de 1,5 kW ; rendement global 0,8 ; fréquence de sortie 60 tr/min.

- Puissance de sortie : $P_s = 0{,}8 \times 1\,500 = 1\,200$ W.
- Vitesse angulaire : $\omega_s = \dfrac{2\pi \times 60}{60} = 2\pi \approx 6{,}283$ rad/s.
- Couple de sortie : $C_s = \dfrac{1\,200}{6{,}283} \approx 191$ N·m.
:::

Un **réducteur** diminue la vitesse et **augmente le couple** : à puissance presque constante, $C$ et $\omega$ varient en sens inverse.

## Les efforts sur une denture

:::formule Effort tangentiel
$$
F_t = \frac{C}{R} = \frac{2\,C}{d} \qquad d = m\,Z
$$
$R$ : rayon primitif, en mètres.
:::

:::formule Denture droite
$$
F_r = F_t \times \tan \alpha
$$
$\alpha$ : angle de pression, généralement $20°$.
:::

:::formule Denture hélicoïdale
$$
F_a = F_t \times \tan \beta \qquad F_r = \frac{F_t \times \tan \alpha_n}{\cos \beta}
$$
$\beta$ : angle d’hélice ; $\alpha_n$ : angle de pression **réel** (normal). L’effort axial $F_a$ doit être repris par une **butée** ou un roulement adapté.
:::

:::exemple Efforts sur une roue
Roue de module 2 mm et de 50 dents, couple 191 N·m. Diamètre primitif : $d = 100$ mm, soit $R = 0{,}05$ m.

$$
F_t = \frac{191}{0{,}05} = 3\,820 \text{ N}
$$
Denture droite, $\alpha = 20°$ : $F_r = 3\,820 \times \tan 20° \approx 1\,390$ N.

Denture hélicoïdale, $\alpha_n = 20°$, $\beta = 15°$ :
$$
F_a = 3\,820 \times \tan 15° \approx 1\,024 \text{ N} \qquad F_r = \frac{3\,820 \times \tan 20°}{\cos 15°} \approx 1\,439 \text{ N}
$$
:::

:::erreur Erreurs classiques
- Laisser $N$ en tr/min dans $P = C\omega$ : il faut $\omega$ en **rad/s**.
- Garder le diamètre en millimètres dans $F_t = 2C/d$ : convertis en **mètres**.
- Multiplier les rendements à l’envers : la puissance de sortie est toujours **plus petite** que la puissance d’entrée.
- Oublier qu’une denture hélicoïdale crée un effort **axial**.
:::
