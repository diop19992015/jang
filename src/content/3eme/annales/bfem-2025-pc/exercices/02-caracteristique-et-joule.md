---
titre: Sujet type BFEM — Caractéristique, loi de Joule et kWh (d'après BFEM 2025)
difficulte: 3
type: bfem
annee: 2025
indices:
  - Une droite passant par l'origine signifie U = R × I : R est le coefficient directeur.
  - Convertis mA en A et minutes en secondes avant tout calcul.
  - Pour passer des joules aux kWh, divise par 3 600 000.
---

## Énoncé

On donne $1\ \text{kWh} = 3{,}6\times10^{6}$ J.

**1.** Pour caractériser une résistance chauffante, un groupe d'élèves relève l'intensité $I$ du courant qui la parcourt et la tension $U$ à ses bornes :

| $I$ (A) | 0,0 | 0,4 | 0,8 | 1,2 | 1,6 |
| --- | --- | --- | --- | --- | --- |
| $U$ (V) | 0,0 | 12,0 | 24,0 | 36,0 | 48,0 |

a) Trace la caractéristique $U = f(I)$. Échelle : 1 cm pour 0,2 A et 1 cm pour 10 V. *(1,5 pt)*

b) Détermine graphiquement la valeur de la résistance et indique de quel conducteur il s'agit. *(1,5 pt)*

**2.** Un conducteur ohmique de résistance $R = 50\ \Omega$ est parcouru par un courant de 750 mA pendant 8 minutes.

a) Rappelle l'expression de la loi de Joule. *(1 pt)*

b) Calcule la puissance dissipée par ce conducteur. *(1 pt)*

c) Calcule l'énergie thermique dissipée, en joules puis en kilowattheures. *(2 pts)*

**3.** Un radiateur porte les indications : 230 V et 2000 W.

a) Donne la signification de chacune de ces indications. *(1,5 pt)*

b) Calcule l'intensité nominale du radiateur. *(1 pt)*

c) Quel risque court-on en y faisant passer un courant de 15 A ? *(1 pt)*

## Solution

**1. a)** On place les points $(0{,}4\ \text{A}\,;12\ \text{V})$, $(0{,}8\ \text{A}\,;24\ \text{V})$, $(1{,}2\ \text{A}\,;36\ \text{V})$ et $(1{,}6\ \text{A}\,;48\ \text{V})$ : ils sont tous alignés sur une droite passant par l'origine $O(0\,;0)$.

**b)** La caractéristique est rectiligne et passe par l'origine : c'est un **conducteur ohmique** et $U = R \times I$. Avec le point $(1{,}6\ \text{A}\,;48\ \text{V})$ :

$$
R = \frac{U}{I} = \frac{48}{1{,}6} = 30\ \Omega
$$

**2. a)** Loi de Joule : l'énergie dissipée sous forme de chaleur par un conducteur ohmique de résistance $R$, parcouru par un courant $I$ pendant une durée $t$, vaut

$$
Q = R \times I^2 \times t
$$

**b)** Conversion : $I = 750\ \text{mA} = 0{,}75$ A.

$$
P = R \times I^2 = 50 \times 0{,}75^2 = 50 \times 0{,}5625 = 28{,}125\ \text{W}
$$

**c)** $t = 8\ \text{min} = 480$ s :

$$
Q = P \times t = 28{,}125 \times 480 = 13\,500\ \text{J}
$$

En kilowattheures :

$$
Q = \frac{13\,500}{3{,}6\times10^{6}} = 0{,}00375\ \text{kWh}
$$

(Équivalent : $P = 0{,}028125$ kW et $t = \dfrac{8}{60}$ h → $Q = 0{,}028125 \times \dfrac{8}{60} = 0{,}00375$ kWh.)

**3. a)** **230 V** : tension **nominale** (tension à laquelle le radiateur doit être branché) ; **2000 W** : puissance **nominale** (puissance consommée dans ces conditions normales de fonctionnement).

**b)**

$$
I = \frac{P}{U} = \frac{2\,000}{230} \approx 8{,}7\ \text{A}
$$

**c)** Avec 15 A, l'intensité dépasse de loin l'intensité nominale (≈ 8,7 A). L'effet Joule étant proportionnel à $I^2$, le radiateur **surchauffe** : risque de détérioration de l'appareil, voire d'**incendie**.
