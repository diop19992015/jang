---
titre: Sujet type BAC — Force de Lorentz, hélice et déflexion
difficulte: 3
type: bac
indices:
  - Décompose la vitesse en $v_{\parallel}$ et $v_{\perp}$ avant tout calcul.
  - Pour le rayon, utilise la seule composante perpendiculaire au champ.
  - Termine par le pas de l’hélice et son interprétation physique.
---

## Énoncé

On donne : $e = 1{,}60 \times 10^{-19}$ C, $m_e = 9{,}11 \times 10^{-31}$ kg, $m_p = 1{,}67 \times 10^{-27}$ kg.

Un faisceau d’électrons de vitesse $v = 4{,}0 \times 10^{6}$ m·s$^{-1}$ s’engage dans un champ magnétique uniforme $B = 1{,}0 \times 10^{-2}$ T avec un angle $\theta = 60°$ entre $\vec{v}$ et $\vec{B}$.

**Partie A — Décomposition du mouvement (5 points)**

1. Calculer les composantes $v_{\parallel}$ et $v_{\perp}$ de la vitesse. **(1,5 pt)**
2. Décrire la forme de la trajectoire et justifier. **(1 pt)**
3. Calculer le rayon du cercle décrit dans le plan perpendiculaire à $\vec{B}$. **(1,5 pt)**
4. Calculer le pas de l’hélice. **(1 pt)**

**Partie B — Période et comparaison des charges (4 points)**

5. Calculer la période de révolution des électrons. **(1,5 pt)**
6. Un proton de même vitesse que l’électron (même valeur et même direction) entre dans le même champ : comparer les rayons et les sens de rotation. **(1,5 pt)**
7. Un faisceau de protons est lancé strictement parallèlement au champ : que subit-il ? **(1 pt)**

## Solution

**Partie A**

**1.** On décompose la vitesse le long de $\vec{B}$ :
$$
v_{\parallel} = v\cos\theta = 4{,}0 \times 10^{6} \times \cos 60° = 4{,}0 \times 10^{6} \times 0{,}50 = 2{,}0 \times 10^{6} \ \text{m·s}^{-1}
$$
$$
v_{\perp} = v\sin\theta = 4{,}0 \times 10^{6} \times \sin 60° = 4{,}0 \times 10^{6} \times 0{,}866 = 3{,}5 \times 10^{6} \ \text{m·s}^{-1}
$$

**2.** La trajectoire est une **hélice**. En effet, la force magnétique ne concerne que la composante perpendiculaire : elle impose un mouvement circulaire dans le plan perpendiculaire à $\vec{B}$, tandis que la composante parallèle, non soumise à aucune force, progresse en MRU le long du champ. La superposition de ces deux mouvements donne une spirale (hélice) autour des lignes de champ.

**3.** Rayon du cercle :
$$
r = \frac{m_e v_{\perp}}{eB} = \frac{9{,}11 \times 10^{-31} \times 3{,}5 \times 10^{6}}{1{,}60 \times 10^{-19} \times 1{,}0 \times 10^{-2}}
$$
$$
r = \frac{3{,}19 \times 10^{-24}}{1{,}60 \times 10^{-21}} = 2{,}0 \times 10^{-3} \ \text{m} = 2{,}0 \ \text{mm}.
$$

**4.** Pas de l’hélice : distance parcourue le long de $\vec{B}$ pendant un tour.
$$
p = v_{\parallel} \times T
$$
On calcule d’abord $T$ (partie B) : $T = 3{,}6 \times 10^{-9}$ s, donc
$$
p = 2{,}0 \times 10^{6} \times 3{,}6 \times 10^{-9} = 7{,}2 \times 10^{-3} \ \text{m} = 7{,}2 \ \text{mm}.
$$

**Partie B**

**5.** Période de révolution :
$$
T = \frac{2\pi m_e}{eB} = \frac{2\pi \times 9{,}11 \times 10^{-31}}{1{,}60 \times 10^{-19} \times 1{,}0 \times 10^{-2}}
= \frac{5{,}72 \times 10^{-30}}{1{,}60 \times 10^{-21}} = 3{,}6 \times 10^{-9} \ \text{s}.
$$

La période vaut **3,6 ns** : elle est indépendante de la vitesse et de l’angle d’entrée.

**6.** À vitesse égale, $r = mv/(|q|B)$ : le rayon est proportionnel à la masse. Le proton est 1 836 fois plus massif que l’électron et porte une charge de même valeur absolue $e$ (mais de signe opposé) :
$$
\frac{r_p}{r_e} = \frac{m_p}{m_e} = 1\,836.
$$
Le proton décrit donc un cercle de rayon **1 836 fois plus grand** : $r_p = 1\,836 \times 2{,}0 \ \text{mm} \approx 3{,}7$ m, et il tourne en sens inverse, sa charge étant opposée. Sur quelques centimètres de champ, sa trajectoire est à peine courbée, là où l’électron décrit un cercle de 2 mm : c’est cette dépendance du rayon avec la masse qu’utilise le spectrographe de masse.

**7.** Pour $\vec{v} \parallel \vec{B}$, $\sin\theta = 0$ donc $F = qvB\sin\theta = 0$ : le faisceau de protons **n’est pas dévié**, il poursuit une trajectoire rectiligne en ligne droite le long des lignes de champ.

:::methode Points clés
- La décomposition $v\cos\theta$ / $v\sin\theta$ justifiée par l’absence de force le long de $\vec{B}$.
- Le mot **hélice** avec l’explication des deux mouvements superposés.
- Les calculs de $r$ et $T$ avec les unités, puis $p = v_{\parallel}T$.
- La comparaison des rayons justifiée par $r \propto m$.
:::
