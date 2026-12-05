---
titre: Sujet type BAC — Étude expérimentale de la chute libre
difficulte: 3
type: bac
annee: 2023
indices:
  - Commence par rappeler les lois : v = gt et h = ½gt², puis v² = 2gz.
  - Pour le graphique, cherche la pente : g = 2 × pente si on trace h en fonction de t².
  - Les données doivent être converties en unités SI avant tout calcul.
---

## Énoncé

**Contexte.** Dans le cadre d’une expérience sur la chute libre, un élève laisse tomber un objet d’une hauteur $h$ et relève le temps de chute $t$ avec un chronomètre. Les relevés sont regroupés dans le tableau ci-dessous ($g = 9{,}8\ \mathrm{m \cdot s^{-2}}$) :

| $t$ ($\mathrm{s}$) | 0,50 | 1,00 | 1,50 | 2,00 |
| --- | --- | --- | --- | --- |
| $h$ ($\mathrm{m}$) | 1,23 | 4,90 | 11,03 | 19,60 |

**Partie A — Lois de la chute libre** (3 points)

1. Rappeler les deux lois de la chute libre et donner l’unité SI de $g$. (1 pt)
2. Calculer la vitesse de l’objet à $t = 1{,}50\ \mathrm{s}$. (1 pt)
3. Calculer la hauteur parcourue en $2{,}00\ \mathrm{s}$ et vérifier la cohérence avec le tableau. (1 pt)

**Partie B — Analyse graphique** (3 points)

4. Justifier pourquoi le tracé de $h$ en fonction de $t$ n’est pas une droite. (1 pt)
5. On trace $h$ en fonction de $t^{2}$ : quelle propriété doit avoir la courbe ? Que vaut sa pente en fonction de $g$ ? (1 pt)
6. À partir de la pente $p = 4{,}90\ \mathrm{m \cdot s^{-2}}$, déterminer $g$ et conclure. (1 pt)

**Partie C — Applications** (4 points)

7. Un objet tombe d’un immeuble de $80\ \mathrm{m}$. Calculer sa vitesse au moment de l’impact. (1,5 pt)
8. Calculer le temps de chute de cet objet. (1 pt)
9. Expliquer pourquoi, en présence de la résistance de l’air, la chute d’une feuille de papier ne respecte pas ces lois. (1,5 pt)

**Barème total : 10 points**

## Solution

**1. Lois et unité.**

En chute libre ($v_0 = 0$, accélération $\vec{g}$ constante) :

$$
v = g \cdot t \qquad \text{et} \qquad h = \frac{1}{2} g \cdot t^{2}
$$

L’unité SI de l’accélération de la pesanteur est le **mètre par seconde carré** : $[g] = \mathrm{m \cdot s^{-2}}$, avec $g \approx 9{,}8\ \mathrm{m \cdot s^{-2}}$.

**2. Vitesse à $t = 1{,}50\ \mathrm{s}$.**

$$
v = g \cdot t = 9{,}8 \times 1{,}50 = 14{,}7\ \mathrm{m \cdot s^{-1}}
$$

La vitesse vaut $14{,}7\ \mathrm{m \cdot s^{-1}}$.

**3. Hauteur en $2{,}00\ \mathrm{s}$.**

$$
h = \frac{1}{2} g t^{2} = \frac{1}{2} \times 9{,}8 \times 2{,}00^{2} = 4{,}9 \times 4 = 19{,}6\ \mathrm{m}
$$

La valeur calculée ($19{,}6\ \mathrm{m}$) est **identique** à celle du tableau : les données sont cohérentes avec la loi $h = \frac{1}{2} g t^2$.

**4. Pourquoi $h = f(t)$ n’est pas une droite.**

La hauteur est proportionnelle au **carré** du temps ($h = \frac{1}{2} g t^2$) : la relation entre $h$ et $t$ est une parabole passant par l’origine, et non une fonction linéaire. La pente (donc la vitesse) augmente avec le temps : le mouvement est accéléré.

**5. Tracé de $h$ en fonction de $t^2$.**

Puisque $h = \frac{1}{2} g \cdot t^2$, en posant $X = t^2$, on a $h = \frac{g}{2} X$ : c’est l’équation d’une **droite passant par l’origine** de pente $p = \dfrac{g}{2}$.

**6. Détermination de $g$.**

$$
g = 2 p = 2 \times 4{,}90 = 9{,}8\ \mathrm{m \cdot s^{-2}}
$$

La valeur obtenue, $g = 9{,}8\ \mathrm{m \cdot s^{-2}}$, est **conforme** à la valeur attendue de l’accélération de la pesanteur : l’expérience est validée.

**7. Vitesse d’impact pour $h = 80\ \mathrm{m}$.**

On utilise la relation sans temps, $v^2 = 2gh$ :

$$
v = \sqrt{2 g h} = \sqrt{2 \times 9{,}8 \times 80} = \sqrt{1568} \approx 39{,}6\ \mathrm{m \cdot s^{-1}}
$$

La vitesse à l’impact est d’environ $39{,}6\ \mathrm{m \cdot s^{-1}}$ (soit $\approx 143\ \mathrm{km/h}$, en multipliant par $3{,}6$).

**8. Temps de chute.**

$$
t = \sqrt{\frac{2h}{g}} = \sqrt{\frac{2 \times 80}{9{,}8}} = \sqrt{16{,}33} \approx 4{,}0\ \mathrm{s}
$$

Vérification : $v = g t = 9{,}8 \times 4{,}0 \approx 39\ \mathrm{m \cdot s^{-1}}$ ✓ et $h = \frac{1}{2} \times 9{,}8 \times 16 \approx 78{,}4\ \mathrm{m} \approx 80\ \mathrm{m}$ (arrondi).

**9. Résistance de l’air.**

Les lois de la chute libre supposent que le mobile n’est soumis **qu’au poids**. Pour une feuille de papier, la traînée de l’air est comparable au poids : l’accélération n’est plus constante et vaut $a = g - f_{\text{traînée}}/m$. Le mobile atteint rapidement une vitesse limite où la traînée compense le poids ($a = 0$) : il tombe alors à vitesse quasi constante, contrairement à la chute libre accélérée. Les lois $v = gt$ et $h = \frac{1}{2}gt^2$ ne s’appliquent plus.

:::methode Ce que le correcteur attend
- Les deux lois **écrites avant** tout calcul, avec les unités.
- Les résultats numériques **toujours accompagnés de l’unité**.
- Le lien pente/graphique : $p = g/2$ donc $g = 2p$.
- La réponse sur l’air : mentionner la traînée et la vitesse limite.
:::
