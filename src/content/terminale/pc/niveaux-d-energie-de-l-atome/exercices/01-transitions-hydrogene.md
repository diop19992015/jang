---
titre: Niveaux de l’hydrogène : calculs de transitions
difficulte: 1
type: entrainement
indices:
  - Utilise $E_n = -13{,}6/n^2$ eV pour chaque niveau.
  - $\Delta E$ doit être positif : prends $E_{\text{haut}} - E_{\text{bas}}$.
  - Pour la longueur d’onde, utilise $\lambda = 1240/\Delta E$ en nm.
---

## Énoncé

On considère l’atome d’hydrogène, dont les niveaux d’énergie sont donnés par $E_n = -13{,}6/n^2$ eV.

1. Calculer les énergies des niveaux $n = 1$, $n = 2$ et $n = 3$.
2. Calculer l’énergie nécessaire pour ioniser l’atome depuis son état fondamental.
3. Calculer l’énergie du photon émis lors de la transition $n = 3 \to n = 2$.
4. Calculer sa longueur d’onde et préciser le domaine spectral auquel elle appartient.
5. Calculer l’énergie du photon absorbé lors de la transition $n = 1 \to n = 4$, puis sa longueur d’onde.

## Solution

**1. Énergies des niveaux.**

$$
E_1 = -\frac{13{,}6}{1^{2}} = -13{,}6\ \text{eV}
$$
$$
E_2 = -\frac{13{,}6}{2^{2}} = -\frac{13{,}6}{4} = -3{,}40\ \text{eV}
$$
$$
E_3 = -\frac{13{,}6}{3^{2}} = -\frac{13{,}6}{9} = -1{,}51\ \text{eV}
$$

Les énergies sont négatives : l’électron est **lié** au noyau ; elles augmentent (deviennent moins négatives) avec $n$.

**2. Énergie d’ionisation.**

L’ionisation correspond à amener l’électron du fondamental ($n = 1$) au niveau infini ($E_\infty = 0$) :
$$
\Delta E = E_\infty - E_1 = 0 - (-13{,}6) = 13{,}6\ \text{eV}
$$

Il faut fournir **13,6 eV** (soit $2{,}18 \times 10^{-18}$ J) pour arracher l’électron de l’hydrogène.

**3. Émission $n = 3 \to n = 2$.**

$$
\Delta E = E_3 - E_2 = -1{,}51 - (-3{,}40) = 1{,}89\ \text{eV}
$$

L’atome émet un photon de **1,89 eV**, soit $1{,}89 \times 1{,}60 \times 10^{-19} = 3{,}0 \times 10^{-19}$ J.

**4. Longueur d’onde.**

$$
\lambda = \frac{1240}{\Delta E\ (\text{eV})} = \frac{1240}{1{,}89} = 656\ \text{nm}
$$

656 nm appartient au **spectre visible** (rouge) : c’est la raie $H_\alpha$ de la série de Balmer, qui donne leur couleur rouge à de nombreuses nébuleuses.

**5. Absorption $n = 1 \to n = 4$.**

$$
\Delta E = E_4 - E_1, \qquad E_4 = -\frac{13{,}6}{16} = -0{,}85\ \text{eV}
$$
$$
\Delta E = -0{,}85 - (-13{,}6) = 12{,}75\ \text{eV} \approx 12{,}8\ \text{eV}
$$
$$
\lambda = \frac{1240}{12{,}75} = 97{,}3\ \text{nm}
$$

Le photon absorbé a 12,75 eV et une longueur d’onde de 97 nm : il appartient à l’**ultraviolet** (raie de la série de Lyman). L’atome passe alors dans l’état excité $n = 4$.

:::remarque Contrôle
La transition $1 \to 4$ exige bien plus d’énergie que $3 \to 2$ (12,8 contre 1,89 eV) : elle produit donc un photon de longueur d’onde beaucoup plus courte (UV plutôt que rouge). Les résultats sont cohérents.
:::
