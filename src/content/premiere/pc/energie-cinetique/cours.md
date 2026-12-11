---
titre: P3. Énergie cinétique
accroche: Translation et rotation · Moment d’inertie · Théorème de l’énergie cinétique
series: L2, S1, S2, S3, S4, S5, STIDD
ordre: 3
duree: 40
demo: false
objectifs:
  - Translation et rotation
  - Moment d’inertie
  - Théorème de l’énergie cinétique
---

:::remarque À quoi ça sert au BAC ?
L’énergie cinétique relie la force à la vitesse : elle permet de répondre « quelle vitesse atteint le mobile ? » sans calculer le temps. Au BAC, on vous demande de calculer $E_c = \frac{1}{2} m v^2$, de connaître le moment d’inertie d’un disque ou d’une tige, puis d’appliquer le théorème de l’énergie cinétique ($W_{\text{total}} = \Delta E_c$). C’est le cœur des sujets de mécanique, seul ou associé à l’énergie potentielle.
:::

## Énergie cinétique en translation

:::definition Énergie cinétique
L’énergie cinétique $E_c$ d’un mobile de masse $m$ se déplaçant à la vitesse $v$ est l’énergie liée à son mouvement.
:::

:::formule Énergie cinétique d’un mobile en translation
$$
\boxed{E_{c} = \frac{1}{2} m \, v^{2}}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Énergie cinétique | $E_c$ | joule ($\mathrm{J}$) |
| Masse | $m$ | kilogramme ($\mathrm{kg}$) |
| Vitesse | $v$ | $\mathrm{m \cdot s^{-1}}$ |

- $E_c \geq 0$ toujours (carré de $v$) ;
- $E_c$ est une grandeur **scalaire** ;
- multiplier $v$ par 2 multiplie $E_c$ par 4.
:::

:::exemple Calcul d’une énergie cinétique
Une voiture de $1000\ \mathrm{kg}$ roule à $v = 20\ \mathrm{m \cdot s^{-1}}$ ($72\ \mathrm{km/h}$) :

$$
E_{c} = \frac{1}{2} m v^{2} = \frac{1}{2} \times 1000 \times 20^{2} = 200\,000\ \mathrm{J} = 200\ \mathrm{kJ}
$$

À $40\ \mathrm{m \cdot s^{-1}}$, $E_c$ devient $800\ \mathrm{kJ}$ : **quadruple** quand la vitesse double.
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier le facteur $\frac{1}{2}$ : $E_c = \frac{1}{2} m v^2$, pas $m v^2$.
2. Utiliser une vitesse en $\mathrm{km/h}$ au lieu de $\mathrm{m \cdot s^{-1}}$ ($20\ \mathrm{km/h} = 5{,}56\ \mathrm{m \cdot s^{-1}}$).
3. Écrire $E_c = \frac{1}{2} m v$ (le carré est indispensable).
4. Oublier l’unité : le résultat est en $\mathrm{J}$.
:::

## Moment d’inertie et énergie cinétique de rotation

:::definition Moment d’inertie
Le moment d’inertie $I$ d’un solide par rapport à un axe mesure sa **résistance à la mise en rotation**. Il dépend de la masse **et de sa répartition** par rapport à l’axe.
:::

:::formule Énergie cinétique de rotation
$$
\boxed{E_{c,\text{rot}} = \frac{1}{2} I \, \omega^{2}}
$$

- $I$ : moment d’inertie en $\mathrm{kg \cdot m^{2}}$ ;
- $\omega$ : vitesse angulaire en $\mathrm{rad \cdot s^{-1}}$.
:::

:::formule Moments d’inertie à connaître
| Solide | Axe | Moment d’inertie |
| --- | --- | --- |
| Tige fine de masse $m$, longueur $L$ | axe central perpendiculaire | $I = \dfrac{m L^{2}}{12}$ |
| Tige fine | extrémité | $I = \dfrac{m L^{2}}{3}$ |
| Disque (ou cylindre) de masse $m$, rayon $R$ | axe de symétrie | $I = \dfrac{m R^{2}}{2}$ |
| Sphère pleine de masse $m$, rayon $R$ | axe central | $I = \dfrac{2 m R^{2}}{5}$ |
| Masse ponctuelle $m$ | à distance $r$ | $I = m r^{2}$ |
:::

