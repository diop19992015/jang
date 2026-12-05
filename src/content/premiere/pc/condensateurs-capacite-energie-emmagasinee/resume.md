---
titre: "P8. Condensateurs : capacité, énergie emmagasinée"
accroche: Charge et décharge · Capacité · Énergie emmagasinée
series: S1, S2, S3, S4, S5
ordre: 19
duree: 40
demo: false
objectifs:
  - Charge et décharge
  - Capacité
  - Énergie emmagasinée
---

## L’essentiel du chapitre

:::formule Capacité
$$
C = \frac{Q}{U} \qquad Q = CU
$$

| Grandeur | Unité SI |
| --- | --- |
| $C$ | $\\mathrm{F}$ (farad) = $\\mathrm{C \\cdot V^{-1}}$ |
| $Q$ | $\\mathrm{C}$ |
| $U$ | $\\mathrm{V}$ |

$1\\ \\mathrm{\\mu F} = 10^{-6}\\ \\mathrm{F}$, $1\\ \\mathrm{nF} = 10^{-9}\\ \\mathrm{F}$, $1\\ \\mathrm{pF} = 10^{-12}\\ \\mathrm{F}$.
:::

:::formule Charge et décharge : constante de temps
$$
\tau = R C \qquad (\mathrm{s})
$$

- Charge : $Q(t) = Q_{\\text{max}}(1 - e^{-t/\\tau})$ ; après $\\tau$ : 63 % ; après $5\\tau$ : quasi complète.
- Décharge : $Q(t) = Q_{\\text{max}}e^{-t/\\tau}$ ; après $\\tau$ : 37 % restants.
- Régime permanent : $I = 0$.
:::

:::formule Énergie emmagasinée
$$
E = \frac{1}{2} C U^{2} = \frac{Q^{2}}{2C} = \frac{1}{2} Q U
$$

$E$ en $\\mathrm{J}$ ; $C$ en $\\mathrm{F}$ ; $U$ en $\\mathrm{V}$.
:::

:::formule Condensateur plan
$$
C = \varepsilon_0 \frac{S}{d} \qquad \varepsilon_0 = 8{,}85 \times 10^{-12}\ \mathrm{F \cdot m^{-1}}
$$

$S$ en $\\mathrm{m^{2}}$, $d$ en $\\mathrm{m}$ ; avec diélectrique : $C$ multiplié par $\\varepsilon_r$.
:::

## Méthode express

1. Convertir : $\\mathrm{\\mu F} \\to \\mathrm{F}$, $\\mathrm{k\\Omega} \\to \\mathrm{\\Omega}$, $\\mathrm{ms} \\to \\mathrm{s}$.
2. Capacité : $C = Q/U$ ; charge : $Q = CU$ ; tension : $U = Q/C$.
3. Énergie : $E = \\frac{1}{2}CU^2$.
4. Temps de charge : $\\tau = RC$ ; durée totale $\\approx 5\\tau$.
5. Courbes : charge croissante décroissante, décharge exponentielle.

:::erreur Les erreurs qui coûtent des points
1. Oublier le $\\frac{1}{2}$ dans $E = \\frac{1}{2}CU^2$.
2. Tracer une décharge rectiligne (faux : exponentielle).
3. Laisser $C$ en $\\mathrm{\\mu F}$ ou $R$ en $\\mathrm{k\\Omega}$ dans $\\tau = RC$ sans convertir.
4. Dire que le condensateur consomme du courant une fois chargé ($I \\ne 0$ en permanent).
5. Confondre capacité ($\\mathrm{F}$) et charge ($\\mathrm{C}$).
:::

## Vocabulaire

- **Condensateur** : deux armatures isolées qui stockent des charges.
- **Capacité $C$** : charge par volt ($\\mathrm{F}$).
- **Charge / décharge** : croissance / décroissance exponentielle.
- **Constante de temps $\\tau = RC$** : temps caractéristique.
- **Régime permanent** : état stabilisé ($I = 0$ pour le condensateur).
- **Énergie emmagasinée** : $\\frac{1}{2}CU^2$.
- **Condensateur plan** : $C = \\varepsilon_0S/d$.
- **Diélectrique** : isolant qui augmente $C$ (facteur $\\varepsilon_r$).
