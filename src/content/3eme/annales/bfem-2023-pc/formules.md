# Repères de méthode du BFEM 2023

> Lois, définitions et conduites d'expérience mobilisées dans le sujet, avec un exemple repris du corrigé.

## 1. Acido-base et solutions (partie 1)

| Repère | Rappel |
| --- | --- |
| Réaction exothermique | dégage de la chaleur → **augmentation de la température** |
| Dilution | le **nombre de moles** (ou la masse) du soluté reste invariable |
| BBT | **bleu** en milieu basique, jaune en milieu acide, vert en milieu neutre |
| Myopie / hypermétropie | corrigée par des lentilles **divergentes** / **convergentes** |

## 2. Unités du Système international

| Grandeur | Unité | Symbole |
| --- | --- | --- |
| Tension électrique | volt | V |
| Intensité du courant | ampère | A |
| Force (intensité) | newton | N |
| Masse | kilogramme | kg |
| Quantité de matière | mole | mol |
| Résistance | ohm | Ω |
| Énergie / travail | joule | J |
| Puissance | watt | W |

## 3. Hydrocarbures (partie 2)

| Famille | Formule générale |
| --- | --- |
| Alcanes | $\text{C}_n\text{H}_{2n+2}$ |
| Alcènes | $\text{C}_n\text{H}_{2n}$ |
| Alcynes | $\text{C}_n\text{H}_{2n-2}$ |

Définition : un hydrocarbure est un composé formé uniquement de **carbone** et d'**hydrogène**.
$n=4$ → $\text{C}_4\text{H}_{10}$ : le **butane**.

## 4. Combustion — méthode en 3 temps

$$
2\text{C}_4\text{H}_{10} + 13\text{O}_2 \rightarrow 8\text{CO}_2 + 10\text{H}_2\text{O}
$$

$$
n=\frac{V}{V_m} \quad\longrightarrow\quad \text{rapport stœchiométrique} \quad\longrightarrow\quad m=n\times M
$$

Exemple repris du corrigé : $V=5{,}6$ L → $n(\text{O}_2)=0{,}25$ mol,

$$
n(\text{C}_4\text{H}_{10})=0{,}25\times\frac{2}{13}\approx0{,}0385\ \text{mol} \;\Rightarrow\; m\approx0{,}0385\times58\approx2{,}23\ \text{g}
$$

$$
n(\text{H}_2\text{O})=0{,}25\times\frac{10}{13}\approx0{,}192\ \text{mol} \;\Rightarrow\; m\approx0{,}192\times18\approx3{,}46\ \text{g}
$$

## 5. Loi d'Ohm et loi de Joule (partie 3)

$$
U = R \times I \qquad Q = I \times t \qquad n = \frac{Q}{e} \qquad Q_{th} = R \times I^2 \times t = U \times I \times t
$$

Exemple : $U=50$ V, $I=0{,}25$ A → $R=200\ \Omega$ ; $t=900$ s → $Q=225$ C et $Q_{th}=11\,250$ J.

$$
n=\frac{225}{1{,}6\times10^{-19}}\approx1{,}41\times10^{21}\ \text{charges}
$$

## 6. Résistivité — conduite d'expérience

$$
R = \rho\frac{L}{s}
$$

1. Mesurer $U$ au voltmètre (en dérivation) et $I$ à l'ampèremètre (en série).
2. Calculer $R=\dfrac{U}{I}$.
3. Convertir la section : $s = 2\ \text{mm}^2 = 2\times10^{-6}$ m².
4. En déduire $L=\dfrac{R\,s}{\rho}$.

$$
L=\frac{200\times2\times10^{-6}}{1{,}4\times10^{-8}}\approx2{,}86\times10^{4}\ \text{m}\approx28{,}6\ \text{km}
$$
