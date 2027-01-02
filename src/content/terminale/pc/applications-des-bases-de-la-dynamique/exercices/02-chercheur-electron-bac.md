---
titre: Sujet type BAC — Électron dans un champ électrique et virage
difficulte: 3
type: bac
indices:
  - Traite le mouvement comme un projectile en remplaçant $g$ par $a = eE/m_e$.
  - Pour le virage, compare la force centripète nécessaire à l’adhérence maximale.
  - Conclus toujours par une valeur numérique avec son unité.
---

## Énoncé

On donne : $e = 1{,}60 \times 10^{-19}$ C, $m_e = 9{,}11 \times 10^{-31}$ kg, $g = 9{,}81$ m·s$^{-2}$.

**Partie A — Électron dans un condensateur plan (5 points)**

Un électron est lancé horizontalement avec une vitesse $v_0 = 4{,}0 \times 10^{6}$ m·s$^{-1}$ dans un condensateur plan de longueur $L = 2{,}0$ cm, où règne un champ électrique uniforme vertical dirigé vers le bas, d’intensité $E = 5{,}0 \times 10^{3}$ V·m$^{-1}$. On néglige l’effet du poids sur l’électron.

1. Calculer la force électrique subie par l’électron et sa direction. **(1,5 pt)**
2. Calculer l’accélération verticale de l’électron. **(1,5 pt)**
3. Déterminer la durée de traversée du condensateur. **(1 pt)**
4. Calculer la déviation verticale $y$ de l’électron à la sortie. **(1 pt)**

**Partie B — Virage automobile (4 points)**

Une voiture parcourt un virage circulaire de rayon $r = 60$ m sur une chaussée sèche de coefficient d’adhérence $\mu = 0{,}80$.

5. Calculer la vitesse maximale que la voiture peut avoir sans déraper. **(2 pts)**
6. Exprimer l’accélération centripète correspondante en multiple de $g$. **(1 pt)**
7. Que se passe-t-il si la chaussée est mouillée ($\mu = 0{,}40$) et que la voiture roule à la vitesse calculée en 5 ? **(1 pt)**

## Solution

**Partie A**

**1.** La force électrique est $\vec{F} = q\vec{E}$ avec $q = -e$. Son intensité vaut :
$$
F = eE = 1{,}60 \times 10^{-19} \times 5{,}0 \times 10^{3} = 8{,}0 \times 10^{-16} \ \text{N}.
$$
Comme la charge est **négative**, la force est dirigée **opposée au champ**, c’est-à-dire vers le haut : l’électron est attiré par la plaque positive.

**2.** Par la loi fondamentale, dans le référentiel terrestre (galiléen) :
$$
a = \frac{F}{m_e} = \frac{8{,}0 \times 10^{-16}}{9{,}11 \times 10^{-31}} = 8{,}8 \times 10^{14} \ \text{m·s}^{-2}.
$$
L’accélération est verticale, dirigée vers le haut (sens de la force).

**3.** L’électron traverse horizontalement sans accélération sur $Ox$ (MRU) :
$$
t = \frac{L}{v_0} = \frac{2{,}0 \times 10^{-2}}{4{,}0 \times 10^{6}} = 5{,}0 \times 10^{-9} \ \text{s} = 5{,}0 \ \text{ns}.
$$

**4.** Le mouvement vertical est un MRUV partant du repos (pas de vitesse verticale initiale) :
$$
y = \frac{1}{2} a t^{2} = \frac{1}{2} \times 8{,}8 \times 10^{14} \times (5{,}0 \times 10^{-9})^{2}
$$
$$
y = \frac{1}{2} \times 8{,}8 \times 10^{14} \times 25 \times 10^{-18} = 1{,}1 \times 10^{-2} \ \text{m} = 1{,}1 \ \text{cm}.
$$

L’électron est dévié de **1,1 cm vers le haut**, vers la plaque positive. Il ne ressort du condensateur que si la distance entre son point d’entrée et cette plaque dépasse 1,1 cm ; sinon, il la heurte.

**Partie B**

**5.** La force centripète est assurée par le frottement des pneus. La condition de non-dérapage s’écrit :
$$
\mu\,mg \geq m\frac{v^{2}}{r} \Rightarrow v_{\max} = \sqrt{\mu g r}
$$
$$
v_{\max} = \sqrt{0{,}80 \times 9{,}81 \times 60} = \sqrt{470{,}9} = 21{,}7 \ \text{m·s}^{-1} \approx 78 \ \text{km·h}^{-1}.
$$

**6.** L’accélération centripète à cette vitesse est :
$$
a_c = \frac{v_{\max}^{2}}{r} = \frac{470{,}9}{60} = 7{,}85 \ \text{m·s}^{-2},
\qquad \frac{a_c}{g} = \frac{7{,}85}{9{,}81} = 0{,}80.
$$
Soit $a_c = 0{,}80\,g$ : à la limite d’adhérence, $m a_c = \mu m g$, donc $a_c = \mu g$, ce que l’on retrouve.

**7.** Si la chaussée est mouillée, $\mu$ tombe à $0{,}40$ et l’adhérence maximale n’est plus que
$$
v'_{\max} = \sqrt{0{,}40 \times 9{,}81 \times 60} = 15{,}3 \ \text{m·s}^{-1} \approx 55 \ \text{km·h}^{-1}.
$$
La voiture roule à $21{,}7$ m·s$^{-1}$, largement au-dessus : la force nécessaire $mv^2/r$ dépasse l’adhérence disponible, la voiture **dérape** vers l’extérieur du virage. C’est pourquoi on réduit la vitesse quand il pleut.

:::methode Points clés
- Le sens de la force (opposé à $\vec{E}$ pour une charge négative), avec justification.
- Les trois temps calculés séparément : traversée, accélération, déviation.
- L’expression $v_{\max} = \sqrt{\mu g r}$ déduite de la comparaison adhérence / centripète.
- Des résultats avec unités et une conclusion interprétée (dérapage).
:::
