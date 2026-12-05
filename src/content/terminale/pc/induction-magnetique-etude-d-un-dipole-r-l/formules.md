## Flux et induction

:::formule Flux magnétique
$$
\Phi = \vec{B} \wedge \vec{S} = B\,S\cos\theta
$$

| Grandeur | Unité SI |
| --- | --- |
| $\Phi$ | weber (Wb) = T·m² |
| $B$ | T |
| $S$ | m² |

$\theta$ = angle entre $\vec{B}$ et la **normale** à la surface.
:::

:::formule Loi de Faraday
$$
\mathcal{E} = -\frac{\mathrm{d}\Phi}{\mathrm{d}t} \ (\text{une spire}), \qquad
\mathcal{E} = -N\,\frac{\mathrm{d}\Phi}{\mathrm{d}t} \ (\text{bobine à } N \text{ spires})
$$

Cas d’une surface rectangulaire de largeur $l$ déplacée de $\mathrm{d}x$ dans un champ uniforme :
$$
\mathcal{E} = -B\,l\,v
$$
:::

:::remarque Loi de Lenz en une phrase
Le courant induit crée un flux qui **s’oppose** à la variation du flux extérieur : flux qui augmente → flux induit inverse ; flux qui diminue → flux induit de même sens.
:::

## Auto-induction

:::formule Fem d’auto-induction et énergie
$$
\mathcal{E}_L = -L\,\frac{\mathrm{d}i}{\mathrm{d}t} \ (\text{V}), \qquad
W = \frac{1}{2}L i^{2} \ (\text{J})
$$

| Grandeur | Unité SI | Relations |
| --- | --- | --- |
| $L$ | henry (H) | $1 \ \text{H} = 1 \ \text{V·s·A}^{-1} = 1 \ \Omega\text{·s}$ |
| $i$ | A | |
| $\mathrm{d}i/\mathrm{d}t$ | A·s$^{-1}$ | |

Bobine longue : $L = \mu_0 n^{2} S \ell$ (avec $n$ en m$^{-1}$).
:::

## Circuit R-L

:::formule Établissement du courant
$$
\mathcal{E} - L\frac{\mathrm{d}i}{\mathrm{d}t} - Ri = 0
$$

$$
i(t) = \frac{\mathcal{E}}{R}\left(1 - e^{-t/\tau}\right), \qquad \tau = \frac{L}{R}
$$
:::

:::formule Tableau de valeurs utiles
| $t$ | $t/\tau$ | $i/i_{\infty}$ |
| --- | --- | --- |
| $\tau$ | 1 | 0,632 |
| $2\tau$ | 2 | 0,865 |
| $3\tau$ | 3 | 0,950 |
| $5\tau$ | 5 | 0,993 |
:::

:::formule Coupe-circuit, extinction
À l’ouverture, le courant ne peut pas s’annuler brutalement : la bobine maintient le courant pendant un temps $\tau$, ce qui provoque une **étincelle** au niveau des contacts. C’est le rôle des **extincteurs** (diode, arc) dans les circuits électromécaniques.
:::

:::remarque Énergie de la bobine
$$
W = \frac{1}{2}Li^{2}
$$

Exemple : $L = 0{,}5$ H avec $i = 4$ A :
$$
W = \frac{1}{2} \times 0{,}5 \times 16 = 4 \ \text{J}.
$$
Cette énergie est libérée à l’ouverture, d’où les arcs électriques dangereux.
:::

## Applications de l’induction

:::formule Transformateur
$$
\frac{U_1}{U_2} = \frac{N_1}{N_2}
\qquad
\text{idéal : } U_1 I_1 = U_2 I_2
$$

Relie deux bobines par un noyau fer : l’induction mutuelle transfère l’énergie sans contact électrique.
:::

| Dispositif | Principe |
| --- | --- |
| Transformateur | induction mutuelle, $U_1/U_2 = N_1/N_2$ |
| Antenne | variation de $\Phi$ → fem du signal |
| Relais | bobine + contacteur, commande à distance |
| Courants de Foucault | freinage sans contact, induction dans les solides |
| Bobine de filtrage | limite les variations rapides du courant |

:::remarque Transport d’énergie au Sénégal
Élever la tension ($U_2 \gg U_1$) réduit le courant pour une même puissance : les pertes $RI^2$ dans les lignes diminuent fortement. Le réseau de transport sénégalais utilise des postes haute tension (70 kV et 225 kV) avant la distribution basse tension (230/400 V) des postes de quartier.
:::
