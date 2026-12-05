## Débit de charges

:::formule Intensité
$$
I = \frac{q}{t}
$$

- $I$ : intensité en ampères ($\mathrm{A}$)
- $q$ : quantité de charge en coulombs ($\mathrm{C}$)
- $t$ : durée en secondes ($\mathrm{s}$)
:::

:::formule Formules déduites
$$
q = I \cdot t \qquad \qquad t = \frac{q}{I}
$$

Exemple : $I = 0{,}5\ \mathrm{A}$ pendant $t = 120\ \mathrm{s} \Rightarrow q = 60\ \mathrm{C}$.
:::

:::remarque Repères d’intensité
| Grandeur | Valeur | Exemple |
| --- | --- | --- |
| $1\ \mathrm{A}$ | $1\ \mathrm{C/s}$ | unité de référence |
| $0{,}3\ \mathrm{A}$ | $300\ \mathrm{mA}$ | lampe de poche |
| $5\ \mathrm{A}$ | $5000\ \mathrm{mA}$ | fer à repasser |
| $1\ \mathrm{mA}$ | $10^{-3}\ \mathrm{A}$ | circuit électronique |
:::

## Mesure : l’ampèremètre

:::formule Branchement de l’ampèremètre
| Règle | Détail |
| --- | --- |
| Position | **en série** (tout le courant le traverse) |
| Symbole | A dans un cercle |
| Calibre | valeur max **> valeur attendue** |
| Bornes | négative commune + borne de calibre |
| Erreur grave | en dérivation → **court-circuit** |
:::

:::formule Incertitudes des calibres
| Calibre | Incertitude absolue $U(I)$ |
| --- | --- |
| $0 \sim 0{,}6\ \mathrm{A}$ | $\pm 0{,}02\ \mathrm{A}$ |
| $0 \sim 5\ \mathrm{A}$ | $\pm 0{,}1\ \mathrm{A}$ |
:::

:::formule Écriture d’une mesure
$$
I = (0{,}32 \pm 0{,}02)\ \mathrm{A}
$$

Incertitude relative :

$$
\frac{U(I)}{I} \times 100\ \mathrm{\%} = \frac{0{,}02}{0{,}32} \times 100 \approx 6\ \mathrm{\%}
$$
:::

:::remarque Choisir le bon calibre
On choisit le calibre qui donne la **plus petite incertitude relative**, à condition de ne pas le dépasser. Le calibre $0{,}6\ \mathrm{A}$ est plus précis pour $0{,}32\ \mathrm{A}$ ; si l’on attend $2\ \mathrm{A}$, il faut le calibre $5\ \mathrm{A}$.
:::

## Loi des nœuds

:::formule Conservation du courant
$$
\sum I_{\text{entrantes}} = \sum I_{\text{sortantes}}
$$

- Nœud simple avec deux branches : $I = I_1 + I_2$.
- En **série** : $I = I_1 = I_2$ (le courant est le même partout).
:::

:::formule Tableau de contrôle
| Situation | Relation | Exemple numérique |
| --- | --- | --- |
| Deux branches en dérivation | $I = I_1 + I_2$ | $0{,}6 + 0{,}9 = 1{,}5\ \mathrm{A}$ |
| Trois branches | $I = I_1 + I_2 + I_3$ | $0{,}5 + 0{,}3 + 0{,}2 = 1\ \mathrm{A}$ |
| Deux dipôles en série | $I = I_1 = I_2$ | $I = 0{,}4\ \mathrm{A}$ partout |
:::

:::remarque Pourquoi ça marche
Les électrons ne sont pas consommés dans les dipôles : ce qui entre en un nœud en ressort obligatoirement. La loi des nœuds n’est autre que la **conservation de la charge** — exactement le même principe que le bilan d’eau d’un réseau d’irrigation.
:::

## Conversions utiles

| Grandeur | Unité | Repère |
| --- | --- | --- |
| Intensité | ampère ($\mathrm{A}$) | $1\ \mathrm{A} = 1000\ \mathrm{mA} = 10^{6}\ \mathrm{\mu A}$ |
| Charge | coulomb ($\mathrm{C}$) | $1\ \mathrm{C} = 1\ \mathrm{A \cdot s}$ |
| Durée | seconde ($\mathrm{s}$) | $1\ \mathrm{min} = 60\ \mathrm{s}$, $1\ \mathrm{h} = 3600\ \mathrm{s}$ |

:::remarque Contrôle d’unité
$[I] = [\mathrm{C}]/[\mathrm{s}] = \mathrm{A}$ : si ton résultat n’est pas en ampères, vérifie la durée (minutes → secondes) et la puissance de 10. Un courant domestique n’excède pas la dizaine d’ampères : $I = 2000\ \mathrm{A}$ pour une lampe signale une erreur.
:::
