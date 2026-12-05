## Énergies potentielles

:::formule Énergie potentielle de pesanteur
$$
E_p = m \cdot g \cdot h
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Masse | $m$ | $\\mathrm{kg}$ |
| Pesanteur | $g$ | $\\mathrm{m \\cdot s^{-2}} \\approx 9{,}8$ |
| Hauteur (algébrique) | $h$ | $\\mathrm{m}$ |
| Énergie | $E_p$ | $\\mathrm{J}$ |
:::

:::formule Énergie potentielle élastique
$$
E_{pe} = \frac{1}{2} k x^{2}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Raideur | $k$ | $\\mathrm{N \\cdot m^{-1}}$ |
| Déformation | $x$ | $\\mathrm{m}$ |
| Énergie | $E_{pe}$ | $\\mathrm{J}$ |
:::

:::remarque Repères de calcul rapide
- $m = 1\\ \\mathrm{kg}$, $h = 1\\ \\mathrm{m}$ : $E_p = 9{,}8\\ \\mathrm{J}$.
- $k = 100\\ \\mathrm{N \\cdot m^{-1}}$, $x = 0{,}2\\ \\mathrm{m}$ : $E_{pe} = \\frac{1}{2} \\times 100 \\times 0{,}04 = 2{,}0\\ \\mathrm{J}$.
- $E_p$ peut être **négatif** si $h < 0$ (sous le niveau choisi) : normal, seul $\\Delta E_p$ compte.
:::

## Énergie cinétique et mécanique

:::formule Énergie cinétique
$$
E_c = \frac{1}{2} m v^{2}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Masse | $m$ | $\\mathrm{kg}$ |
| Vitesse | $v$ | $\\mathrm{m \\cdot s^{-1}}$ |
| Énergie | $E_c$ | $\\mathrm{J}$ |
:::

:::formule Énergie mécanique
$$
E_m = E_c + E_p = \frac{1}{2}mv^{2} + mgh
$$

Conversion utile : $1\\ \\mathrm{km \\cdot h^{-1}} = \\frac{1}{3{,}6}\\ \\mathrm{m \\cdot s^{-1}}$.
:::

## Conservation et dégradation

:::formule Principe de conservation (sans frottement)
$$
\frac{1}{2}mv_1^{2} + mgh_1 = \frac{1}{2}mv_2^{2} + mgh_2 = E_m = \text{constante}
$$

Cas particuliers :
- Chute libre sans $v_0$ : $v = \\sqrt{2gh}$.
- Lancement vertical : $h_{max} = \\dfrac{v_0^{2}}{2g}$ (indépendant de la masse).
- Ressort seul : $\\frac{1}{2}kx_0^{2} = \\frac{1}{2}mv^{2} \\Rightarrow v = x_0\\sqrt{\\dfrac{k}{m}}$.
:::

:::formule Avec frottements
$$
E_{m,1} = E_{m,2} + W_{\text{frottements}}
$$

$W_{\\text{frottements}}$ : énergie dissipée en chaleur (énergie interne), en $\\mathrm{J}$.
:::

:::formule Rendement
$$
\eta = \frac{E_{\text{utile}}}{E_{\text{fournie}}} \times 100\ \mathrm{\%}
$$

Ex. : $80\\ \\mathrm{J}$ utiles pour $100\\ \\mathrm{J}$ fournies → $\\eta = 80\\ \\mathrm{\\%}$ ; $20\\ \\mathrm{J}$ perdues en frottements.
:::

:::remarque Contrôle rapide
- Unités : tout en SI avant calcul ($\\mathrm{m}$, $\\mathrm{kg}$, $\\mathrm{m \\cdot s^{-1}}$, $\\mathrm{N \\cdot m^{-1}}$).
- L’énergie mécanique **ne diminue pas** d’elle-même : ce sont les frottements qui la dégradent.
- Vérification type : en haut $E_m = mgh$ ; en bas $E_m = \\frac{1}{2}mv^2$ : les deux doivent être égaux.
- Un objet lancé vers le haut ralentit : $E_c \\to E_p$ ; en redescendant : $E_p \\to E_c$.
:::
