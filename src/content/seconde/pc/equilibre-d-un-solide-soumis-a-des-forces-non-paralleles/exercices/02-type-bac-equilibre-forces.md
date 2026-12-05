---
titre: Sujet type BAC — Équilibre d’un solide sous forces non parallèles
difficulte: 3
type: bac
annee: 2023
indices:
  - Isole le solide, trace toutes les forces (poids, tensions, réactions), puis décompose sur x et y.
  - Applique ΣFx = 0 et ΣFy = 0 (et ΣM = 0 si nécessaire).
  - Poids : P = m·g avec g = 9,8 N/kg, et convertis si besoin les longueurs en mètres.
---

## Énoncé

**Contexte.** Un panneau solaire de masse $m = 40\ \mathrm{kg}$ est maintenu par un vérin et par deux pivots $A$ et $B$. Le centre de gravité $G$ se trouve à $d_1 = 0{,}8\ \mathrm{m}$ de $A$. Le vérin s’applique en $C$, à $d_2 = 1{,}6\ \mathrm{m}$ de $A$, et exerce une force verticale $F$ vers le haut. On prend $g = 9{,}8\ \mathrm{N/kg}$. (Le poids s’applique en $G$ ; les pivots laissent libre la rotation autour d’un axe horizontal.)

**Partie A — Poids et moment du poids** (2,5 points)

1. Calculer le poids $P$ du panneau. (1 pt)
2. Calculer le moment du poids par rapport à $A$ (préciser le sens). (1,5 pt)

**Partie B — Équilibre du panneau** (4 points)

3. Donner le moment de la force $F$ par rapport à $A$ en fonction de $d_2$. (1 pt)
4. Écrire la condition d’équilibre ($\sum M_A = 0$) puis calculer $F$. (2 pt)
5. Le panneau est-il aussi en équilibre de translation ? Expliquer brièvement le rôle des pivots dans cette condition. (1 pt)

**Partie C — Forces non parallèles et résultante** (3,5 points)

6. Le vérin exerce en réalité une force de $F' = 350\ \mathrm{N}$ faisant un angle $\theta = 30°$ avec la verticale. Calculer sa composante verticale $F'_y$. (1,5 pt)
7. Une force $F_1 = 120\ \mathrm{N}$ et une force $F_2 = 90\ \mathrm{N}$ perpendiculaires s’appliquent en un point. Calculer l’intensité de la résultante. (1 pt)
8. Deux forces de $50\ \mathrm{N}$, de sens opposés, alignées et appliquées au même solide : quelle est leur résultante ? Justifier. (1 pt)

**Barème total : 10 points**

## Solution

**1. Poids du panneau.**

$$
P = m \cdot g = 40 \times 9{,}8 = 392\ \mathrm{N}
$$

Le poids du panneau est $P = 392\ \mathrm{N}$, vertical vers le bas, appliqué en $G$.

**2. Moment du poids par rapport à $A$.**

Le bras de levier du poids est $d_1 = 0{,}8\ \mathrm{m}$ :

$$
M_P = P \cdot d_1 = 392 \times 0{,}8 = 313{,}6\ \mathrm{N \cdot m}
$$

Le poids fait tourner le panneau vers le bas : moment **horaire** (noté négatif dans la convention antihoraire positive) : $M_P = -313{,}6\ \mathrm{N \cdot m}$.

**3. Moment de $F$.**

$F$ est verticale (vers le haut) en $C$, à $d_2 = 1{,}6\ \mathrm{m}$ de $A$ :

$$
M_F = F \cdot d_2 = 1{,}6\,F \quad (\text{sens antihoraire})
$$

**4. Équilibre et valeur de $F$.**

$$
\sum M_A = 0 \Rightarrow M_F + M_P = 0 \Rightarrow F \cdot d_2 = P \cdot d_1
$$

$$
F = \frac{P \cdot d_1}{d_2} = \frac{392 \times 0{,}8}{1{,}6} = \frac{313{,}6}{1{,}6} = 196\ \mathrm{N}
$$

Le vérin doit fournir $F = 196\ \mathrm{N}$ (exactement la moitié du poids, car $d_2 = 2 d_1$).

**5. Équilibre de translation.**

Oui, l’équilibre de translation est assuré : $\sum F_y = 0$ ($F = 196\ \mathrm{N}$ vers le haut) et $\sum F_x = 0$. Les pivots $A$ et $B$ exercent des **réactions** verticales vers le haut qui complètent $F$ pour compenser exactement le poids : $F + R_A + R_B = P$, soit $R_A + R_B = 392 - 196 = 196\ \mathrm{N}$. La rotation est bloquée par l’équilibre des moments, la translation par les réactions des pivots.

**6. Composante verticale de $F'$.**

$\theta = 30°$ avec la verticale :

$$
F'_y = F'\cos 30° = 350 \times 0{,}866 \approx 303\ \mathrm{N}
$$

La composante verticale est $F'_y \approx 303\ \mathrm{N}$ (vers le haut). La composante horizontale $F'_x = F'\sin 30° = 175\ \mathrm{N}$ est compensée par la réaction horizontale du pivot.

**7. Résultante perpendiculaire.**

$$
R = \sqrt{F_1^2 + F_2^2} = \sqrt{120^2 + 90^2} = \sqrt{14\ 400 + 8100} = \sqrt{22\ 500} = 150\ \mathrm{N}
$$

La résultante vaut $R = 150\ \mathrm{N}$.

**8. Forces alignées et opposées.**

$$
R = |F_1 - F_2| = |50 - 50| = 0\ \mathrm{N}
$$

La résultante est **nulle** : les deux forces se compensent exactement. C’est l’équilibre d’un solide soumis à deux forces égales, opposées et alignées (cas de la pince).

:::methode Ce que le correcteur attend
- $P = m \cdot g$ **écrit et remplacé** avec l’unité $\mathrm{N}$.
- Les bras de levier cités ($d_1$, $d_2$) et le **sens** des moments.
- L’équation $\sum M_A = 0$ posée avant le calcul de $F$.
- Les composantes avec le bon rapport trigonométrique (cosinus par rapport à la verticale).
:::

:::erreur Pièges classiques
1. Calculer $P = 40 \times 9{,}8 = 39{,}2\ \mathrm{N}$ : erreur de puissance de 10 (c’est $392\ \mathrm{N}$).
2. Inverser le rapport : $F = P \cdot d_2/d_1$ donnerait $784\ \mathrm{N}$, faux.
3. Écrire un moment en $\mathrm{N}$.
4. Utiliser $\sin 30°$ pour la composante verticale quand l’angle est donné **par rapport à la verticale**.
:::
