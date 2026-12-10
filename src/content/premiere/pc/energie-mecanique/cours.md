---
titre: P4. Énergie mécanique
accroche: Énergie potentielle de pesanteur · Énergie mécanique et sa conservation
series: L2
ordre: 4
duree: 40
demo: false
objectifs:
  - Énergie potentielle de pesanteur
  - Énergie mécanique et sa conservation
---

:::remarque À quoi ça sert au BAC ?
L’énergie mécanique est la grande loi de conservation de la mécanique : elle permet de relier hauteur et vitesse d’un mobile **sans calculer le temps ni les forces**. Au BAC (série L), on vous demande de calculer l’énergie potentielle de pesanteur $E_p = mgh$, l’énergie mécanique $E_m = E_c + E_p$, de vérifier sa conservation dans un tableau de valeurs, puis d’expliquer sa dégradation par les frottements. C’est un chapitre court, très formel, qui rapporte des points faciles.
:::

## L’énergie potentielle de pesanteur

:::definition Énergie potentielle de pesanteur
L’énergie potentielle de pesanteur $E_p$ d’un mobile est l’énergie qu’il possède en raison de sa **position** dans le champ de pesanteur.
:::

:::formule Énergie potentielle de pesanteur
$$
\boxed{E_{p} = m \, g \, z}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Énergie potentielle | $E_p$ | joule ($\mathrm{J}$) |
| Masse | $m$ | $\mathrm{kg}$ |
| Pesanteur | $g$ | $\mathrm{m \cdot s^{-2}}$ |
| Altitude | $z$ | $\mathrm{m}$ |

- $z$ : altitude **par rapport au niveau choisi** (le niveau zéro est libre !).
- $E_p$ peut être positive, négative ou nulle : seule la **variation** $m g \Delta z$ est physique.
:::

:::exemple Choisir le niveau zéro
Un ballon de $0{,}5\ \mathrm{kg}$ est à $z = 3\ \mathrm{m}$ (niveau du sol) :

$$
E_{p} = m g z = 0{,}5 \times 9{,}8 \times 3 = 14{,}7\ \mathrm{J}
$$

Si on prend le niveau zéro au niveau du ballon, $E_p = 0$ à cet endroit. Les deux calculs sont justes : ce qui compte est $E_{p,f} - E_{p,i} = m g (z_f - z_i)$.
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier $g$ ou $m$ dans $E_p = m g z$.
2. Prendre $z$ négatif sans justifier (descente sous le niveau zéro) : $E_p$ devient négative, c’est normal.
3. Confondre $E_p$ (position) et $E_c$ (mouvement).
:::

## L’énergie mécanique

:::definition Énergie mécanique
L’énergie mécanique $E_m$ d’un mobile est la somme de son énergie cinétique et de son énergie potentielle.
:::

:::formule Énergie mécanique
$$
\boxed{E_{m} = E_{c} + E_{p} = \frac{1}{2} m \, v^{2} + m \, g \, z}
$$

- $E_m$ en $\mathrm{J}$ ;
- les deux termes sont exprimés dans le **même repère** et avec le même niveau zéro.
:::

:::methode Calculer l’énergie mécanique
1. Choisir un niveau zéro (le plus pratique : le sol).
2. Calculer $E_c = \frac{1}{2} m v^2$ (vitesse en $\mathrm{m \cdot s^{-1}}$).
3. Calculer $E_p = m g z$ (altitude en $\mathrm{m}$).
4. Additionner : $E_m = E_c + E_p$, en $\mathrm{J}$.
:::

:::exemple Calcul complet
Une balle de $0{,}2\ \mathrm{kg}$ tombe à $v = 10\ \mathrm{m \cdot s^{-1}}$ alors qu’elle est à $5\ \mathrm{m}$ du sol :

$$
E_{c} = \frac{1}{2} \times 0{,}2 \times 100 = 10\ \mathrm{J}
$$

$$
E_{p} = 0{,}2 \times 9{,}8 \times 5 = 9{,}8\ \mathrm{J}
$$

$$
E_{m} = 10 + 9{,}8 = 19{,}8\ \mathrm{J}
$$
:::

## La conservation de l’énergie mécanique

:::formule Principe de conservation
**Sans frottement**, si seules la pesanteur et les forces élastiques (conservatives) s’exercent :

$$
\boxed{E_{m,i} = E_{m,f}}
$$

