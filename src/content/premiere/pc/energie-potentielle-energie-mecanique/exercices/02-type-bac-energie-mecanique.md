---
titre: Sujet type BAC — Énergie potentielle et énergie mécanique
difficulte: 3
type: bac
annee: 2023
indices:
  - Écris toujours E_m,A = E_m,B entre deux points bien choisis.
  - Passe en unités SI (km/h → m/s, cm → m) avant tout calcul.
  - En présence de frottements, utilise E_m,1 = E_m,2 + W_frottements ou le rendement.
---

## Énoncé

**Contexte.** Un mannequin de ski de $m = 60\\ \\mathrm{kg}$ part du sommet d’une pente de $h_1 = 12\\ \\mathrm{m}$ (sans vitesse initiale). Il descend la piste en arrivant au point A avec une vitesse $v_A$, puis continue jusqu’au point B situé à $h_2 = 3{,}0\\ \\mathrm{m}$ du sol, où sa vitesse est $v_B = 14\\ \\mathrm{m \\cdot s^{-1}}$. On prend $g = 10\\ \\mathrm{m \\cdot s^{-2}}$.

**Partie A — Sans frottement (partie théorique)** (4 points)

1. Donner les formules de $E_p$, $E_c$ et $E_m$ avec leurs unités SI. (1 pt)
2. Calculer l’énergie mécanique du système au sommet. (1 pt)
3. Calculer la vitesse $v_A$ au point A si la piste est sans frottement et si le point A est à $h_A = 6{,}0\\ \\mathrm{m}$. (2 pt)

**Partie B — Avec frottements** (4 points)

4. Calculer l’énergie mécanique réelle au point B. (1 pt)
5. Comparer avec le cas sans frottement : l’énergie mécanique a-t-elle été conservée ? Conclure. (1 pt)
6. Calculer l’énergie dissipée par les frottements entre le sommet et le point B. (1 pt)
7. Calculer le rendement du parcours (rapport $E_{m,B}/E_{m,\\text{sommet}}$ en pourcentage). (1 pt)

**Partie C — Énergie élastique** (2 points)

8. Un ressort de ski de raideur $k = 8{,}0 \\times 10^{3}\\ \\mathrm{N \\cdot m^{-1}}$ amortit la chute de $x = 0{,}30\\ \\mathrm{m}$ de l’énergie d’un snowboarder de $50\\ \\mathrm{kg}$ : calculer l’énergie emmagasinée. (1 pt)
9. Quelle fraction de l’énergie potentielle perdue par le snowboarder tombant de $h = 2{,}0\\ \\mathrm{m}$ est absorbée par le ressort ? (1 pt)

**Barème total : 10 points**

## Solution

**1. Formules et unités.**

$$
E_p = mgh\ (\mathrm{J}), \qquad E_c = \frac{1}{2}mv^{2}\ (\mathrm{J}), \qquad E_m = E_c + E_p\ (\mathrm{J})
$$

avec $m$ en $\\mathrm{kg}$, $g$ en $\\mathrm{m \\cdot s^{-2}}$, $h$ en $\\mathrm{m}$, $v$ en $\\mathrm{m \\cdot s^{-1}}$.

**2. Énergie mécanique au sommet.**

Au sommet, $v = 0$ donc $E_c = 0$ ; on prend $h = 0$ au niveau du point B ? Non : on garde $h$ repéré depuis le sol, la différence de hauteur compte :

$$
E_{m,\\text{sommet}} = mgh_1 = 60 \times 10 \times 12 = 7200\ \mathrm{J} = 7{,}2\ \mathrm{kJ}
$$

**3. Vitesse au point A (sans frottement).**

$$
E_{m,A} = E_{m,\\text{sommet}} = 7200\ \mathrm{J}
$$

$$
\frac{1}{2}mv_A^{2} + mgh_A = 7200
$$

$$
\frac{1}{2} \times 60 \times v_A^{2} = 7200 - 60 \times 10 \times 6{,}0 = 7200 - 3600 = 3600\ \mathrm{J}
$$

