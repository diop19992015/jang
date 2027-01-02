---
titre: Sujet type BAC — Champs magnétiques : fil, solénoïde et force
difficulte: 3
type: bac
indices:
  - Distingue bien « champ subi » et « champ créé » : ce ne sont pas les mêmes formules.
  - Pour le champ du fil, $r$ est la distance au fil, pas une longueur de fil.
  - Termine par le sens avec la règle de la main droite.
---

## Énoncé

On donne : $\mu_0 = 4\pi \times 10^{-7}$ T·m·A$^{-1}$, $e = 1{,}60 \times 10^{-19}$ C, $m_e = 9{,}11 \times 10^{-31}$ kg.

**Partie A — Champ créé par un courant (5 points)**

Un fil droit vertical est parcouru par un courant $I = 8{,}0$ A dirigé vers le haut.

1. Décrire les lignes de champ magnétique autour du fil et donner leur sens. **(1 pt)**
2. Calculer l’intensité du champ à $r = 5{,}0$ cm du fil. **(2 pts)**

On enroule ensuite ce fil en un solénoïde de longueur $L = 40$ cm comportant $N = 800$ spires, parcouru par le même courant.

3. Calculer le champ magnétique à l’intérieur du solénoïde. **(2 pts)**

**Partie B — Force sur une charge (4 points)**

Un électron s’élance perpendiculairement à un champ magnétique uniforme $B = 2{,}0 \times 10^{-3}$ T avec une vitesse $v = 5{,}0 \times 10^{6}$ m·s$^{-1}$.

4. Calculer l’intensité de la force magnétique subie par l’électron. **(1,5 pt)**
5. Que devient la vitesse de l’électron après plusieurs tours de trajectoire ? Justifier. **(1 pt)**
6. Calculer le rayon de sa trajectoire circulaire. **(1,5 pt)**

## Solution

**Partie A**

**1.** Les lignes de champ d’un fil droit sont des **cercles concentriques** centrés sur le fil, situés dans des plans perpendiculaires au fil. Sens : règle de la main droite, pouce dans le sens du courant (vers le haut) → les doigts s’enroulent dans le **sens inverse des aiguilles d’une montre** (sens trigonométrique) pour un observateur qui regarde le fil d’en haut.

**2.** À la distance $r = 5{,}0$ cm $= 0{,}050$ m :
$$
B = \frac{\mu_0 I}{2\pi r} = \frac{4\pi \times 10^{-7} \times 8{,}0}{2\pi \times 0{,}050}
$$
$$
B = \frac{2 \times 10^{-7} \times 8{,}0}{0{,}050} = \frac{1{,}6 \times 10^{-6}}{0{,}050} = 3{,}2 \times 10^{-5} \ \text{T}.
$$

Le champ vaut **3,2 × 10⁻⁵ T**, du même ordre que le champ magnétique terrestre.

**3.** Nombre de spires par unité de longueur ($L = 0{,}40$ m) :
$$
n = \frac{800}{0{,}40} = 2\,000 \ \text{m}^{-1}
$$
$$
B = \mu_0 n I = 4\pi \times 10^{-7} \times 2\,000 \times 8{,}0 = 2{,}0 \times 10^{-2} \ \text{T}.
$$

Le champ à l’intérieur du solénoïde vaut **20 mT**, uniforme et dirigé selon l’axe (règle de la main droite).

**Partie B**

**4.** L’électron est lancé perpendiculairement au champ ($\sin 90° = 1$) :
$$
F = e\,v\,B = 1{,}60 \times 10^{-19} \times 5{,}0 \times 10^{6} \times 2{,}0 \times 10^{-3}
$$
$$
F = 1{,}6 \times 5{,}0 \times 2{,}0 \times 10^{-19+6-3} = 1{,}6 \times 10^{-15} \ \text{N}.
$$

**5.** La force magnétique est **perpendiculaire** à la vitesse à chaque instant : elle ne fournit aucun travail, l’énergie cinétique et donc l’intensité de la vitesse **restent constantes**. Seule la direction de la vitesse change : la trajectoire est un cercle, parcouru à vitesse constante tant que l’électron reste dans le champ.

**6.** La force centripète est assurée par la force magnétique :
$$
e\,v\,B = m_e\frac{v^{2}}{r} \Rightarrow r = \frac{m_e v}{e B}
$$
$$
r = \frac{9{,}11 \times 10^{-31} \times 5{,}0 \times 10^{6}}{1{,}60 \times 10^{-19} \times 2{,}0 \times 10^{-3}}
= \frac{4{,}56 \times 10^{-24}}{3{,}2 \times 10^{-22}} = 1{,}4 \times 10^{-2} \ \text{m}.
$$

Le rayon de la trajectoire est de **1,4 cm** : on peut ainsi courber et guider un faisceau d’électrons avec un champ magnétique.

:::methode Points clés
- Les lignes **cercles concentriques** et le sens (main droite) pour le fil.
- Les deux formules de champ créé : $\mu_0 I/2\pi r$ et $\mu_0 nI$, avec les unités converties.
- La justification « force perpendiculaire → aucun travail → vitesse constante ».
- Le rayon $r = mv/qB$ établi à partir de l’égalité force magnétique = force centripète.
:::
