---
titre: Sujet type BAC — Loi de Coulomb et champ électrostatique
difficulte: 3
type: bac
annee: 2023
indices:
  - Convertis tout en unités SI avant de poser F = k|q1·q2|/d².
  - Le champ total en un point est la somme VECTORIELLE des champs individuels.
  - Pour un condensateur uniforme : E = U/d, puis F = q·E.
---

## Énoncé

**Contexte.** Deux particules ponctuelles fixes sont placées dans le vide : $q_A = +4{,}0 \\times 10^{-6}\\ \\mathrm{C}$ en A et $q_B = -1{,}0 \\times 10^{-6}\\ \\mathrm{C}$ en B, la distance $AB = 0{,}30\\ \\mathrm{m}$. On place une particule test $q_0 = +2{,}0 \\times 10^{-9}\\ \\mathrm{C}$ au point M, milieu de $[AB]$. On donne $k = 9 \\times 10^{9}\\ \\mathrm{N \\cdot m^{2} \\cdot C^{-2}}$.

**Partie A — Force entre les charges** (3 points)

1. Énoncer la loi de Coulomb et donner l’unité SI de $k$. (1 pt)
2. Calculer la valeur de la force exercée par A sur B, en précisant son sens. (1,5 pt)
3. Que devient cette force si la distance est doublée ? Justifier. (0,5 pt)

**Partie B — Champ en M** (4 points)

4. Calculer le champ $\\vec{E_A}$ créé par $q_A$ en M (valeur et sens). (1 pt)
5. Calculer le champ $\\vec{E_B}$ créé par $q_B$ en M (valeur et sens). (1 pt)
6. Déterminer le champ total $\\vec{E_M}$ en M (valeur et sens). (1,5 pt)
7. Quelle force subit $q_0$ placée en M ? (0,5 pt)

**Partie C — Condensateur plan** (3 points)

8. Entre les armatures d’un condensateur plan sous $U = 150\\ \\mathrm{V}$ séparées de $d = 5{,}0\\ \\mathrm{cm}$, calculer le champ. (1 pt)
9. Calculer la force subie par un électron ($e = 1{,}6 \\times 10^{-19}\\ \\mathrm{C}$) dans ce champ. (1 pt)
10. Préciser si ce champ est uniforme et justifier par les lignes de champ. (1 pt)

**Barème total : 10 points**

## Solution

**1. Loi de Coulomb.**

$$
F = k \frac{|q_A q_B|}{d^{2}}
$$

L’unité SI de $k$ est le **newton mètre carré par coulomb au carré** : $\\mathrm{N \\cdot m^{2} \\cdot C^{-2}}$ (valeur $9 \\times 10^{9}$).

**2. Force A sur B.**

$$
F = 9 \times 10^{9} \times \frac{4{,}0 \times 10^{-6} \times 1{,}0 \times 10^{-6}}{(0{,}30)^{2}} = 9 \times 10^{9} \times \frac{4{,}0 \times 10^{-12}}{0{,}09}
$$

$$
F = 9 \times 10^{9} \times 4{,}44 \times 10^{-11} = 0{,}40\ \mathrm{N}
$$

Les charges étant de signes **contraires**, la force est **attractive** : elle tire B vers A (et A vers B).

**3. Distance doublée.**

La loi est en $1/d^{2}$ : si $d$ est doublé, $F$ est divisé par $2^{2} = 4$ :

$$
F' = \frac{0{,}40}{4} = 0{,}10\ \mathrm{N}
$$

**4. Champ de $q_A$ en M.**

$AM = d/2 = 0{,}15\\ \\mathrm{m}$ :

$$
E_A = k\frac{|q_A|}{AM^{2}} = 9 \times 10^{9} \times \frac{4{,}0 \times 10^{-6}}{(0{,}15)^{2}} = \frac{36\,000}{0{,}0225} = 1{,}6 \times 10^{6}\ \mathrm{V \cdot m^{-1}}
$$

Sens : $q_A > 0$ → champ **radial sortant**, donc en M, $\\vec{E_A}$ est dirigé **de A vers B** (vers la droite).

**5. Champ de $q_B$ en M.**

$$
E_B = k\frac{|q_B|}{MB^{2}} = 9 \times 10^{9} \times \frac{1{,}0 \times 10^{-6}}{(0{,}15)^{2}} = \frac{9000}{0{,}0225} = 4{,}0 \times 10^{5}\ \mathrm{V \cdot m^{-1}}
$$

Sens : $q_B < 0$ → champ **radial entrant**, donc en M, $\\vec{E_B}$ est dirigé **de A vers B** aussi (vers B, attiré).

**6. Champ total en M.**

Les deux vecteurs ont le **même sens** (de A vers B) : leurs valeurs s’ajoutent :

$$
E_M = E_A + E_B = 1{,}6 \times 10^{6} + 0{,}4 \times 10^{6} = 2{,}0 \times 10^{6}\ \mathrm{V \cdot m^{-1}}
$$

Sens : **de A vers B**.

**7. Force sur $q_0$.**

$$
F = q_0 E_M = 2{,}0 \times 10^{-9} \times 2{,}0 \times 10^{6} = 4{,}0 \times 10^{-3}\ \mathrm{N}
$$

Sens : celui du champ (charge test positive), **de A vers B**.

**8. Champ du condensateur.**

$d = 5{,}0\\ \\mathrm{cm} = 0{,}05\\ \\mathrm{m}$ :

$$
E = \frac{U}{d} = \frac{150}{0{,}05} = 3000\ \mathrm{V \cdot m^{-1}}
$$

**9. Force sur l’électron.**

$$
F = qE = 1{,}6 \times 10^{-19} \times 3000 = 4{,}8 \times 10^{-16}\ \mathrm{N}
$$

(Force dirigée vers l’armature positive, l’électron étant négatif.)

**10. Champ uniforme.**

**Oui**, le champ est uniforme : entre deux armatures planes parallèles, les lignes de champ sont **droites, parallèles et régulièrement espacées** : même densité en tout point → même valeur et même direction pour $\\vec{E}$. C’est le seul cas de champ uniforme du programme.

:::methode Ce que le correcteur attend
- Loi de Coulomb énoncée avec les unités de $k$.
- Conversion SI systématique ($\\mathrm{\\mu C}$, cm).
- Sens des vecteurs justifié par le **signe** de chaque charge.
- Somme **vectorielle** des champs (même sens ici → addition).
- $E = U/d$ et $F = qE$ avec $d$ en mètres.
:::