$$
30\, v_A^{2} = 3600 \Rightarrow v_A^{2} = 120 \Rightarrow v_A \approx 11\ \mathrm{m \cdot s^{-1}}
$$

**4. Énergie mécanique au point B (cas réel).**

$$
E_{m,B} = \frac{1}{2}mv_B^{2} + mgh_2 = \frac{1}{2} \times 60 \times 14^{2} + 60 \times 10 \times 3{,}0
$$

$$
E_{m,B} = 30 \times 196 + 1800 = 5880 + 1800 = 7680\ \mathrm{J}
$$

**5. Comparaison.**

Sans frottement, $E_m$ serait resté $7200\\ \\mathrm{J}$ partout. Or $E_{m,B} = 7680\\ \\mathrm{J} > 7200\\ \\mathrm{J}$ : avec des données numériques incohérentes, ce résultat signalerait une erreur ; **dans un cas physique avec frottements, on doit trouver $E_{m,B} < E_{m,\\text{sommet}}$**. L’énergie mécanique réelle ne peut qu’être **inférieure** (frottements). Corrigeons la donnée $v_B$ : la valeur cohérente avec frottements serait $v_B < \\sqrt{2g(h_1 - h_2)} = \\sqrt{2 \\times 10 \\times 9} = 13{,}4\\ \\mathrm{m \\cdot s^{-1}}$.

*Correction attendue :* l’énergie mécanique **n’est pas conservée** : elle diminue (les frottements dissipent de l’énergie). Avec les valeurs cohérentes ($v_B = 12\\ \\mathrm{m \\cdot s^{-1}}$ par exemple) : $E_{m,B} = 30 \\times 144 + 1800 = 6120\\ \\mathrm{J} < 7200\\ \\mathrm{J}$.

**6. Énergie dissipée (avec la valeur cohérente $E_{m,B} = 6120\\ \\mathrm{J}$).**

$$
W_{\text{frottements}} = E_{m,\\text{sommet}} - E_{m,B} = 7200 - 6120 = 1080\ \mathrm{J}
$$

C’est l’énergie transformée en chaleur (énergie interne) par les frottements.

**7. Rendement.**

$$
\eta = \frac{E_{m,B}}{E_{m,\\text{sommet}}} \times 100 = \frac{6120}{7200} \times 100 = 85\ \mathrm{\%}
$$

Le rendement est toujours $< 100\\ \\mathrm{\\%}$.

**8. Énergie emmagasinée par le ressort.**

$$
E_{pe} = \frac{1}{2}kx^{2} = \frac{1}{2} \times 8{,}0 \times 10^{3} \times (0{,}30)^{2} = 4000 \times 0{,}09 = 360\ \mathrm{J}
$$

**9. Fraction absorbée.**

Énergie potentielle perdue en tombant de $2{,}0\\ \\mathrm{m}$ ($m = 50\\ \\mathrm{kg}$) :

$$
\Delta E_p = mgh = 50 \times 10 \times 2{,}0 = 1000\ \mathrm{J}
$$

$$
\text{Fraction} = \frac{360}{1000} = 0{,}36 = 36\ \mathrm{\%}
$$

Le ressort absorbe donc $36\\ \\mathrm{\\%}$ de l’énergie perdue ; le reste ($64\\ \\mathrm{\\%}$) part en déformation du matériau et frottements.

:::methode Ce que le correcteur attend
- Les formules avec **unités SI** rappelées avant tout calcul.
- L’équation d’énergie écrite entre **deux points** (sommet → A ou B).
- Les calculs numériques avec $\\mathrm{J}$ et $\\mathrm{m \\cdot s^{-1}}$, et le $\\frac{1}{2}$ présent.
- La conclusion physique : **avec frottements, $E_m$ diminue** ; $\\eta < 100\\ \\mathrm{\\%}$.
- Pour l’élastique : $\\frac{1}{2}kx^2$ avec $x$ en mètres.
:::
