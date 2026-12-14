---
titre: Sujet type BAC — Calorimétrie et changements d’état
difficulte: 3
type: bac
indices:
  - Sépare les étapes : échauffement (mcΔT), puis changement d’état (mL), puis échauffement du produit.
  - Écris l’équation du calorimètre : somme des Q nuls.
  - Contrôle : T_finale doit être entre les températures initiales.
---

## Énoncé

**Contexte.** On chauffe $m = 0{,}50\ \mathrm{kg}$ d’eau solide (glace) initialement à $-10\ {}^{\circ}\mathrm{C}$ jusqu’à obtenir de la vapeur à $120\ {}^{\circ}\mathrm{C}$. On donne :

- $c_{\text{glace}} = 2100\ \mathrm{J \cdot kg^{-1} \cdot K^{-1}}$ ; $c_{\text{eau}} = 4180\ \mathrm{J \cdot kg^{-1} \cdot K^{-1}}$ ; $c_{\text{vapeur}} = 2000\ \mathrm{J \cdot kg^{-1} \cdot K^{-1}}$ ;
- $L_f(\text{eau}) = 3{,}34 \times 10^{5}\ \mathrm{J \cdot kg^{-1}}$ ; $L_v(\text{eau}) = 2{,}26 \times 10^{6}\ \mathrm{J \cdot kg^{-1}}$.

**Partie A — Échauffement de la glace** (2 points)

1. Calculer la chaleur nécessaire pour amener la glace de $-10\ {}^{\circ}\mathrm{C}$ à $0\ {}^{\circ}\mathrm{C}$. (1 pt)
2. Donner l’unité SI de cette chaleur et justifier le signe obtenu. (1 pt)

**Partie B — Changements d’état** (3 points)

3. Calculer la chaleur de fonte de la glace à $0\ {}^{\circ}\mathrm{C}$. (1 pt)
4. Calculer la chaleur de vaporisation de l’eau à $100\ {}^{\circ}\mathrm{C}$. (1 pt)
5. Quelle étape consomme le plus d’énergie ? Justifier par les ordres de grandeur. (1 pt)

**Partie C — Chauffage complet** (3 points)

6. Calculer la chaleur totale $Q_{\text{totale}}$ pour transformer la glace de $-10\ {}^{\circ}\mathrm{C}$ en vapeur à $120\ {}^{\circ}\mathrm{C}$. (1,5 pt)
7. Calculer la puissance moyenne d’une résistance électrique pour réaliser cette transformation en $30\ \mathrm{min}$. (1,5 pt)

**Partie D — Calorimètre** (2 points)

8. $0{,}30\ \mathrm{kg}$ de cuivre à $150\ {}^{\circ}\mathrm{C}$ (calorimètre négligé) sont plongés dans $1{,}2\ \mathrm{kg}$ d’eau à $20\ {}^{\circ}\mathrm{C}$. Calculer la température finale $T_f$. (1,5 pt)
9. Un élève écrit $T_f = 200\ {}^{\circ}\mathrm{C}$. Pourquoi est-ce physiquement impossible ? (0,5 pt)

**Barème total : 10 points**

## Solution

**1. Échauffement de la glace ($-10 \\to 0\ {}^{\circ}\mathrm{C}$).**

$$
\Delta T = 0 - (-10) = 10\ \mathrm{K}
$$

$$
Q_1 = m c_{\text{glace}} \Delta T = 0{,}50 \times 2100 \times 10 = 10\,500\ \mathrm{J} = 1{,}05 \times 10^{4}\ \mathrm{J}
$$

**2. Unité et signe.**

L’unité SI de l’énergie est le **joule** ($\mathrm{J}$). Le signe est **positif** : la glace **reçoit** de l’énergie (elle se réchauffe).

**3. Fonte à $0\ {}^{\circ}\mathrm{C}$.**

$$
Q_2 = m L_f = 0{,}50 \times 3{,}34 \times 10^{5} = 1{,}67 \times 10^{5}\ \mathrm{J}
$$

**4. Vaporisation à $100\ {}^{\circ}\mathrm{C}$.**

$$
Q_4 = m L_v = 0{,}50 \times 2{,}26 \times 10^{6} = 1{,}13 \times 10^{6}\ \mathrm{J}
$$

**5. Étape la plus coûteuse.**

- Échauffement glace : $1{,}05 \times 10^{4}\ \mathrm{J}$
- Fonte : $1{,}67 \times 10^{5}\ \mathrm{J}$
- Échauffement eau 0 → 100 : $Q_3 = 0{,}50 \times 4180 \times 100 = 2{,}09 \times 10^{5}\ \mathrm{J}$
- Vaporisation : $1{,}13 \times 10^{6}\ \mathrm{J}$
- Surchauffe vapeur : $Q_5 = 0{,}50 \times 2000 \times 20 = 2{,}0 \times 10^{4}\ \mathrm{J}$

La **vaporisation** ($1{,}13 \times 10^{6}\ \mathrm{J}$) est l’étape la plus énergivore : sa chaleur latente est près de sept fois celle de la fusion et domine largement les échauffements ($10^4$ à $10^5\ \mathrm{J}$) : passer à l’état gazeux impose de rompre presque toutes les liaisons entre molécules.

**6. Chaleur totale.**

$$
Q_{\text{totale}} = Q_1 + Q_2 + Q_3 + Q_4 + Q_5
$$

$$
Q_{\text{totale}} = 10\,500 + 167\,000 + 209\,000 + 1\,130\,000 + 20\,000
$$

$$
Q_{\text{totale}} = 1\,536\,500\ \mathrm{J} \approx 1{,}54 \times 10^{6}\ \mathrm{J} \ (\approx 1{,}5\ \mathrm{MJ})
$$

**7. Puissance nécessaire.**

$t = 30\ \mathrm{min} = 1800\ \mathrm{s}$ :

$$
P = \frac{Q}{t} = \frac{1\,536\,500}{1800} \approx 854\ \mathrm{W} \approx 0{,}85\ \mathrm{kW}
$$

**8. Température finale du mélange.**

$$
m_{Cu} c_{Cu} (T_f - 150) + m_w c_w (T_f - 20) = 0
$$

$$
0{,}30 \times 385 \times (T_f - 150) + 1{,}2 \times 4180 \times (T_f - 20) = 0
$$

$$
115{,}5\,T_f - 17\,325 + 5016\,T_f - 100\,320 = 0
$$

$$
5131{,}5\,T_f = 117\,645 \Rightarrow T_f = \frac{117\,645}{5131{,}5} \approx 22{,}9\ {}^{\circ}\mathrm{C}
$$

**9. Impossibilité de $T_f = 200\ {}^{\circ}\mathrm{C}$.**

$200\ {}^{\circ}\mathrm{C}$ dépasse la température la plus élevée du système ($150\ {}^{\circ}\mathrm{C}$ du cuivre) : sans source extérieure, la chaleur ne peut passer que du corps chaud vers le corps froid — $T_f$ doit obligatoirement être **entre** $20\ {}^{\circ}\mathrm{C}$ et $150\ {}^{\circ}\mathrm{C}$. L’affirmation viole le premier principe (conservation de l’énergie).

:::methode Ce que le correcteur attend
- Les 5 étapes séparées avec les bonnes formules : $mc\Delta T$ pour les échauffements, $mL$ pour les paliers.
- Les résultats en $\mathrm{J}$ avec puissance de 10 correctement posée.
- La comparaison d’ordres de grandeur ($10^6$ vs $10^5$).
- $P = Q/t$ avec $t$ en secondes.
- L’équation de calorimétrie avec contrôle physique de $T_f$.
:::
