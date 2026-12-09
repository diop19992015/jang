---
titre: Sujet type BAC — Pertes Joule d'une ligne de transport (d'après BAC 2025)
difficulte: 2
type: bac
annee: 2025
indices:
  - Le facteur de puissance relie puissance, tension et intensité : P = kUI.
  - La puissance perdue dans la ligne se calcule avec l'intensité qui la traverse, pas avec celle de l'appareil.
  - Convertis les heures en secondes pour obtenir une énergie en joules.
---

## Énoncé

**Sujet type BAC — Exercice (4,5 points).**

Une maison de quartier à Saint-Louis est alimentée en courant alternatif par une ligne de résistance totale $R = 3\ \Omega$. La tension efficace aux bornes des prises est $U = 230$ V. Un réfrigérateur de facteur de puissance $k = 0{,}8$ consomme une puissance de 1 840 W.

1. Donner le nom de l'énergie dissipée dans la ligne lors du transport du courant. — **0,5 pt**
2. Calculer l'intensité efficace traversant le réfrigérateur. — **1 pt**
3. On admet que l'intensité traversant la ligne est celle calculée en 2.
   1. Calculer la puissance perdue par effet Joule dans la ligne. — **1 pt**
   2. Calculer l'énergie perdue pendant 12 heures. — **1 pt**
4. Expliquer pourquoi le transport d'électricité se fait en haute tension. — **1 pt**

## Solution

**1. Nom de l'énergie dissipée.**

L'énergie dissipée dans la ligne par effet Joule est appelée **énergie (ou pertes) Joule** : elle se transforme en chaleur dans les fils.

**2. Intensité efficace.**

$$
P = k \times U \times I \;\Longrightarrow\; I = \frac{P}{k \, U}
$$

$$
I = \frac{1840}{0{,}8 \times 230} = \frac{1840}{184}
$$

$$
\boxed{I = 10\ \text{A}}
$$

**3. a) Puissance perdue par effet Joule.**

$$
P_j = R \times I^{2} = 3 \times 10^{2} = 3 \times 100
$$

$$
\boxed{P_j = 300\ \text{W}}
$$

**b) Énergie perdue pendant 12 heures.**

Conversion du temps :

$$
t = 12\ \text{h} = 12 \times 3600 = 43\,200\ \text{s}
$$

$$
E_j = P_j \times t = 300 \times 43\,200
$$

$$
\boxed{E_j = 1{,}296 \times 10^{7}\ \text{J}}
$$

*(Soit $E_j = 300 \times 12 = 3600$ Wh $= 3{,}6$ kWh : les deux écritures sont justes, à condition de ne pas mélanger les unités.)*

**4. Pourquoi un transport en haute tension ?**

Les pertes par effet Joule valent $P_j = R I^{2}$. À puissance transportée $P$ fixée ($P = UI$), **augmenter la tension $U$ diminue l'intensité $I$**, et les pertes, proportionnelles à $I^2$, deviennent négligeables : on transporte donc l'électricité sous haute tension pour réduire les pertes d'énergie dans les lignes.
