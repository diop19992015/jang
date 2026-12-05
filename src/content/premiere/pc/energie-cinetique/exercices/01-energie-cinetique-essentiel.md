---
titre: Énergie cinétique : exercices d’entraînement
difficulte: 1
type: entrainement
indices:
  - Convertis toujours les vitesses en m·s⁻¹ avant de calculer Ec = ½mv².
  - Pour la rotation, choisis le bon moment d’inertie dans le tableau.
  - Le théorème utilise le travail de la force TOTALE : somme de tous les travaux.
---

## Énoncé

On prend $g = 9{,}8\ \mathrm{m \cdot s^{-2}}$.

1. Donner la formule de l’énergie cinétique en translation et son unité SI.
2. Calculer l’énergie cinétique d’une balle de $0{,}5\ \mathrm{kg}$ lancée à $20\ \mathrm{m \cdot s^{-1}}$.
3. Un véloiste de $60\ \mathrm{kg}$ roule à $54\ \mathrm{km/h}$. Convertir sa vitesse en $\mathrm{m \cdot s^{-1}}$ puis calculer son énergie cinétique.
4. Si sa vitesse est doublée, que devient son énergie cinétique ? Justifier.
5. Calculer le moment d’inertie d’un disque de $2\ \mathrm{kg}$ et de rayon $0{,}3\ \mathrm{m}$ tournant autour de son axe de symétrie.
6. Calculer l’énergie cinétique de rotation de ce disque si $\omega = 30\ \mathrm{rad \cdot s^{-1}}$.
7. Un camion de $4000\ \mathrm{kg}$ passe de $5\ \mathrm{m \cdot s^{-1}}$ à $15\ \mathrm{m \cdot s^{-1}}$. Calculer la variation d’énergie cinétique et le travail de la force totale.
8. Le camion freine ensuite de $15\ \mathrm{m \cdot s^{-1}}$ à l’arrêt. Calculer le travail total des forces de freinage.

## Solution

**1. Formule et unité.**

$$
E_{c} = \frac{1}{2} m \, v^{2}
$$

Son unité SI est le **joule** ($\mathrm{J}$), avec $1\ \mathrm{J} = 1\ \mathrm{kg \cdot m^{2} \cdot s^{-2}}$.

**2. Énergie cinétique de la balle.**

Données : $m = 0{,}5\ \mathrm{kg}$, $v = 20\ \mathrm{m \cdot s^{-1}}$.

$$
E_{c} = \frac{1}{2} \times 0{,}5 \times 20^{2} = 0{,}25 \times 400 = 100\ \mathrm{J}
$$

La balle possède $E_c = 100\ \mathrm{J}$.

**3. Vitesse du véloiste et énergie cinétique.**

Conversion : $v = 54\ \mathrm{km/h} = \dfrac{54}{3{,}6} = 15\ \mathrm{m \cdot s^{-1}}$.

$$
E_{c} = \frac{1}{2} \times 60 \times 15^{2} = 30 \times 225 = 6750\ \mathrm{J}
$$

$E_c = 6750\ \mathrm{J} \approx 6{,}8\ \mathrm{kJ}$.

**4. Vitesse doublée.**

$E_c$ est proportionnelle au **carré** de la vitesse : si $v$ est multiplié par 2, $E_c$ est multiplié par $2^2 = 4$. Vérification : à $30\ \mathrm{m \cdot s^{-1}}$,

$$
E_{c} = \frac{1}{2} \times 60 \times 30^{2} = 27\,000\ \mathrm{J} = 4 \times 6750\ \mathrm{J} \ \checkmark
$$

**5. Moment d’inertie du disque.**

Pour un disque autour de son axe de symétrie : $I = \dfrac{m R^{2}}{2}$.

$$
I = \frac{2 \times 0{,}3^{2}}{2} = 0{,}09\ \mathrm{kg \cdot m^{2}}
$$

**6. Énergie cinétique de rotation.**

$$
E_{c,\text{rot}} = \frac{1}{2} I \omega^{2} = \frac{1}{2} \times 0{,}09 \times 30^{2} = 0{,}045 \times 900 = 40{,}5\ \mathrm{J}
$$

**7. Variation d’énergie cinétique du camion.**

$$
\Delta E_{c} = \frac{1}{2} m (v_{f}^{2} - v_{i}^{2}) = \frac{1}{2} \times 4000 \times (15^{2} - 5^{2})
$$

$$
\Delta E_{c} = 2000 \times (225 - 25) = 2000 \times 200 = 400\,000\ \mathrm{J} = 400\ \mathrm{kJ}
$$

D’après le théorème de l’énergie cinétique, le travail de la force totale vaut $W_{\text{total}} = +400\ \mathrm{kJ}$ (il accélère le camion).

**8. Travail des forces de freinage.**

Le camion passe de $15\ \mathrm{m \cdot s^{-1}}$ à $v_f = 0$ :

$$
W_{\text{total}} = \frac{1}{2} \times 4000 \times (0 - 15^{2}) = 2000 \times (-225) = -450\,000\ \mathrm{J}
$$

Le travail total est $W_{\text{total}} = -450\ \mathrm{kJ}$ : les forces de freinage sont résistantes, l’énergie cinétique du camion est dissipée en chaleur dans les freins et les pneus.

:::remarque Contrôle des résultats
- $E_c$ toujours positive : $100\ \mathrm{J}$, $6750\ \mathrm{J}$, $40{,}5\ \mathrm{J}$ ✓.
- $v$ convertie : $54\ \mathrm{km/h} = 15\ \mathrm{m \cdot s^{-1}}$ ✓ (diviser par 3,6).
- Le freinage donne un travail négatif : signe conforme.
- Un camion à $15\ \mathrm{m \cdot s^{-1}}$ possède $450\ \mathrm{kJ}$ : cohérent avec $2000 \times 225$.
:::