$$
\frac{1}{2} m v_{i}^{2} + m g z_{i} = \frac{1}{2} m v_{f}^{2} + m g z_{f}
$$
:::

:::methode Résoudre un problème par conservation de $E_m$
1. Identifier deux positions : initiale $i$ et finale $f$.
2. Choisir le niveau zéro et écrire $E_{m,i}$ puis $E_{m,f}$ (souvent un des termes est nul : $v_i = 0$ ou $z_f = 0$).
3. Égaler $E_{m,i} = E_{m,f}$.
4. Isoler l’inconnue ($v_f$, $z_f$…) et calculer avec les unités.
:::

:::exemple Chute libre vérifiée par $E_m$
Balle de $1\ \mathrm{kg}$ lâchée de $z_i = 20\ \mathrm{m}$, $v_i = 0$ :

$$
E_{m,i} = 0 + 1 \times 9{,}8 \times 20 = 196\ \mathrm{J}
$$

Au sol ($z_f = 0$) : $E_{m,f} = \frac{1}{2} v_f^2$. Conservation :

$$
\frac{1}{2} \times 1 \times v_{f}^{2} = 196 \Rightarrow v_{f} = \sqrt{392} \approx 19{,}8\ \mathrm{m \cdot s^{-1}}
$$

C’est bien la même valeur que $v = \sqrt{2 g z}$ : les deux méthodes coïncident.
:::

:::remarque Tableau de conservation
On présente souvent un tableau des énergies :

| Position | $z$ ($\mathrm{m}$) | $v$ ($\mathrm{m \cdot s^{-1}}$) | $E_c$ ($\mathrm{J}$) | $E_p$ ($\mathrm{J}$) | $E_m$ ($\mathrm{J}$) |
| --- | --- | --- | --- | --- | --- |
| Départ | 20 | 0 | 0 | 196 | 196 |
| Milieu | 10 | 14 | 98 | 98 | 196 |
| Sol | 0 | 19,8 | 196 | 0 | 196 |

$E_m$ reste constant : c’est la vérification expérimentale du principe.
:::

## La dégradation de l’énergie mécanique

:::definition Dégradation
En présence de **frottements** (ou de toute force non conservative), l’énergie mécanique n’est pas conservée : elle diminue, l’écart étant dissipé sous forme de **chaleur** (énergie thermique).
:::

:::formule Bilan énergétique avec frottements
$$
E_{m,i} = E_{m,f} + Q
$$

où $Q$ : énergie dissipée (chaleur), en $\mathrm{J}$ :

$$
Q = E_{m,i} - E_{m,f} \geq 0
$$
:::

:::exemple Dégradation par les frottements
Un ski qui part de $z = 50\ \mathrm{m}$ arrive au pied de la pente à $12\ \mathrm{m \cdot s^{-1}}$ (masse $70\ \mathrm{kg}$) :

$$
E_{m,i} = 70 \times 9{,}8 \times 50 = 34\,300\ \mathrm{J}
$$

$$
E_{m,f} = \frac{1}{2} \times 70 \times 12^{2} = 5040\ \mathrm{J}
$$

$$
Q = 34\,300 - 5040 = 29\,260\ \mathrm{J} \approx 29{,}3\ \mathrm{kJ}
$$

L’énergie perdue ($\approx 29\ \mathrm{kJ}$) a chauffé les skis, la neige et l’air.
:::

:::piege L’énergie ne disparaît jamais
Attention : on dit que $E_m$ **se dégrade** (elle diminue) mais l’énergie totale reste conservée : elle se transforme en chaleur. Au BAC, écrivez : « l’énergie mécanique diminue, transformée en énergie thermique par les frottements ».
:::

## Ce qu’il faut retenir

- Énergie potentielle de pesanteur : $E_p = m g z$ ($z$ par rapport au niveau zéro), en $\mathrm{J}$.
- Énergie mécanique : $E_m = E_c + E_p = \frac{1}{2} m v^2 + m g z$.
- **Sans frottement** : $E_{m,i} = E_{m,f}$ — méthode « deux positions » pour relier $z$ et $v$.
- Avec frottements : $E_{m,i} = E_{m,f} + Q$, $Q$ énergie dissipée en chaleur.
- L’énergie mécanique se dégrade, l’énergie totale se conserve.
- Vérifier les unités : $[\mathrm{kg} \times \mathrm{m \cdot s^{-2}} \times \mathrm{m}] = [\mathrm{J}]$ ✓.
