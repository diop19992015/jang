---
titre: Sujet type BAC — Équilibre autour d’un axe : moment, levier et treuil
difficulte: 3
type: bac
annee: 2023
indices:
  - Repère l’axe de rotation et mesure les bras **perpendiculaires** (convertis en mètres).
  - Écris Σ M antihoraire = Σ M horaire avant tout calcul.
  - Vérifie les unités : moment en N·m, force en N.
---

## Énoncé

**Contexte.** Une barre horizontale $AB$ de longueur $L = 1{,}2\ \mathrm{m}$, de masse négligeable, peut tourner autour d’un axe fixe $O$ situé à $0{,}3\ \mathrm{m}$ de l’extrémité $A$. Une charge $P = 90\ \mathrm{N}$ est suspendue en $B$ ; une force verticale $F$ est exercée en $A$ (voir énoncé : $OA = 0{,}3\ \mathrm{m}$, $OB = 0{,}9\ \mathrm{m}$).

**Partie A — Moment et équilibre** (4 points)

1. Calculer le moment du poids $P$ par rapport à $O$ (préciser le sens). (1,5 pt)
2. Écrire la condition d’équilibre de la barre autour de $O$, puis calculer l’intensité minimale de $F$ (perpendiculaire à la barre) pour maintenir la barre horizontale. (2,5 pt)

**Partie B — Couple** (2,5 points)

3. Un ouvrier serre un boulon avec une clé dynamométrique : il applique deux forces de $F_c = 40\ \mathrm{N}$, de sens opposés, dont les droites d’action sont distantes de $e = 0{,}25\ \mathrm{m}$. Calculer le moment du couple $M_c$. (1,5 pt)
4. Préciser ce que deviendrait ce moment si les deux forces étaient alignées. (1 pt)

**Partie C — Treuil** (3,5 points)

5. Le même boulon est soulevé par un treuil de bras $R = 60\ \mathrm{cm}$, la corde s’enroulant au rayon $r = 6\ \mathrm{cm}$. Calculer l’effort $F_t$ nécessaire pour soulever $P_t = 450\ \mathrm{N}$. (2 pt)
6. Calculer le nombre de tours de manivelle pour remonter la charge de $h = 1{,}8\ \mathrm{m}$ de corde. (1,5 pt)

**Barème total : 10 points**

## Solution

**1. Moment du poids.**

Le bras de levier de $P$ (force verticale) par rapport à $O$ est la distance horizontale $OB$ :

$$
M_P = P \cdot OB = 90 \times 0{,}9 = 81\ \mathrm{N \cdot m}
$$

Le poids, tirant vers le bas du côté de $B$, fait tourner la barre dans le sens **horaire** : $M_P = -81\ \mathrm{N \cdot m}$ (ou « $81\ \mathrm{N \cdot m}$ horaire »).

**2. Équilibre et effort minimal.**

La force $F$ en $A$ (perpendiculaire, vers le haut ou le bas selon le côté) crée un moment **antihoraire** de bras $OA$ :

$$
\sum M = 0 \Rightarrow F \cdot OA = P \cdot OB
$$

$$
F = \frac{P \cdot OB}{OA} = \frac{90 \times 0{,}9}{0{,}3} = \frac{81}{0{,}3} = 270\ \mathrm{N}
$$

L’effort minimal est $F = 270\ \mathrm{N}$. (Le bras d’effort est trois fois plus court : l’effort doit être trois fois plus grand que la charge — un cas de levier « défavorable » mais rapide.)

**3. Moment du couple.**

$$
M_c = F_c \cdot e = 40 \times 0{,}25 = 10\ \mathrm{N \cdot m}
$$

Le couple de serrage vaut $M_c = 10\ \mathrm{N \cdot m}$.

**4. Forces alignées.**

Si les deux forces sont **alignées** (même droite d’action), $e = 0$ donc $M_c = 0$ : le couple disparaît, les deux forces se compensent exactement et le boulon ne se serre plus (le solide est en équilibre sans rotation).

**5. Effort au treuil.**

Données : $R = 60\ \mathrm{cm} = 0{,}6\ \mathrm{m}$, $r = 6\ \mathrm{cm} = 0{,}06\ \mathrm{m}$, $P_t = 450\ \mathrm{N}$.

$$
F_t = P_t \cdot \frac{r}{R} = 450 \times \frac{0{,}06}{0{,}6} = 450 \times 0{,}1 = 45\ \mathrm{N}
$$

L’effort est $F_t = 45\ \mathrm{N}$ : dix fois moins que la charge (rapport $R/r = 10$).

**6. Nombre de tours.**

La corde s’enroule sur le tambour de rayon $r$ : un tour de manivelle remonte une longueur de corde égale à la circonférence du tambour :

$$
\text{corde remontée par tour} = 2\pi r = 2\pi \times 0{,}06 \approx 0{,}377\ \mathrm{m/tour}
$$

Pour remonter $h = 1{,}8\ \mathrm{m}$ :

$$
n = \frac{h}{2\pi r} = \frac{1{,}8}{0{,}377} \approx 4{,}8\ \text{tours}
$$

Il faut environ $4{,}8$ tours de manivelle (un peu moins de 5 tours). C’est le prix du gain en force : dix fois moins d’effort, mais dix fois plus de manœuvres — le principe des machines simples.

:::methode Ce que le correcteur attend
- Les bras de levier **perpendiculaires** explicités ($OB = 0{,}9\ \mathrm{m}$, $OA = 0{,}3\ \mathrm{m}$).
- L’équation d’équilibre $\sum M = 0$ **écrite avant** le calcul.
- Les conversions $\mathrm{cm} \to \mathrm{m}$ visibles et les unités $\mathrm{N \cdot m}$, $\mathrm{N}$.
- Pour le couple : $M_c = F \cdot e$ avec la distance **perpendiculaire** entre les droites.
:::

:::erreur Pièges classiques
1. Prendre $OA = 1{,}2\ \mathrm{m}$ (longueur totale) au lieu de $0{,}3\ \mathrm{m}$.
2. Écrire $F = P \cdot OA/OB$ (rapport inversé) : $F$ serait $30\ \mathrm{N}$ au lieu de $270\ \mathrm{N}$.
3. Donner le moment en $\mathrm{N}$ ou en $\mathrm{m}$.
4. Confondre $2\pi R$ et $2\pi r$ dans le calcul des tours de manivelle.
:::
