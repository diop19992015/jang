---
titre: Moyenne, médiane et écart-type
difficulte: 1
type: entrainement
indices:
  - Range d'abord les valeurs dans l'ordre croissant.
  - La moyenne pondérée se calcule en multipliant chaque valeur par son effectif.
  - Calcule d'abord la moyenne avant les écarts.
---

## Énoncé

On considère les notes obtenues par 10 élèves de Seconde au contrôle de SVT :

5 ; 7 ; 7 ; 8 ; 9 ; 9 ; 9 ; 11 ; 12 ; 14

**1.** Donner l’effectif total, la note mode et l’étendue des notes.

**2.** Calculer la moyenne des notes.

**3.** Déterminer la médiane des notes.

**4.** Calculer la variance puis l’écart-type de cette série.

**5.** Calculer le premier et le troisième quartile, puis l’interquartile.

## Solution

**1.** L’effectif total est le nombre d’élèves :

$$
N=10.
$$

Le mode est la note qui apparaît le plus souvent : **9** (effectif 3). L’étendue est :

$$
R=14-5=9.
$$

**2.** La moyenne :

$$
\bar{x}=\frac{5+7+7+8+9+9+9+11+12+14}{10}=\frac{91}{10}=9{,}1.
$$

**3.** Les valeurs sont déjà ordonnées et $N=10$ est pair : la médiane est la moyenne des valeurs d’indice 5 et 6 :

$$
\text{Médiane}=\frac{9+9}{2}=9.
$$

**4.** On calcule les écarts à la moyenne $\bar{x}=9{,}1$ :

| $x_i$ | $x_i-\bar{x}$ | $(x_i-\bar{x})^2$ | effectif |
| --- | --- | --- | --- |
| 5 | $-4{,}1$ | $16{,}81$ | 1 |
| 7 | $-2{,}1$ | $4{,}41$ | 2 |
| 8 | $-1{,}1$ | $1{,}21$ | 1 |
| 9 | $-0{,}1$ | $0{,}01$ | 3 |
| 11 | $1{,}9$ | $3{,}61$ | 1 |
| 12 | $2{,}9$ | $8{,}41$ | 1 |
| 14 | $4{,}9$ | $24{,}01$ | 1 |

Somme pondérée des carrés :

$$
16{,}81+2\times4{,}41+1{,}21+3\times0{,}01+3{,}61+8{,}41+24{,}01=62{,}9.
$$

Variance :

$$
V=\frac{62{,}9}{10}=6{,}29.
$$

Écart-type :

$$
\sigma=\sqrt{6{,}29}\approx2{,}51.
$$

Vérification par la formule pratique : $\dfrac{\sum x_i^2}{N}-\bar{x}^2=\dfrac{891}{10}-9{,}1^2=89{,}1-82{,}81=6{,}29$.

L’écart-type est d’environ 2,51 points : les notes sont modérément dispersées autour de la moyenne 9,1.

**5.** Rangs des quartiles : $(N+1)/4=2{,}75$ et $3(N+1)/4=8{,}25$.

- $Q_1$ : entre les valeurs d’indice 2 et 3, qui valent toutes deux 7, donc $Q_1=7$.
- $Q_3$ : entre les valeurs d’indice 8 (11) et 9 (12), on prend leur moyenne :

$$
Q_3=\frac{11+12}{2}=11{,}5.
$$

Écart interquartile :

$$
I=Q_3-Q_1=11{,}5-7=4{,}5.
$$

Les 50 % centraux des notes s’étalent sur 4,5 points.
