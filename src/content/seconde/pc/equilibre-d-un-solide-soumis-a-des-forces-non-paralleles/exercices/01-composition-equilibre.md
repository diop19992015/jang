---
titre: Composition de forces et conditions d’équilibre
difficulte: 1
type: entrainement
indices:
  - Isole le solide et liste toutes les forces qui s’y appliquent.
  - Forces perpendiculaires : Pythagore ; alignées : addition ou soustraction.
  - Écris Σ Fx = 0 et Σ Fy = 0 avant de calculer.
---

## Énoncé

**Partie A. Composition de forces**

1. Définir la composition de forces et la résultante.
2. Calculer la résultante de deux forces alignées de même sens : $F_1 = 25\ \mathrm{N}$, $F_2 = 15\ \mathrm{N}$.
3. Calculer la résultante de ces deux forces si elles sont de sens opposés.
4. Calculer la résultante de $F_1 = 60\ \mathrm{N}$ et $F_2 = 80\ \mathrm{N}$ perpendiculaires.

**Partie B. Conditions d’équilibre**

5. Citer les deux conditions d’équilibre d’un solide.
6. Une caisse de $P = 200\ \mathrm{N}$ est posée sur le sol. Quelle est la réaction du sol ? Justifier.
7. Un bateau tire un canot avec $F = 300\ \mathrm{N}$ ; le canot avance à vitesse constante. Quelle est la résistance de l’eau ? Justifier.

**Partie C. Forces inclinées**

8. Écrire les composantes horizontale et verticale d’une force $F$ faisant un angle $\theta$ avec l’horizontale.
9. Une tension $T = 50\ \mathrm{N}$ fait un angle $\theta = 30°$ avec la verticale. Calculer sa composante verticale $T_y$ et sa composante horizontale $T_x$.
10. Un objet est suspendu à deux cordes identiques à $\theta = 45°$ de la verticale, avec $P = 30\ \mathrm{N}$. Calculer la tension $T$ de chaque corde ($\cos 45° \approx 0{,}707$).

## Solution

**1. Définitions.**

La **composition de forces** est l’opération qui remplace plusieurs forces appliquées à un solide par une seule force équivalente appelée **résultante** : elle produit exactement le même effet mécanique que l’ensemble des forces.

**2. Forces alignées de même sens.**

$$
R = F_1 + F_2 = 25 + 15 = 40\ \mathrm{N}
$$

La résultante vaut $40\ \mathrm{N}$, dans le sens des deux forces.

**3. Sens opposés.**

$$
R = |F_1 - F_2| = |25 - 15| = 10\ \mathrm{N}
$$

La résultante vaut $10\ \mathrm{N}$, dans le sens de la plus grande force ($25\ \mathrm{N}$).

**4. Forces perpendiculaires.**

$$
R = \sqrt{F_1^2 + F_2^2} = \sqrt{60^2 + 80^2} = \sqrt{3600 + 6400} = \sqrt{10\ 000} = 100\ \mathrm{N}
$$

La résultante vaut $100\ \mathrm{N}$. (Ici $60$, $80$, $100$ : triplet 3-4-5 multiplié par 20.)

**5. Conditions d’équilibre.**

1. Équilibre de translation : $\sum \vec{F} = \vec{0}$ (résultante nulle).
2. Équilibre de rotation : $\sum M = 0$ (somme des moments nulle).

**6. Caisse sur le sol.**

La caisse est au repos : $\sum F_y = 0$. Elle subit le poids $P = 200\ \mathrm{N}$ vers le bas et la réaction $R$ du sol vers le haut :

$$
R - P = 0 \Rightarrow R = P = 200\ \mathrm{N}
$$

La réaction vaut $200\ \mathrm{N}$, vers le haut.

**7. Canot à vitesse constante.**

« Vitesse constante » signifie équilibre : $\sum F_x = 0$. La traction $F = 300\ \mathrm{N}$ en avant est compensée par la résistance de l’eau $f$ en arrière :

$$
f = F = 300\ \mathrm{N}
$$

La résistance de l’eau vaut $300\ \mathrm{N}$, en sens opposé à la traction.

**8. Décomposition.**

$$
F_x = F\cos\theta \qquad F_y = F\sin\theta
$$

($\theta$ étant l’angle entre la force et l’horizontale ; si l’angle est donné par rapport à la verticale, les rôles de cosinus et sinus s’inversent.)

**9. Composantes d’une tension.**

$\theta = 30°$ avec la **verticale** :

$$
T_y = T\cos 30° = 50 \times 0{,}866 \approx 43{,}3\ \mathrm{N}
$$

$$
T_x = T\sin 30° = 50 \times 0{,}5 = 25\ \mathrm{N}
$$

**10. Deux cordes à 45°.**

Équilibre vertical : chaque corde contribue par $T\cos\theta$ :

$$
2T\cos 45° = P \Rightarrow T = \frac{30}{2 \times 0{,}707} \approx \frac{30}{1{,}414} \approx 21{,}2\ \mathrm{N}
$$

La tension de chaque corde est $T \approx 21{,}2\ \mathrm{N}$. (Vérification : $2 \times 21{,}2 \times 0{,}707 \approx 30\ \mathrm{N}$ ✓.)

:::remarque Contrôle des résultats
Les résultantes ($40$, $10$, $100\ \mathrm{N}$) sont cohérentes. La tension des cordes ($21{,}2\ \mathrm{N}$) est supérieure à la moitié du poids ($15\ \mathrm{N}$) : normal, les cordes sont inclinées et doivent compenser aussi les composantes horizontales. Si $T < P/2$ avec des cordes inclinées, la formule est fausse.
:::
