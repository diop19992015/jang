---
titre: Sujet type BAC — Énergie cinétique et moment d’inertie
difficulte: 3
type: bac
annee: 2023
indices:
  - Convertis la vitesse en m·s⁻¹ (÷ 3,6) avant tout calcul.
  - Écris le théorème : W_total = ½m(vf² − vi²), en séparant traction et frottements.
  - Pour la rotation, utilise le moment d’inertie du disque : I = mR²/2.
---

## Énoncé

**Contexte.** Un véhicule de masse $m = 1200\ \mathrm{kg}$ roule en ligne droite sur une route horizontale. Il accélère uniformément de $v_i = 10\ \mathrm{m \cdot s^{-1}}$ à $v_f = 20\ \mathrm{m \cdot s^{-1}}$ sur une distance $d = 100\ \mathrm{m}$. Les forces de frottement effectuent un travail $W_f = -30\ \mathrm{kJ}$. On prend $g = 9{,}8\ \mathrm{m \cdot s^{-2}}$.

**Partie A — Énergie cinétique** (3 points)

1. Calculer l’énergie cinétique initiale du véhicule. (1 pt)
2. Calculer l’énergie cinétique finale puis la variation $\Delta E_c$. (1,5 pt)
3. Que signifie le signe positif de $\Delta E_c$ ? (0,5 pt)

**Partie B — Théorème de l’énergie cinétique** (4 points)

4. Donner l’énoncé du théorème de l’énergie cinétique. (1 pt)
5. Calculer le travail de la force totale agissant sur le véhicule. (1 pt)
6. En déduire le travail de la force de traction $W_T$ (on sait $W_{\text{total}} = W_T + W_f$). (1 pt)
7. Calculer la force de traction constante $F_T$. (1 pt)

**Partie C — Rotation des roues** (3 points)

8. Les roues sont des disques de $m_r = 20\ \mathrm{kg}$ et $R = 0{,}35\ \mathrm{m}$. Donner le moment d’inertie d’une roue autour de son axe. (1 pt)
9. Les roues tournent sans glisser à $\omega = 57\ \mathrm{rad \cdot s^{-1}}$. Calculer l’énergie cinétique de rotation d’une roue. (1 pt)
10. Calculer l’énergie cinétique totale (translation + rotation des 4 roues). (1 pt)

**Barème total : 10 points**

## Solution

**1. Énergie cinétique initiale.**

$$
E_{c,i} = \frac{1}{2} m v_{i}^{2} = \frac{1}{2} \times 1200 \times 10^{2} = 600 \times 100 = 60\,000\ \mathrm{J} = 60\ \mathrm{kJ}
$$

**2. Énergie cinétique finale et variation.**

$$
E_{c,f} = \frac{1}{2} \times 1200 \times 20^{2} = 600 \times 400 = 240\,000\ \mathrm{J} = 240\ \mathrm{kJ}
$$

$$
\Delta E_{c} = E_{c,f} - E_{c,i} = 240\,000 - 60\,000 = 180\,000\ \mathrm{J} = 180\ \mathrm{kJ}
$$

**3. Signification du signe.**

$\Delta E_c > 0$ : le véhicule **gagne** de l’énergie cinétique, c’est-à-dire qu’il accélère. L’énergie est fournie par la force de traction (et partiellement compensée par les frottements).

**4. Théorème de l’énergie cinétique.**

Le travail de la force totale (résultante) appliquée au mobile est égal à la variation de son énergie cinétique :

$$
W_{\text{total}} = \Delta E_{c} = \frac{1}{2} m v_{f}^{2} - \frac{1}{2} m v_{i}^{2}
$$

**5. Travail de la force totale.**

$$
W_{\text{total}} = \Delta E_{c} = +180\,000\ \mathrm{J} = 180\ \mathrm{kJ}
$$

**6. Travail de la traction.**

$$
W_{\text{total}} = W_{T} + W_{f} \quad \Rightarrow \quad W_{T} = W_{\text{total}} - W_{f} = 180\,000 - (-30\,000)
$$

$$
W_{T} = 210\,000\ \mathrm{J} = 210\ \mathrm{kJ}
$$

**7. Force de traction.**

La force de traction est constante et parallèle au déplacement ($\theta = 0\degree$) :

$$
W_{T} = F_{T} \cdot d \quad \Rightarrow \quad F_{T} = \frac{W_{T}}{d} = \frac{210\,000}{100} = 2100\ \mathrm{N}
$$

La force de traction vaut $F_T = 2100\ \mathrm{N}$ (soit $\approx 214\ \mathrm{daN}$).

**8. Moment d’inertie d’une roue (disque).**

$$
I = \frac{m_{r} R^{2}}{2} = \frac{20 \times 0{,}35^{2}}{2} = \frac{20 \times 0{,}1225}{2} = 1{,}225\ \mathrm{kg \cdot m^{2}}
$$

**9. Énergie cinétique de rotation d’une roue.**

$$
E_{c,\text{rot}} = \frac{1}{2} I \omega^{2} = \frac{1}{2} \times 1{,}225 \times 57^{2} = 0{,}6125 \times 3249 \approx 1990\ \mathrm{J} \approx 2{,}0\ \mathrm{kJ}
$$

**10. Énergie cinétique totale.**

La translation du véhicule + la rotation des 4 roues :

$$
E_{c,\text{tot}} = E_{c,f} + 4 \times E_{c,\text{rot}} = 240\,000 + 4 \times 1990 \approx 240\,000 + 7960 \approx 248\,000\ \mathrm{J} \approx 248\ \mathrm{kJ}
$$

La rotation des roues représente environ $3\ \mathrm{\%}$ de l’énergie totale : elle est souvent négligée, mais elle est demandée ici.

:::methode Ce que le correcteur attend
- Les conversions : $v$ en $\mathrm{m \cdot s^{-1}}$, $W_f = -30\ \mathrm{kJ} = -30\,000\ \mathrm{J}$ (attention au **signe négatif**).
- Le théorème écrit avant tout calcul.
- $W_T$ obtenu en retranchant : $W_T = \Delta E_c - W_f$, donc on **ajoute** $30\ \mathrm{kJ}$.
- Les résultats avec unités et les deux composantes de $E_c$ (translation + rotation).
:::
