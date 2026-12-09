---
titre: Sujet type BFEM — Puissance, travail et énergie cinétique (d'après BFEM 2024)
difficulte: 3
type: bfem
annee: 2024
indices:
  - Commence par le poids : P = m × g avec m en kilogrammes.
  - P = F × v ne s'utilise que si force et vitesse sont colinéaires.
  - Pour comparer deux énergies cinétiques, isole v² avant de calculer.
---

## Énoncé

On donne $g = 10$ N·kg⁻¹.

**1.** Une camionnette de masse $m = 1\,200$ kg roule à vitesse constante $v = 15$ m/s grâce à une force motrice $F = 3\,000$ N.

a) Calcule le poids de la camionnette. *(1 pt)*

b) Calcule la puissance mécanique de la force motrice. *(1 pt)*

c) Calcule le travail accompli par cette force pendant 4 minutes. *(1,5 pt)*

d) Détermine la distance parcourue pendant ce temps. *(1 pt)*

**2.** Calcule l'énergie cinétique de la camionnette. *(1,5 pt)*

**3.** Un camion de masse 20 tonnes souhaite acquérir la même énergie cinétique.

a) Calcule la vitesse qu'il doit avoir, en m/s. *(1,5 pt)*

b) Convertis ce résultat en km·h⁻¹. *(1 pt)*

## Solution

**1. a)**

$$
P_{\text{poids}} = m \times g = 1\,200 \times 10 = 12\,000\ \text{N}
$$

**b)**

$$
P_{\text{méca}} = F \times v = 3\,000 \times 15 = 45\,000\ \text{W} \quad (45\ \text{kW})
$$

**c)** $t = 4\ \text{min} = 240$ s :

$$
W = P_{\text{méca}} \times t = 45\,000 \times 240 = 1{,}08\times10^{7}\ \text{J}
$$

**d)**

$$
d = v \times t = 15 \times 240 = 3\,600\ \text{m} \quad (3{,}6\ \text{km})
$$

Vérification : $W = F \times d = 3\,000 \times 3\,600 = 1{,}08\times10^{7}$ J ✓

**2.**

$$
E_c = \frac12 m v^2 = \frac12 \times 1\,200 \times 15^2 = 600 \times 225 = 135\,000\ \text{J}
$$

**3. a)** Masse du camion : $20\ \text{t} = 20\,000$ kg.

$$
\frac12 \times 20\,000 \times v'^2 = 135\,000 \;\Longrightarrow\; v'^2 = \frac{270\,000}{20\,000} = 13{,}5
$$

$$
v' = \sqrt{13{,}5} \approx 3{,}67\ \text{m/s}
$$

**b)**

$$
v' \approx 3{,}67 \times 3{,}6 \approx 13{,}2\ \text{km/h}
$$

Le camion devrait rouler à environ **13,2 km/h** pour avoir la même énergie cinétique : plus la masse est grande, plus la vitesse peut être faible.
