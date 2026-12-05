---
titre: Énergie potentielle et conservation de l’énergie mécanique
difficulte: 1
type: entrainement
indices:
  - Convertis toutes les grandeurs en unités SI avant de calculer.
  - Sans frottement : E_m = E_c + E_p reste constant d’un point à l’autre.
  - Choisis un niveau de référence h = 0 et repère les hauteurs par rapport à lui.
---

## Énoncé

On prend $g = 10\\ \\mathrm{m \\cdot s^{-2}}$. Toutes les situations sont étudiées **sans frottement**.

1. Calculer l’énergie potentielle de pesanteur d’une bille de masse $m = 0{,}5\\ \\mathrm{kg}$ placée à $h = 2{,}0\\ \\mathrm{m}$ du sol.
2. Calculer l’énergie cinétique d’un corps de $4\\ \\mathrm{kg}$ se déplaçant à $v = 3\\ \\mathrm{m \\cdot s^{-1}}$.
3. Calculer l’énergie emmagasinée par un ressort de raideur $k = 250\\ \\mathrm{N \\cdot m^{-1}}$ étiré de $x = 0{,}2\\ \\mathrm{m}$.
4. Une bille de $0{,}2\\ \\mathrm{kg}$ est lâchée sans vitesse initiale à $h = 4{,}5\\ \\mathrm{m}$. Quelle est son énergie mécanique ?
5. Quelle est la vitesse de la bille au moment où elle atteint le sol ?
6. Un objet lancé vers le haut depuis le sol avec $v_0 = 12\\ \\mathrm{m \\cdot s^{-1}}$ monte-t-il à plus de $7\\ \\mathrm{m}$ ? Justifier par le calcul.
7. Un ressort de $k = 600\\ \\mathrm{N \\cdot m^{-1}}$ comprimé de $0{,}10\\ \\mathrm{m}$ propulse un bloc de $2\\ \\mathrm{kg}$ (sans frottement). Quelle vitesse le bloc atteint-il ?

## Solution

**1. Énergie potentielle.**

$$
E_p = mgh = 0{,}5 \times 10 \times 2{,}0 = 10\ \mathrm{J}
$$

**2. Énergie cinétique.**

$$
E_c = \frac{1}{2}mv^{2} = \frac{1}{2} \times 4 \times 3^{2} = 2 \times 9 = 18\ \mathrm{J}
$$

**3. Énergie élastique.**

$$
E_{pe} = \frac{1}{2}kx^{2} = \frac{1}{2} \times 250 \times (0{,}2)^{2} = 125 \times 0{,}04 = 5{,}0\ \mathrm{J}
$$

**4. Énergie mécanique de la bille.**

Au lâcher, $v = 0$ donc $E_c = 0$ ; toute l’énergie est potentielle :

$$
E_m = E_p = mgh = 0{,}2 \times 10 \times 4{,}5 = 9{,}0\ \mathrm{J}
$$

**5. Vitesse au sol.**

Au sol, $h = 0$ donc $E_p = 0$ : $E_m = E_c = 9{,}0\\ \\mathrm{J}$.

$$
\frac{1}{2}mv^{2} = 9{,}0 \Rightarrow v = \sqrt{\frac{2 \times 9{,}0}{0{,}2}} = \sqrt{90} \approx 9{,}5\ \mathrm{m \cdot s^{-1}}
$$

Contrôle : $v = \\sqrt{2gh} = \\sqrt{2 \\times 10 \\times 4{,}5} = \\sqrt{90} \\approx 9{,}5\\ \\mathrm{m \\cdot s^{-1}}$ ✓.

**6. Hauteur maximale du lancement.**

Par conservation ($E_{m,\\text{départ}} = E_{m,\\text{sommet}}$) :

$$
\frac{1}{2}mv_0^{2} = mgh_{max} \Rightarrow h_{max} = \frac{v_0^{2}}{2g} = \frac{12^{2}}{2 \times 10} = \frac{144}{20} = 7{,}2\ \mathrm{m}
$$

$h_{max} = 7{,}2\\ \\mathrm{m} > 7\\ \\mathrm{m}$ : **oui**, l’objet dépasse $7\\ \\mathrm{m}$ (la masse se simplifie : le résultat ne dépend pas de $m$).

**7. Ressort et bloc.**

L’énergie élastique du ressort devient l’énergie cinétique du bloc :

$$
\frac{1}{2}kx^{2} = \frac{1}{2}mv^{2} \Rightarrow v = x\sqrt{\frac{k}{m}} = 0{,}10 \times \sqrt{\frac{600}{2}} = 0{,}10 \times \sqrt{300} \approx 1{,}7\ \mathrm{m \cdot s^{-1}}
$$

Vérification par les énergies : $E_{pe} = \\frac{1}{2} \\times 600 \\times 0{,}01 = 3{,}0\\ \\mathrm{J}$ ; $E_c = \\frac{1}{2} \\times 2 \\times (1{,}73)^{2} = 3{,}0\\ \\mathrm{J}$ ✓.
