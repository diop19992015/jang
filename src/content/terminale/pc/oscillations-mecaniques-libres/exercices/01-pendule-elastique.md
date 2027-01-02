---
titre: Pendule élastique : période propre et énergie
difficulte: 1
type: entrainement
indices:
  - Convertis les grammes en kilogrammes.
  - Applique $T_0 = 2\pi\sqrt{m/k}$.
  - Pour l’énergie, utilise $W = \frac{1}{2}kx_{\max}^2$.
---

## Énoncé

On accroche une masse $m = 250$ g à un ressort vertical de raideur $k = 80$ N·m$^{-1}$. On écarte la masse de sa position d’équilibre de $x_{\max} = 3{,}0$ cm puis on la relâche (petites oscillations, frottements négligés). On prend $\pi = 3{,}14$.

1. Calculer la pulsation propre $\omega_0$ du système.
2. Calculer la période propre $T_0$ et la fréquence propre $f_0$.
3. Calculer l’énergie totale emmagasinée dans le système.
4. Calculer la vitesse maximale de la masse (au passage par l’équilibre).
5. Que devient la période si l’on utilise un ressort deux fois plus raide ?

## Solution

**1. Pulsation propre.**

Conversion : $m = 250\ \text{g} = 0{,}250$ kg.
$$
\omega_0 = \sqrt{\frac{k}{m}} = \sqrt{\frac{80}{0{,}250}} = \sqrt{320} = 17{,}9\ \text{rad·s}^{-1}
$$

**2. Période et fréquence propres.**

$$
T_0 = \frac{2\pi}{\omega_0} = \frac{2 \times 3{,}14}{17{,}9} = 0{,}35\ \text{s}
$$
$$
f_0 = \frac{1}{T_0} = \frac{1}{0{,}35} = 2{,}9\ \text{Hz}
$$

La masse effectue presque trois oscillations par seconde.

**3. Énergie totale.**

Le ressort est vertical, mais en repérant l’élongation $x$ depuis la position d’équilibre, l’énergie (élastique et de pesanteur réunies) s’écrit encore $\frac{1}{2}kx^2 + \frac{1}{2}mv^2$. Au moment du lâcher, $v = 0$ :
$$
W = \frac{1}{2}k\,x_{\max}^{2} = \frac{1}{2} \times 80 \times (0{,}030)^{2} = 40 \times 9{,}0 \times 10^{-4} = 3{,}6 \times 10^{-2}\ \text{J}
$$

Soit $W = 36$ mJ. Cette énergie est conservée : elle passe alternativement de la forme potentielle à la forme cinétique.

**4. Vitesse maximale.**

Au passage par l’équilibre, toute l’énergie est cinétique :
$$
W = \frac{1}{2}m v_{\max}^{2} \Rightarrow v_{\max} = \sqrt{\frac{2W}{m}} = \sqrt{\frac{2 \times 3{,}6 \times 10^{-2}}{0{,}250}} = \sqrt{0{,}29} = 0{,}54\ \text{m·s}^{-1}
$$

La vitesse maximale vaut **0,54 m·s⁻¹**. On retrouve ce résultat avec $V_m = x_{\max}\,\omega_0 = 0{,}030 \times 17{,}9 = 0{,}54$ m·s⁻¹.

**5. Ressort deux fois plus raide.**

$$
T_0' = 2\pi\sqrt{\frac{m}{2k}} = \frac{T_0}{\sqrt{2}} = \frac{0{,}35}{1{,}41} = 0{,}25\ \text{s}
$$

La période est **divisée par $\sqrt{2}$** : le système oscillant plus raide est plus rapide.

:::remarque Contrôle
$T_0 = 0{,}35$ s pour un ressort de laboratoire est une valeur plausible (les oscillations sont visibles à l’œil). Le résultat est cohérent.
:::
