---
titre: Sujet type BAC — Travail de la force électrostatique et énergie potentielle
difficulte: 3
type: bac
annee: 2023
indices:
  - En champ uniforme : W = q·E·x·cosθ, puis U = W/q.
  - Pour un électron, la charge est négative : mets le signe dans W = q·U_AB.
  - Conservation : q·V_A + ½m·v_A² = q·V_B + ½m·v_B².
---

## Énoncé

**Contexte.** Entre les deux armatures planes d’un condensateur sous tension $U = 120\\ \\mathrm{V}$, séparées de $d = 6{,}0\\ \\mathrm{cm}$, règne un champ **uniforme** dirigé de l’armature positive vers l’armature négative. Une particule chargée $q = +3{,}2 \\times 10^{-19}\\ \\mathrm{C}$ de masse $m = 6{,}4 \\times 10^{-27}\\ \\mathrm{kg}$ part du repos sur l’armature positive ($V_+ = 120\\ \\mathrm{V}$, $V_- = 0$). On donne $e = 1{,}6 \\times 10^{-19}\\ \\mathrm{C}$.

**Partie A — Champ et travail** (3 points)

1. Calculer le champ électrostatique entre les armatures (valeur et sens). (1 pt)
2. Calculer le travail de la force électrostatique quand la particule atteint l’armature positive. (1 pt)
3. Déduire la différence de potentiel traversée et vérifier la cohérence avec $U = 120\\ \\mathrm{V}$. (1 pt)

**Partie B — Énergie et vitesse** (4 points)

4. Donner l’énergie potentielle initiale et finale de la particule ($V_- = 0$). (1 pt)
5. Écrire le principe de conservation de l’énergie appliqué au déplacement. (1 pt)
6. Calculer la vitesse finale de la particule. (2 pt)

**Partie C — Électronvolt** (3 points)

7. Calculer l’énergie gagnée par un électron traversant $U = 120\\ \\mathrm{V}$, en joules puis en eV. (1,5 pt)
8. Convertir $4{,}8 \\times 10^{-17}\\ \\mathrm{J}$ en eV. (0,5 pt)
9. Expliquer pourquoi l’eV est pratique en physique des particules. (1 pt)

**Barème total : 10 points**

## Solution

**1. Champ entre les armatures.**

Le champ est **uniforme** (armatures planes) :

$$
E = \frac{U}{d} = \frac{120}{6{,}0 \times 10^{-2}} = 2000\ \mathrm{V \cdot m^{-1}}
$$

Sens : de l’armature **positive** vers l’armature **négative** (direction des forces sur les charges positives).

**2. Travail de la force.**

Le champ est dirigé du $+$ vers le $-$ : sur la particule **positive**, la force est donc dirigée de l’armature positive vers l’armature négative, c’est-à-dire **dans le sens du déplacement** ($x = d = 0{,}06\\ \\mathrm{m}$, $\\theta = 0$) :

$$
W = qEd = 3{,}2 \times 10^{-19} \times 2000 \times 0{,}06 = 3{,}84 \times 10^{-17}\ \mathrm{J}
$$

$W > 0$ : la force est motrice, elle accélère la particule jusqu’à l’armature négative.

**3. Différence de potentiel.**

$$
U_{AB} = \frac{W}{q} = \frac{3{,}84 \times 10^{-17}}{3{,}2 \times 10^{-19}} = 120\ \mathrm{V}
$$

Cohérent : le travail de la force électrique vaut bien $qU$ avec $U = 120\\ \\mathrm{V}$ imposé par le générateur ✓.

**4. Énergies potentielles.**

Avec $V_+ = 120\\ \\mathrm{V}$ et $V_- = 0$ :

- Initial (armature positive) : $E_{p,i} = qV_+ = 3{,}2 \\times 10^{-19} \\times 120 = 3{,}84 \\times 10^{-17}\\ \\mathrm{J}$.
- Final (armature négative) : $E_{p,f} = qV_- = 0\\ \\mathrm{J}$.

L’énergie potentielle électrostatique **diminue** : c’est elle qui est convertie en énergie cinétique.

**5. Conservation de l’énergie.**

$$
qV_+ + \frac{1}{2}mv_i^{2} = qV_- + \frac{1}{2}mv_f^{2}
$$

Avec $v_i = 0$ et $V_- = 0$ :

$$
q(V_+ - V_-) = qU = \frac{1}{2}mv_f^{2}
$$

**6. Vitesse finale.**

$$
v_f = \sqrt{\frac{2qU}{m}} = \sqrt{\frac{2 \times 3{,}2 \times 10^{-19} \times 120}{6{,}4 \times 10^{-27}}} = \sqrt{\frac{7{,}68 \times 10^{-17}}{6{,}4 \times 10^{-27}}}
$$

$$
v_f = \sqrt{1{,}2 \times 10^{10}} \approx 1{,}1 \times 10^{5}\ \mathrm{m \cdot s^{-1}}
$$

**7. Électron sous $120\\ \\mathrm{V}$.**

$$
E = eU = 1{,}6 \times 10^{-19} \times 120 = 1{,}92 \times 10^{-17}\ \mathrm{J}
$$

$$
E = \frac{1{,}92 \times 10^{-17}}{1{,}6 \times 10^{-19}} = 120\ \mathrm{eV}
$$

(Règle directe : charge $e$ sous $U$ volts → $U$ eV.)

**8. Conversion.**

$$
E = \frac{4{,}8 \times 10^{-17}}{1{,}6 \times 10^{-19}} = 300\ \mathrm{eV}
$$

**9. Intérêt de l’eV.**

Les énergies des particules (physique nucléaire, rayons cosmiques) sont de l’ordre de $10^{-13}$ à $10^{-10}\\ \\mathrm{J}$ : écrire $3{,}2 \\times 10^{-19}\\ \\mathrm{J}$ au lieu de $2\\ \\mathrm{eV}$ est peu lisible. L’eV donne des **nombres commodes** et se convertit directement avec la tension : $E(\\mathrm{eV}) = n \\times U(\\mathrm{V})$.

:::methode Ce que le correcteur attend
- $E = U/d$ avec $d$ en mètres, sens du champ donné.
- $W = qEd$ ou $W = qU$ avec vérification $W/q = U$.
- Bilan d’énergie complet (potentielle + cinétique) avec $v_i = 0$.
- Racine carrée calculée proprement avec puissance de 10.
- Conversions $\\mathrm{J \\leftrightarrow eV}$ par $1{,}6 \\times 10^{-19}$.
:::
