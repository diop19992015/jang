---
titre: Sujet type BAC — Énergie mécanique et conservation
difficulte: 3
type: bac
annee: 2023
indices:
  - Construis un tableau Em : Ec, Ep, Em aux deux positions.
  - Choisis le niveau zéro au niveau de la piste pour simplifier.
  - Avec frottements : Em,i = Em,f + Q ; Q = travail résistant en valeur absolue.
---

## Énoncé

**Contexte.** Un skieur de masse $m = 65\ \mathrm{kg}$ part du repos en haut d’une piste lisse de hauteur $H = 25\ \mathrm{m}$ et descend jusqu’au pied de la piste. On néglige les frottements sur la piste. Ensuite, sur une section horizontale rugueuse de longueur $L = 40\ \mathrm{m}$, il est freiné par les frottements jusqu’à l’arrêt. On prend $g = 9{,}8\ \mathrm{m \cdot s^{-2}}$.

**Partie A — En haut de la piste** (2 points)

1. Donner les formules de $E_c$, $E_p$ et $E_m$. (1 pt)
2. Calculer l’énergie mécanique du skieur au sommet ($v_i = 0$). (1 pt)

**Partie B — Descente lisse** (3,5 points)

3. Justifier pourquoi l’énergie mécanique se conserve pendant la descente. (1 pt)
4. Calculer sa vitesse $v_f$ au pied de la piste. (1,5 pt)
5. Calculer son énergie cinétique au pied et vérifier $E_{c,f} = E_{m,i}$. (1 pt)

**Partie C — Freinage sur la section rugueuse** (4,5 points)

6. Que devient l’énergie mécanique sur la section rugueuse ? Justifier. (1 pt)
7. Calculer l’énergie dissipée $Q$ pendant le freinage. (1 pt)
8. Calculer le travail des forces de frottement $W_f$ sur cette section. (1 pt)
9. En déduire la force de frottement moyenne $f$ (constante, opposée au mouvement). (1 pt)
10. Calculer le rendement $\eta = E_{m,\text{final}} / E_{m,\text{initial}}$ du parcours complet. (0,5 pt)

**Barème total : 10 points**

## Solution

**1. Formules.**

$$
E_{c} = \frac{1}{2} m v^{2} \qquad E_{p} = m g z \qquad E_{m} = E_{c} + E_{p}
$$

$E_c$ et $E_p$ en $\mathrm{J}$, $m$ en $\mathrm{kg}$, $g$ en $\mathrm{m \cdot s^{-2}}$, $z$ en $\mathrm{m}$, $v$ en $\mathrm{m \cdot s^{-1}}$.

**2. Énergie mécanique au sommet.**

Niveau zéro au pied de la piste ($z_i = H = 25\ \mathrm{m}$), $v_i = 0$ donc $E_{c,i} = 0$ :

$$
E_{m,i} = E_{p,i} = m g H = 65 \times 9{,}8 \times 25 = 15\,925\ \mathrm{J} \approx 15{,}9\ \mathrm{kJ}
$$

**3. Conservation pendant la descente.**

La piste est **lisse** : seules la pesanteur (force conservative) et la réaction normale (perpendiculaire au déplacement, travail nul) s’exercent. Aucune force dissipative : l’énergie mécanique se conserve, $E_{m,i} = E_{m,f}$.

**4. Vitesse au pied de la piste.**

Au pied : $z_f = 0$ donc $E_{p,f} = 0$ et $E_{m,f} = E_{c,f} = \frac{1}{2} m v_f^2$. Par conservation :

$$
\frac{1}{2} m v_{f}^{2} = m g H \quad \Rightarrow \quad v_{f} = \sqrt{2 g H} = \sqrt{2 \times 9{,}8 \times 25} = \sqrt{490}
$$

$$
v_{f} \approx 22{,}1\ \mathrm{m \cdot s^{-1}}
$$

**5. Énergie cinétique au pied.**

$$
E_{c,f} = \frac{1}{2} \times 65 \times 22{,}1^{2} \approx \frac{1}{2} \times 65 \times 490 = 15\,925\ \mathrm{J} \approx 15{,}9\ \mathrm{kJ}
$$

Vérification : $E_{c,f} = 15\,925\ \mathrm{J} = E_{m,i}$ ✓ — toute l’énergie potentielle est devenue énergie cinétique.

**6. Énergie mécanique sur la section rugueuse.**

Elle **diminue** : les forces de frottement sont des forces non conservatives, leur travail est résistant ($W_f < 0$). L’énergie mécanique se dégrade et se transforme en **chaleur** (chauffage de la neige, des skis et de l’air).

**7. Énergie dissipée $Q$.**

Le skieur s’arrête : $v_{\text{finale}} = 0$ et $z = 0$, donc $E_{m,\text{finale}} = 0$ :

$$
Q = E_{m,\text{début section}} - E_{m,\text{finale}} = 15\,925 - 0 = 15\,925\ \mathrm{J} \approx 15{,}9\ \mathrm{kJ}
$$

Toute l’énergie mécanique a été dissipée en chaleur.

**8. Travail des forces de frottement.**

$$
W_{f} = - Q = -15\,925\ \mathrm{J} \approx -15{,}9\ \mathrm{kJ}
$$

Le travail est négatif : la force de frottement s’oppose au déplacement.

**9. Force de frottement moyenne.**

Frottement constant, parallèle au déplacement et opposé ($\theta = 180\degree$, $\cos 180\degree = -1$) :

$$
W_{f} = - f \cdot L \quad \Rightarrow \quad f = \frac{|W_{f}|}{L} = \frac{15\,925}{40} \approx 398\ \mathrm{N}
$$

La force de frottement vaut environ $398\ \mathrm{N}$ (soit $\approx 40\ \mathrm{daN}$, de l’ordre du poids d’un enfant de $40\ \mathrm{kg}$).

**10. Rendement du parcours complet.**

$$
\eta = \frac{E_{m,\text{finale}}}{E_{m,\text{initiale}}} = \frac{0}{15\,925} = 0\ \mathrm{\%}
$$

Le rendement énergétique global est nul : toute l’énergie initiale a été dissipée en chaleur (le skieur est à l’arrêt au niveau zéro).

:::methode Ce que le correcteur attend
- Le niveau zéro **déclaré** au début de la copie.
- Le tableau $E_c / E_p / E_m$ aux positions clés.
- $v_f = \sqrt{2gH}$ obtenu par **conservation** (et non par les équations horaires).
- $Q$ toujours positif, $W_f = -Q$ toujours négatif.
- Les résultats avec unités et la vérification $E_{c,f} = E_{m,i}$.
:::
