---
titre: Sujet type BAC — Régression linéaire et prévision (d'après BAC 2025)
difficulte: 2
type: bac
annee: 2025
indices:
  - Commence par calculer x̄ et ȳ : tout le reste en découle.
  - Justifie le modèle avant de calculer (nuage de points presque aligné).
  - N'arrondis qu'à la toute fin, à 10⁻² près.
---

## Énoncé

**Sujet type BAC — Exercice 2 (5 points).**

*Contexte : un centre de formation professionnelle de Thiès mesure l'efficacité de ses modules. Le tableau ci-dessous donne, pour cinq modules, le nombre d'heures de formation suivies (x) et le nombre de clients nouvellement fidélisés (y) :*

| Module | M1 | M2 | M3 | M4 | M5 |
| --- | --- | --- | --- | --- | --- |
| Heures de formation (x) | 10 | 20 | 30 | 40 | 50 |
| Clients fidélisés (y) | 15 | 22 | 29 | 37 | 44 |

1. Représenter (sur ton copie) le nuage de points et justifier le modèle retenu pour décrire y en fonction de x. **(1 point)**
2. Calculer $\bar{x}$, $\bar{y}$, $S_{xx}$ et $S_{xy}$. **(2 points)**
3. En déduire l'équation de la droite de régression $y = a + b x$, les coefficients étant donnés à $10^{-2}$ près. **(1 point)**
4. Combien de clients le centre peut-il espérer fidéliser avec un module de 60 heures ? **(1 point)**

## Solution

**1. Modèle.** En traçant les points $(10\,;15)$, $(20\,;22)$, $(30\,;29)$, $(40\,;37)$, $(50\,;44)$, on obtient un nuage **presque aligné** : les écarts par rapport à une droite sont faibles et alternent autour d'elle. On retient donc un **modèle de régression linéaire** :

$$
y = a + b x
$$

(On écarte un modèle à puissance ou exponentiel : la croissance n'est pas fortement accélérée.)

**2. Calculs.**

$$
\bar{x} = \frac{10+20+30+40+50}{5} = \frac{150}{5} = 30
$$

$$
\bar{y} = \frac{15+22+29+37+44}{5} = \frac{147}{5} = 29{,}4
$$

$$
S_{xx} = \sum_{i=1}^{5} x_i^2 - n\bar{x}^2 = (100+400+900+1600+2500) - 5 \times 900 = 5500 - 4500 = 1000
$$

$$
S_{xy} = \sum_{i=1}^{5} x_i y_i - n\bar{x}\bar{y}
$$

$$
\sum x_i y_i = 10 \times 15 + 20 \times 22 + 30 \times 29 + 40 \times 37 + 50 \times 44 = 150 + 440 + 870 + 1480 + 2200 = 5140
$$

$$
S_{xy} = 5140 - 5 \times 30 \times 29{,}4 = 5140 - 4410 = 730
$$

$$
\boxed{\bar{x} = 30, \quad \bar{y} = 29{,}4, \quad S_{xx} = 1000, \quad S_{xy} = 730}
$$

**3. Droite de régression.**

$$
b = \frac{S_{xy}}{S_{xx}} = \frac{730}{1000} = 0{,}73
$$

$$
a = \bar{y} - b\bar{x} = 29{,}4 - 0{,}73 \times 30 = 29{,}4 - 21{,}9 = 7{,}50
$$

$$
\boxed{y = 7{,}50 + 0{,}73\,x}
$$

**4. Prévision pour 60 heures.**

$$
y(60) = 7{,}50 + 0{,}73 \times 60 = 7{,}50 + 43{,}80 = 51{,}30
$$

$$
\boxed{\text{Environ } 51{,}30 \text{ clients, soit } \approx 51 \text{ clients}}
$$

*Interprétation : chaque heure de formation supplémentaire apporte en moyenne 0,73 client fidélisé, de quoi financer l'appui à la maternité du village décrit dans le sujet du BAC 2025.*
