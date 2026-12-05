---
titre: Sujet type BAC — Ondes mécaniques : célérité, écho et superposition
difficulte: 3
type: bac
annee: 2023
indices:
  - Choisis la bonne célérité selon le milieu de propagation.
  - Pour l’écho, rappelle l’aller-retour : $d = v\Delta t/2$.
  - Explique la superposition avec les notions de phase et de nœuds/ventres.
---

## Énoncé

On donne : $v_{\text{air}} = 340$ m·s$^{-1}$, $v_{\text{eau}} = 1\,500$ m·s$^{-1}$.

**Partie A — Propagation (5 points)**

Un bateau de pêche sénégalais utilise un sonar pour mesurer la profondeur de la mer. Le son émis dans l’eau revient après $\Delta t = 0{,}26$ s.

1. Calculer la profondeur de la mer à cet endroit. **(2 pts)**
2. Le sonar utilise des ultrasons de fréquence $f = 50$ kHz. Calculer leur longueur d’onde dans l’eau. **(1,5 pt)**
3. Pourquoi utilise-t-on des ultrasons plutôt que des sons audibles ? **(1,5 pt)**

**Partie B — Onde sonore dans l’air (4 points)**

Un haut-parleur émet une onde sonore dont l’équation est $y(x,t) = 0{,}4\sin(2\pi(200\,t - x/1{,}7))$ (avec $y$ et $x$ en mètres, $t$ en secondes).

4. Déterminer la fréquence, la période et la longueur d’onde de cette onde. **(2 pts)**
5. Calculer la célérité de l’onde et vérifier la cohérence avec l’air. **(1 pt)**
6. Décrire le sens de propagation et le mouvement des molécules d’air. **(1 pt)**

**Partie C — Superposition (3 points)**

7. Expliquer le principe de superposition de deux ondes. **(1 pt)**
8. Décrire les caractéristiques d’une onde stationnaire et donner l’écart entre deux nœuds consécutifs. **(1 pt)**
9. Une corde de longueur $L = 0{,}80$ m, fixée aux deux extrémités, vibre à sa fréquence fondamentale avec $v = 320$ m·s$^{-1}$. Calculer cette fréquence. **(1 pt)**

## Solution

**Partie A**

**1.** Le son parcourt l’aller-retour :
$$
d = \frac{v_{\text{eau}}\,\Delta t}{2} = \frac{1\,500 \times 0{,}26}{2} = 195\ \text{m}
$$

La mer a **195 m** de profondeur en ce point.

**2.** $f = 50\ \text{kHz} = 5{,}0 \times 10^{4}$ Hz :
$$
\lambda = \frac{v_{\text{eau}}}{f} = \frac{1\,500}{5{,}0 \times 10^{4}} = 0{,}030\ \text{m} = 3{,}0\ \text{cm}
$$

**3.** Les ultrasons ont une **longueur d’onde très courte** (3 cm ici) : les ondes sont mieux focalisées et moins diffusées, ce qui donne une meilleure **résolution** (distinction des obstacles proches, précision de la mesure). Les sons audibles, à longue longueur d’onde, se disperseraient et ne permettraient pas une mesure précise.

**Partie B**

**4.** L’équation s’écrit au format $y = A\sin(2\pi(ft - x/\lambda))$ : on lit directement
$$
f = 200\ \text{Hz}, \qquad \lambda = 1{,}7\ \text{m}
$$
$$
T = \frac{1}{f} = \frac{1}{200} = 5{,}0 \times 10^{-3}\ \text{s} = 5{,}0\ \text{ms}
$$

**5.**
$$
v = \lambda\,f = 1{,}7 \times 200 = 340\ \text{m·s}^{-1}
$$

La célérité obtenue est **exactement** celle du son dans l’air : l’onde est bien une onde sonore se propageant dans l’air.

**6.** Le terme $(200\,t - x/1{,}7)$ montre un déplacement de l’onde **dans le sens de $x$ croissant** (signes opposés entre $t$ et $x$). Il s’agit d’une onde **longitudinale** : les molécules d’air oscillent **parallèlement** à la direction de propagation, par compression (zones denses) et raréfaction (zones peu denses), sans quitter leur voisinage.

**Partie C**

**7.** Le principe de superposition : quand deux ondes se superposent dans un même milieu, le déplacement total en chaque point est la **somme** des déplacements individuels. Aucune onde n’est modifiée par l’autre ; elles traversent en se superposant.

**8.** L’onde stationnaire résulte de deux ondes identiques se propageant en sens opposés. Son profil (enveloppe) est **fixe** : on observe des **nœuds**, points d’amplitude nulle, et des **ventres**, points d’amplitude maximale. L’écart entre deux nœuds consécutifs vaut
$$
d_{\text{nœuds}} = \frac{\lambda}{2}
$$

Aucune énergie n’est transportée en moyenne : c’est la différence avec l’onde progressive.

**9.** Pour une corde fixée aux deux extrémités, le mode fondamental correspond à $\lambda = 2L$ :
$$
\lambda = 2 \times 0{,}80 = 1{,}6\ \text{m}
$$
$$
f_{1} = \frac{v}{\lambda} = \frac{320}{1{,}6} = 200\ \text{Hz}
$$

La fréquence fondamentale vaut **200 Hz** (toute la corde forme un seul ventre, avec un nœud à chaque extrémité).

:::methode Ce que le correcteur attend
- La formule $d = v\Delta t/2$ avec la bonne célérité et l’unité.
- $\lambda = v/f$ avec la conversion kHz → Hz.
- La justification « courte $\lambda$ → meilleure résolution ».
- La lecture de $f$, $\lambda$ dans l’équation d’onde et la cohérence $v = 340$ m·s$^{-1}$.
- Superposition, nœuds/ventres, $\lambda/2$, et $\lambda = 2L$ pour la corde.
:::
