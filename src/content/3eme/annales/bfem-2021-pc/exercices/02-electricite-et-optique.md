---
titre: Sujet type BFEM — Électricité et optique (d'après BFEM 2021)
difficulte: 3
type: bfem
annee: 2021
indices:
  - Convertis mA en A et minutes en secondes avant toute formule.
  - Chaîne complète : U = RI, puis P = UI, puis Q = Pt.
  - Pour la vergence, la distance focale doit être exprimée en mètres.
---

## Énoncé

On donne $e = 1{,}6\times10^{-19}$ C et $g = 10$ N·kg⁻¹.

**1.** Une lampe de bureau fonctionne sous une tension de 9 V et absorbe un courant d'intensité 150 mA.

a) Calcule la résistance de la lampe. *(1 pt)*

b) Calcule la puissance électrique de la lampe. *(1 pt)*

c) Calcule la quantité de chaleur dégagée par effet Joule pendant 2 minutes de fonctionnement. *(1,5 pt)*

**2.** Calcule le nombre d'électrons qui traversent la section de la lampe pendant ces 2 minutes. *(1 pt)*

**3.** Un objet de masse $m = 2$ kg tombe verticalement d'une hauteur $h = 1{,}5$ m.

a) Calcule le travail du poids. *(1 pt)*

b) À quelle vitesse arrive-t-il au sol, si l'on néglige les frottements ? *(1 pt)*

**4.** Un ophtalmologue prescrit à un patient une lentille de distance focale $f = -0{,}5$ m pour l'œil droit et une lentille de $f = +0{,}25$ m pour l'œil gauche.

a) Calcule la vergence de chaque lentille et précise sa nature. *(1 pt)*

b) Quelle anomalie de vision chacune de ces lentilles corrige-t-elle ? *(1 pt)*

## Solution

**1. a)** Conversion : $I = 150\ \text{mA} = 0{,}15$ A.

$$
R = \frac{U}{I} = \frac{9}{0{,}15} = 60\ \Omega
$$

**b)**

$$
P = U \times I = 9 \times 0{,}15 = 1{,}35\ \text{W}
$$

**c)** $t = 2\ \text{min} = 120$ s :

$$
Q = P \times t = 1{,}35 \times 120 = 162\ \text{J}
$$

**2.** La quantité d'électricité se calcule avec l'intensité (et non avec l'énergie de 162 J) : $q = I \times t = 0{,}15 \times 120 = 18$ C, donc

$$
n = \frac{q}{e} = \frac{18}{1{,}6\times10^{-19}} = 1{,}125\times10^{20}\ \text{électrons}
$$

**3. a)** $W = m \times g \times h = 2 \times 10 \times 1{,}5 = 30$ J.

**b)** L'énergie potentielle est intégralement convertie en énergie cinétique :

$$
mgh = \frac12 mv^2 \;\Longrightarrow\; v = \sqrt{2gh} = \sqrt{2\times10\times1{,}5} = \sqrt{30}\approx5{,}48\ \text{m/s}
$$

**4. a)**

$$
C_{\text{droite}} = \frac{1}{-0{,}5} = -2\ \delta \;\Longrightarrow\; \text{lentille divergente}
$$

$$
C_{\text{gauche}} = \frac{1}{0{,}25} = +4\ \delta \;\Longrightarrow\; \text{lentille convergente}
$$

**b)** La vergence **négative** corrige une **myopie** (l'image se forme en avant de la rétine) ; la vergence **positive** corrige une **hypermétropie** (l'image se forme en arrière de la rétine).
