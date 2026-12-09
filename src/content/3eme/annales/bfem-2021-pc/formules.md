# Repères de méthode du BFEM 2021

> Lois, définitions et conduites d'expérience mobilisées dans le sujet, avec un exemple repris du corrigé.

## 1. Solutions et familles (partie 1)

| Notion | Repère |
| --- | --- |
| Solution saturée | le solvant ne peut plus dissoudre le soluté |
| Hydrocarbure | composé uniquement de **carbone** et d'**hydrogène** |
| Alcanes | formule générale $\text{C}_n\text{H}_{2n+2}$ (méthane CH₄, éthane C₂H₆, propane C₃H₈) |
| Oxydation du fer | à froid : Fe₂O₃ (oxyde ferrique) ; dans O₂ : Fe₃O₄ (oxyde magnétique) |
| BBT | jaune en milieu **acide**, bleu en milieu **basique**, vert en milieu neutre |

Exemple : le méthane CH₄ et le **propane** C₃H₈ sont tous deux des **alcanes**.

## 2. Équilibre des équations chimiques

Méthode : atomes les plus rares → hydrogène → oxygène → vérification des charges.

$$
2\text{Al} + 6\text{H}^+ \rightarrow 2\text{Al}^{3+} + 3\text{H}_2
$$

$$
\text{C}_3\text{H}_8 + 5\text{O}_2 \rightarrow 3\text{CO}_2 + 4\text{H}_2\text{O}
$$

## 3. Solutions (partie 2)

$$
n = C \times V \quad (V \text{ en L}) \qquad m = n \times M \qquad C_1V_1 = C_2V_2 \quad (\text{dilution})
$$

Exemple repris du corrigé : $C_1=1{,}5$ mol/L, $V=0{,}5$ L → $n=0{,}75$ mol ; $M(\text{NaOH})=40$ g/mol → $m=30$ g.

Après dilution de 10 mL dans 50 mL :

$$
C_2=\frac{1{,}5\times10}{50}=0{,}3\ \text{mol/L}
$$

À l'équivalence acido-basique : $n(\text{acide})=n(\text{base})$.

## 4. Optique (partie 3)

$$
C = \frac{1}{f} \quad (f \text{ en mètres}, C \text{ en dioptries δ})
$$

| Anomalie | Image | Verre correcteur |
| --- | --- | --- |
| Myopie | en avant de la rétine | divergente ($C<0$) |
| Hypermétropie | en arrière de la rétine | convergente ($C>0$) |

Exemple : $f_1=+50\ \text{mm}=0{,}05$ m → $C_1=+20\ \delta$ (convergente) ; $f_2=-2\ \text{cm}=-0{,}02$ m → $C_2=-50\ \delta$ (divergente).

## 5. Courant et mécanique (parties 3 et 4)

$$
q = I \times t \qquad n = \frac{q}{e} \qquad W = m \times g \times h
$$

Exemple : $I=0{,}4$ A pendant $t=600$ s → $q=240$ C ; $n=\dfrac{240}{1{,}6\times10^{-19}}=1{,}5\times10^{21}$ électrons.

$$
W = 0{,}5 \times 10 \times 1{,}5 = 7{,}5\ \text{J}
$$

## 6. Loi d'Ohm, puissance et effet Joule

$$
U = R \times I \qquad P = U \times I \qquad Q = P \times t
$$

| Grandeur | Appareil de mesure | Montage |
| --- | --- | --- |
| Tension $U$ | voltmètre | **en dérivation** |
| Intensité $I$ | ampèremètre | **en série** |

Exemple repris du corrigé : $U=12$ V, $I=0{,}3$ A → $R=\dfrac{12}{0{,}3}=40\ \Omega$ et $P=12\times0{,}3=3{,}6$ W.

Pour $Q=36$ kJ :

$$
t=\frac{Q}{P}=\frac{36\,000}{3{,}6}=10\,000\ \text{s}=\frac{10\,000}{3\,600}\approx2{,}78\ \text{h}
$$

## 7. Conduite d'expérience — mesurer la résistance

1. Repérer la tension **nominale** (12 V) et l'intensité **nominale** (300 mA) sur la notice.
2. Mesurer $U$ au voltmètre **en dérivation** et $I$ à l'ampèremètre **en série**.
3. Appliquer $R=\dfrac{U}{I}$ ; comparer à la valeur lue si le conducteur est ohmique (caractéristique $U=f(I)$ rectiligne passant par l'origine).
