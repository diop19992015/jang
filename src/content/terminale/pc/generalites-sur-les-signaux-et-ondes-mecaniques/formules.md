## Période, fréquence, longueur d’onde

:::formule Relation fondamentale
$$
\boxed{v = \lambda\,f = \frac{\lambda}{T}} \quad (\text{m·s}^{-1})
$$

$$
f = \frac{1}{T} \quad (\text{Hz}), \qquad
T = \frac{1}{f} \quad (\text{s}), \qquad
\lambda = v\,T = \frac{v}{f} \quad (\text{m})
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Célérité | $v$ | m·s$^{-1}$ |
| Longueur d’onde | $\lambda$ | m |
| Fréquence | $f$ | Hz |
| Période | $T$ | s |
:::

:::formule Conversions
$$
1\ \text{kHz} = 10^{3}\ \text{Hz}, \qquad
1\ \text{MHz} = 10^{6}\ \text{Hz}, \qquad
1\ \text{cm} = 10^{-2}\ \text{m}, \qquad
1\ \text{mm} = 10^{-3}\ \text{m}
$$
:::

:::remarque Domaines fréquentiels
| Domaine | $f$ | Exemple |
| --- | --- | --- |
| Infra-sons | $< 20$ Hz | séismes, éléphants |
| Audible | 20 Hz – 20 kHz | la voix, la musique |
| Ultrasons | $> 20$ kHz | échographie, sonar |
:::

## Célérité selon les milieux

:::formule Valeurs caractéristiques
| Milieu | $v$ (m·s$^{-1}$) |
| --- | --- |
| Air à 0 °C | 331 |
| Air à 20 °C | 340 |
| Eau | 1 500 |
| Bois | 3 000 – 4 000 |
| Acier | 5 000 |
| Manteau terrestre (ondes P) | 8 000 – 13 000 |

Le son va plus vite dans les solides que dans les gaz.
:::

:::formule Énergie transportée
L’énergie transportée par une onde croît avec son amplitude (elle est proportionnelle à son carré) : plus l’amplitude est grande, plus le signal est intense (son fort).
:::

## Onde progressive sinusoïdale

:::formule Équation et déphasage
$$
y_M(t) = y_S(t - \theta), \qquad \theta = \frac{x}{v}
$$
$$
y_M(t) = a\sin\left(\omega t + \varphi - \frac{2\pi x}{\lambda}\right), \qquad \Delta\varphi = \frac{2\pi d}{\lambda}
$$

| Distance $d$ entre deux points | Relation de phase |
| --- | --- |
| $k\lambda$ | en phase |
| $(2k+1)\lambda/2$ | opposition de phase |
| $(2k+1)\lambda/4$ | quadrature |
:::

:::formule Interférences (sources en phase)
$$
\delta = d_2 - d_1 = k\lambda \ \Rightarrow \ \text{amplitude maximale}, \qquad \delta = (2k+1)\frac{\lambda}{2} \ \Rightarrow \ \text{amplitude minimale}
$$
:::

## Réflexion et écho

:::formule Écho (aller-retour)
$$
\boxed{d = \frac{v\,\Delta t}{2}}
$$

Exemple : $\Delta t = 2{,}0$ s dans l’air :
$$
d = \frac{340 \times 2{,}0}{2} = 340\ \text{m}
$$
:::

:::formule Réflexion
$$
\text{Angle d’incidence} = \text{angle de réflexion}
$$

| Surface | Effet de phase |
| --- | --- |
| Rigide (paroi) | inversion de phase ($\pi$) |
| Libre (surface d’eau) | pas d’inversion |
:::

:::remarque Étymologie utile : sonar et radar
Le **sonar** (Sound Navigation And Ranging) utilise des ultrasons réfléchis sous l’eau pour détecter les obstacles et le fond ; le **radar** utilise les ondes électromagnétiques. Dans les deux cas, la mesure du délai $\Delta t$ donne la distance : $d = v\Delta t/2$.
:::

## Superposition et ondes stationnaires

:::formule Principe de superposition
Le déplacement résultant en un point est la somme des déplacements des ondes individuelles :
$$
y = y_{1} + y_{2}
$$

| Déphasage | Effet |
| --- | --- |
| En phase ($\varphi = 0$) | renforcement : $A = A_1 + A_2$ |
| Opposé ($\varphi = \pi$) | extinction : $A = \vert A_1 - A_2\vert$ |
:::

:::formule Onde stationnaire
Deux ondes identiques en sens opposés :
- **Nœuds** : points fixes d’amplitude nulle ;
- **Ventre** : points d’amplitude maximale.

$$
\boxed{d_{\text{nœud-nœud}} = \frac{\lambda}{2}, \qquad
d_{\text{ventre-ventre}} = \frac{\lambda}{2}, \qquad
d_{\text{nœud-ventre}} = \frac{\lambda}{4}}
$$
:::

:::remarque Applications
- **Corde de guitare** : nœuds aux deux extrémités ; le premier mode ($f$ le plus grave) a un ventre au centre : $\lambda = 2L$.
- **Tuyau d’orgue** : un bout ouvert (ventre), l’autre fermé (nœud).
- **Figures de Chladni** : sur une plaque vibrante, le sable se regroupe sur les lignes nodales.
- **Ondes stationnaires dans les salles** : des zones de résonance peuvent amplifier ou atténuer le son selon la position — utile en acoustique de salle.
:::

:::formule Condition aux limites d’une corde
Corde de longueur $L$, fixée aux deux extrémités (nœuds) :
$$
L = n\,\frac{\lambda}{2}, \qquad
f_{n} = n\,\frac{v}{2L}, \qquad n = 1, 2, 3, \dots
$$

Le mode fondamental ($n = 1$) : $f_1 = v/2L$ ; les harmoniques sont des multiples entiers de $f_1$.
:::
