---
titre: Diffraction et interférences : calculs de base
difficulte: 1
type: entrainement
indices:
  - Convertis nm et mm en mètres avant tout calcul.
  - Pour la diffraction, utilise $\sin i = \lambda/a$.
  - Pour Young, utilise $e = \lambda D/a$.
---

## Énoncé

On donne : $\lambda = 500$ nm (lumière verte), $\pi = 3{,}14$.

**Partie A — Diffraction**

Un laser vert éclaire une fente unique de largeur $a = 0{,}20$ mm.

1. Convertir $\lambda$ et $a$ en mètres.
2. Calculer $\sin i$ puis l’angle de diffraction $i$ (en degrés).
3. Quelle sera l’ouverture de la tache si la largeur de la fente est divisée par 5 ?

**Partie B — Interférences de Young**

On éclaire avec le même laser deux fentes de Young d’écartement $a = 0{,}50$ mm ; l’écran est à $D = 2{,}5$ m.

4. Calculer l’interfrange $e$ de la figure.
5. Calculer la distance à laquelle se trouve la frange claire d’ordre $p = 3$.
6. Déterminer l’écart entre les franges d’ordres 1 et 4.

## Solution

**Partie A**

**1. Conversions.**

$$
\lambda = 500\ \text{nm} = 5{,}0 \times 10^{-7}\ \text{m}, \qquad
a = 0{,}20\ \text{mm} = 2{,}0 \times 10^{-4}\ \text{m}
$$

**2. Angle de diffraction.**

$$
\sin i = \frac{\lambda}{a} = \frac{5{,}0 \times 10^{-7}}{2{,}0 \times 10^{-4}} = 2{,}5 \times 10^{-3}
$$

Le petit angle s’exprime en radians, puis on convertit :
$$
i \approx 2{,}5 \times 10^{-3}\ \text{rad} = 2{,}5 \times 10^{-3} \times \frac{180}{3{,}14} = 0{,}14°
$$

Le demi-angle de la tache centrale est d’environ **0,14°** (la tache entière est vue sous 0,29°).

**3. Fente cinq fois plus étroite.**

$a' = a/5$ donc $\sin i' = 5 \times \sin i = 1{,}25 \times 10^{-2}$, soit
$$
i' \approx 0{,}72°
$$

L’angle est **multiplié par 5** : la tache centrale s’élargit proportionnellement quand la fente se rétrécit.

**Partie B**

**4. Interfrange.**

$$
e = \frac{\lambda\,D}{a} = \frac{5{,}0 \times 10^{-7} \times 2{,}5}{0{,}50 \times 10^{-3}} = \frac{1{,}25 \times 10^{-6}}{5{,}0 \times 10^{-4}} = 2{,}5 \times 10^{-3}\ \text{m} = 2{,}5\ \text{mm}
$$

**5. Frange d’ordre 3.**

$$
x_{3} = 3 \times e = 3 \times 2{,}5 = 7{,}5\ \text{mm}
$$

**6. Écart entre les ordres 1 et 4.**

$$
\Delta x = (4 - 1) \times e = 3 \times 2{,}5 = 7{,}5\ \text{mm}
$$

:::remarque Contrôle
Une interfrange de 2,5 mm et un angle de diffraction de 0,14° sont des ordres de grandeur classiques en TP : les résultats sont cohérents.
:::