:::remarque Lien entre rotation et translation
Pour une roue qui roule **sans glisser** :

$$
v = r \, \omega
$$

L’énergie cinétique totale est alors $E_c = \frac{1}{2} m v^2 + \frac{1}{2} I \omega^2$ (translation + rotation).
:::

:::exemple Roue de vélo
Une roue assimilée à un disque de $m = 2\ \mathrm{kg}$, $R = 0{,}35\ \mathrm{m}$, tourne à $\omega = 20\ \mathrm{rad \cdot s^{-1}}$ :

$$
I = \frac{m R^{2}}{2} = \frac{2 \times 0{,}35^{2}}{2} = 0{,}1225\ \mathrm{kg \cdot m^{2}}
$$

$$
E_{c,\text{rot}} = \frac{1}{2} I \omega^{2} = \frac{1}{2} \times 0{,}1225 \times 400 = 24{,}5\ \mathrm{J}
$$
:::

## Le théorème de l’énergie cinétique

:::formule Théorème de l’énergie cinétique
$$
\boxed{W_{\text{total}} = \Delta E_{c} = E_{c,f} - E_{c,i} = \frac{1}{2} m \, v_{f}^{2} - \frac{1}{2} m \, v_{i}^{2}}
$$

Le travail de la **force totale** est égal à la variation d’énergie cinétique du mobile.
:::

:::methode Appliquer le théorème de l’énergie cinétique
1. Repérer le mobile et ses forces (pesanteur, frottements, traction…).
2. Calculer le travail de la force totale : $W_{\text{total}} = \sum W_i$.
3. Écrire $\Delta E_c = \frac{1}{2} m v_f^2 - \frac{1}{2} m v_i^2$.
4. Égaler, puis déterminer l’inconnue ($v_f$, $W$, $m$…).
5. Vérifier le signe : $W_{\text{total}} > 0 \Rightarrow v_f > v_i$ (accélération).
:::

:::exemple Une voiture qui freine
Voiture de $1000\ \mathrm{kg}$ passant de $30\ \mathrm{m \cdot s^{-1}}$ à $10\ \mathrm{m \cdot s^{-1}}$ :

$$
\Delta E_{c} = \frac{1}{2} \times 1000 \times (10^{2} - 30^{2}) = 500 \times (100 - 900) = -400\,000\ \mathrm{J}
$$

Le travail total des forces de freinage est $W_{\text{total}} = -400\ \mathrm{kJ}$ : l’énergie cinétique perdue est dissipée en chaleur dans les freins.
:::

:::piege Force totale et forces individuelles
Le théorème porte sur le travail de la **force totale** (résultante). Si on veut le travail d’une force seule (par ex. la traction), on utilise son travail directement : $W = F d \cos\theta$ — ou alors on isole cette force dans l’équation : $W_{\text{traction}} + W_{\text{frottements}} = \Delta E_c$.
:::

## Ce qu’il faut retenir

- Énergie cinétique en translation : $E_c = \frac{1}{2} m v^2$, en $\mathrm{J}$, toujours positive.
- Énergie cinétique de rotation : $E_{c,\text{rot}} = \frac{1}{2} I \omega^2$ avec $I$ en $\mathrm{kg \cdot m^2}$, $\omega$ en $\mathrm{rad \cdot s^{-1}}$.
- Moments d’inertie classiques : disque $I = mR^2/2$, tige centrale $I = mL^2/12$.
- Roue sans glissement : $v = r\omega$.
- Théorème de l’énergie cinétique : le travail de la force totale vaut $\Delta E_c$.
- Vérifier les unités : $[\mathrm{kg} \times \mathrm{m^2 \cdot s^{-2}}] = [\mathrm{J}]$ ✓.
