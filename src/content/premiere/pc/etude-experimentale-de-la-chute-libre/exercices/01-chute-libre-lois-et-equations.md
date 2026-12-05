---
titre: Chute libre : lois et équations horaires
difficulte: 1
type: entrainement
indices:
  - Identifie ce qui est donné (h, t, v0) et ce qui est demandé.
  - Choisis la formule : lois en t si le temps intervient, v² = 2gz sinon.
  - Réécris toujours le résultat avec son unité.
---

## Énoncé

On travaille avec $g = 9{,}8\ \mathrm{m \cdot s^{-2}}$ (ou $10\ \mathrm{m \cdot s^{-2}}$ pour les ordres de grandeur).

1. Définir la chute libre et donner le vecteur accélération d’un mobile en chute libre.
2. Un objet est lâché sans vitesse initiale. Calculer sa vitesse après $t = 3\ \mathrm{s}$.
3. Calculer la hauteur parcourue pendant ces $3\ \mathrm{s}$.
4. Un objet tombe d’une hauteur $h = 12{,}5\ \mathrm{m}$. Calculer sa vitesse au moment où il touche le sol (sans passer par le temps).
5. Combien de temps met cet objet pour tomber ?
6. À quelle vitesse un objet tombe-t-il après avoir parcouru $20\ \mathrm{m}$ ?
7. Expliquer pourquoi la hauteur parcourue quadruple quand le temps double.

## Solution

**1. Définition.**

La chute libre est le mouvement d’un mobile soumis au **seul champ de pesanteur**, avec une vitesse initiale nulle. C’est un mouvement rectiligne uniformément accéléré (MUA) dont l’accélération est le vecteur pesanteur : $\vec{a} = \vec{g}$, verticale dirigée vers le bas, de norme $g \approx 9{,}8\ \mathrm{m \cdot s^{-2}}$.

**2. Vitesse après 3 s.**

Données : $v_0 = 0$, $t = 3\ \mathrm{s}$, $g = 9{,}8\ \mathrm{m \cdot s^{-2}}$.

$$
v = g \cdot t = 9{,}8 \times 3 = 29{,}4\ \mathrm{m \cdot s^{-1}}
$$

La vitesse vaut $v = 29{,}4\ \mathrm{m \cdot s^{-1}}$ (soit environ $30\ \mathrm{m \cdot s^{-1}}$ avec $g = 10\ \mathrm{m \cdot s^{-2}}$).

**3. Hauteur parcourue.**

$$
h = \frac{1}{2} g t^{2} = \frac{1}{2} \times 9{,}8 \times 3^{2} = 4{,}9 \times 9 = 44{,}1\ \mathrm{m}
$$

L’objet a parcouru $h = 44{,}1\ \mathrm{m}$ en $3\ \mathrm{s}$.

**4. Vitesse sans le temps.**

Données : $h = 12{,}5\ \mathrm{m}$, $g = 9{,}8\ \mathrm{m \cdot s^{-2}}$. La relation $v^2 = 2gh$ évite de calculer le temps :

$$
v = \sqrt{2 g h} = \sqrt{2 \times 9{,}8 \times 12{,}5} = \sqrt{245} \approx 15{,}7\ \mathrm{m \cdot s^{-1}}
$$

La vitesse à l’arrivée est $v \approx 15{,}7\ \mathrm{m \cdot s^{-1}}$.

**5. Temps de chute.**

De $h = \frac{1}{2} g t^2$ on tire $t = \sqrt{\dfrac{2h}{g}}$ :

$$
t = \sqrt{\frac{2 \times 12{,}5}{9{,}8}} = \sqrt{\frac{25}{9{,}8}} = \sqrt{2{,}55} \approx 1{,}6\ \mathrm{s}
$$

L’objet met environ $1{,}6\ \mathrm{s}$ à tomber. Vérification : $v = gt = 9{,}8 \times 1{,}6 \approx 15{,}7\ \mathrm{m \cdot s^{-1}}$ ✓.

**6. Vitesse après 20 m parcourus.**

$$
v = \sqrt{2 g h} = \sqrt{2 \times 9{,}8 \times 20} = \sqrt{392} \approx 19{,}8\ \mathrm{m \cdot s^{-1}}
$$

Soit environ $20\ \mathrm{m \cdot s^{-1}}$ : ordre de grandeur typique d’une chute de $20\ \mathrm{m}$.

**7. Quadruplement de la hauteur.**

La hauteur suit la loi $h = \frac{1}{2} g t^2$ : elle est proportionnelle au **carré** du temps. Si le temps est multiplié par 2, la hauteur est multipliée par $2^2 = 4$. En revanche la vitesse ($v = gt$) n’est multipliée que par 2. Ex. : $t = 1\ \mathrm{s} \Rightarrow h = 4{,}9\ \mathrm{m}$ ; $t = 2\ \mathrm{s} \Rightarrow h = 19{,}6\ \mathrm{m} = 4 \times 4{,}9$.

:::remarque Contrôle des résultats
Les valeurs sont cohérentes : plus la chute est longue, plus la vitesse est grande ; $v \approx 16\ \mathrm{m \cdot s^{-1}}$ pour $12{,}5\ \mathrm{m}$ est plausible (un cycliste roule à peu près à cette vitesse). Si le résultat donné était $157\ \mathrm{m \cdot s^{-1}}$, la racine aurait été oubliée.
:::
