# Repères de méthode du BFEM 2025

> Lois, définitions et conduites d'expérience mobilisées dans le sujet, avec un exemple repris du corrigé.

## 1. Vocabulaire général (partie 1)

| Notion | Repère |
| --- | --- |
| Solution saturée | le solvant ne peut plus dissoudre le soluté |
| BBT au **jaune** | solution **acide** |
| $\text{C}_n\text{H}_{2n}$ | famille des **alcènes** |
| Travail d'une force | proportionnel à $F$ **et à la longueur** du déplacement |
| Résistance | unité : l'**ohm (Ω)** |
| Électrisation par frottement | transfert **d'électrons** |
| Courant dans un électrolyte | déplacement **d'ions** |
| Wattheure | unité d'**énergie** ($1\ \text{Wh}=3600$ J) |

## 2. Familles d'hydrocarbures

| Famille | Formule générale | Exemple |
| --- | --- | --- |
| Alcanes | $\text{C}_n\text{H}_{2n+2}$ | éthane $\text{C}_2\text{H}_6$ |
| Alcènes | $\text{C}_n\text{H}_{2n}$ | éthène $\text{C}_2\text{H}_4$ |
| **Alcynes** | $\text{C}_n\text{H}_{2n-2}$ | acétylène $\text{C}_2\text{H}_2$ |

## 3. Réaction acide-métal (partie 2)

$$
\text{Zn} + 2\text{H}^+ \rightarrow \text{Zn}^{2+} + \text{H}_2 \uparrow
$$

| Repère | Rappel |
| --- | --- |
| Gaz dégagé | **dihydrogène** (identification : flamme → petite détonation) |
| Réaction qui dégage de la chaleur | **exothermique** |
| Cuivre + HCl dilué | **ne réagit pas** à froid → il reste au fond du tube |

## 4. Dosage par volume de gaz — méthode en 4 temps

Exemple repris du corrigé : $v=120$ mL, $V_m=24$ L/mol, alliage de 1,00 g.

$$
n(\text{H}_2)=\frac{v}{V_m}=\frac{0{,}120}{24}=5\times10^{-3}\ \text{mol}
\;\Longrightarrow\;
n(\text{Zn})=n(\text{H}_2)
$$

$$
m(\text{Zn})=5\times10^{-3}\times65=0{,}325\ \text{g}
\qquad
m(\text{Cu})=1{,}00-0{,}325=0{,}675\ \text{g}
$$

## 5. Loi d'Ohm et caractéristique (partie 3)

$$
U = R \times I
$$

**Conduite d'expérience** : tracer $U=f(I)$ avec les points relevés (échelle 1 cm → 0,25 A et 1 cm → 10 V) ; si la droite passe par l'origine, le conducteur est ohmique et $R$ est son coefficient directeur.

Exemple repris du corrigé : point $(2\ \text{A}\,;64\ \text{V})$ → $R=\dfrac{64}{2}=32\ \Omega$.

## 6. Loi de Joule et puissance

$$
P = R \times I^2 \qquad Q = R \times I^2 \times t = P \times t \qquad P = \frac{W}{t}
$$

Exemple : $R=32\ \Omega$, $I=0{,}5$ A → $P=8$ W ; sur $t=300$ s :

$$
Q = 8 \times 300 = 2\,400\ \text{J}
$$

## 7. Conversion en kWh

$$
1\ \text{kWh} = 3{,}6\times10^{6}\ \text{J}
$$

$$
E = \frac{2\,400}{3{,}6\times10^{6}} \approx 6{,}7\times10^{-4}\ \text{kWh}
$$

(Équivalent : $P=0{,}008$ kW et $t=\dfrac{1}{12}$ h → $E=P\times t$.)

## 8. Puissance et tension nominales

$$
I_{\text{nominale}} = \frac{P_{\text{nominale}}}{U_{\text{nominale}}} = \frac{1\,500}{220} \approx 6{,}8\ \text{A}
$$

| Indication | Signification |
| --- | --- |
| 220 V | **tension nominale** : tension d'utilisation normale |
| 1500 W | **puissance nominale** : puissance consommée dans ces conditions |

**Risque** : un courant de 10 A dépasse l'intensité nominale → l'effet Joule ($\propto I^2$) fait **surchauffer** l'appareil, avec risque de détérioration ou d'incendie.
