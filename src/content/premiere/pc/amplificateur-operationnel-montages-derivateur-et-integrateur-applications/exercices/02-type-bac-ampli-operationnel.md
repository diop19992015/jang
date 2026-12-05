---
titre: Sujet type BAC — Amplificateur opérationnel : régimes et montages
difficulte: 3
type: bac
annee: 2023
indices:
  - Écris les deux règles d’abord : I+ = I− = 0 et V+ = V−.
  - Calcule V_S = Av·Ve puis compare à ±E pour déterminer le régime.
  - Dérivateur : C en entrée, V_S = −R₂C·dVe/dt ; τ = RC en secondes.
---

## Énoncé

**Contexte.** Un amplificateur opérationnel est alimenté sous $+E = +15\\ \\mathrm{V}$ et $-E = -15\\ \\mathrm{V}$.

**Partie A — Montage inverseur** (4 points)

Un montage inverseur utilise $R_1 = 5{,}0\\ \\mathrm{k\\Omega}$ (entrée) et $R_2 = 100\\ \\mathrm{k\\Omega}$ (contre-réaction).

1. Citer les deux propriétés de l’amplificateur idéal. (1 pt)
2. Calculer le gain $A_v$ du montage. (1 pt)
3. Calculer la tension de sortie pour $V_e = 0{,}20\\ \\mathrm{V}$ et préciser le régime de fonctionnement. (1 pt)
4. Calculer la tension de sortie pour $V_e = 1{,}0\\ \\mathrm{V}$ et préciser le régime. (1 pt)

**Partie B — Montage non inverseur** (2 points)

5. Calculer le gain d’un montage non inverseur avec $R_1 = 10\\ \\mathrm{k\\Omega}$ et $R_2 = 90\\ \\mathrm{k\\Omega}$. (1 pt)
6. Quelle tension d’entrée fait-elle saturer ce montage (en valeur absolue) ? (1 pt)

**Partie C — Dérivateur** (3 points)

7. Un montage dérivateur utilise $R_2 = 20\\ \\mathrm{k\\Omega}$ et $C = 0{,}50\\ \\mathrm{\\mu F}$. Calculer sa constante de temps $\\tau$. (1 pt)
8. Calculer la tension de sortie si $dV_e/dt = 100\\ \\mathrm{V \\cdot s^{-1}}$. (1 pt)
9. Décrire le signal de sortie si l’entrée est une rampe de pente constante. (1 pt)

**Partie D — Application** (1 point)

10. Citer une application des montages dérivateur ou intégrateur dans un dispositif concret. (1 pt)

**Barème total : 10 points**

## Solution

**1. Propriétés de l’amplificateur idéal.**

- $I_+ = I_- = 0$ : aucun courant ne entre dans les bornes (impédance d’entrée infinie).
- $V_+ = V_-$ : en boucle fermée non saturée, la contre-réaction annule la tension différentielle d’entrée.

**2. Gain de l’inverseur.**

$$
A_v = -\frac{R_2}{R_1} = -\frac{100}{5{,}0} = -20
$$

Le gain est sans unité et négatif (inversion de phase).

**3. Sortie pour $V_e = 0{,}20\\ \\mathrm{V}$.**

$$
V_S = A_v V_e = -20 \times 0{,}20 = -4{,}0\ \mathrm{V}
$$

$|-4{,}0| < 15\\ \\mathrm{V}$ : régime **linéaire** ✓.

**4. Sortie pour $V_e = 1{,}0\\ \\mathrm{V}$.**

Calcul formel : $V_S = -20 \\times 1{,}0 = -20\\ \\mathrm{V}$, hors alimentation ($-E = -15\\ \\mathrm{V}$). La sortie **sature** :

$$
V_S = -15\ \mathrm{V} \quad (\text{régime saturé})
$$

Le montage ne travaille plus selon son gain : la sortie est « collée » à la borne négative d’alimentation.

**5. Gain du non inverseur.**

$$
A_v = 1 + \frac{R_2}{R_1} = 1 + \frac{90}{10} = 10
$$

**6. Seuil de saturation.**

La saturation survient quand $|A_v V_e| = E$ :

$$
|V_e|_{\text{max}} = \frac{E}{|A_v|} = \frac{15}{10} = 1{,}5\ \mathrm{V}
$$

Au-delà de $1{,}5\\ \\mathrm{V}$ (en valeur absolue), la sortie sature à $\\pm 15\\ \\mathrm{V}$.

**7. Constante de temps du dérivateur.**

$R_2 = 20\\ \\mathrm{k\\Omega} = 2 \\times 10^{4}\\ \\mathrm{\\Omega}$, $C = 0{,}50\\ \\mathrm{\\mu F} = 5 \\times 10^{-7}\\ \\mathrm{F}$ :

$$
\tau = R_2 C = 2 \times 10^{4} \times 5 \times 10^{-7} = 10^{-2}\ \mathrm{s} = 10\ \mathrm{ms}
$$

**8. Sortie du dérivateur.**

$$
V_S = -R_2 C \frac{dV_e}{dt} = -\tau \frac{dV_e}{dt} = -10^{-2} \times 100 = -1{,}0\ \mathrm{V}
$$

$|-1{,}0| < 15\\ \\mathrm{V}$ : régime linéaire ✓.

**9. Signal de sortie pour une rampe.**

La dérivée d’une rampe (pente constante) est une **constante** : la sortie est un **plateau** de tension $V_S = -\\tau \\times \\text{pente}$, de signe opposé à la pente. Dès que l’entrée s’arrête (pente nulle), la sortie retombe à 0.

**10. Application.**

Ex. : **détection de fronts** dans un circuit d’alarme : le dérivateur transforme un signal lent en pics nets à chaque variation brutale, permettant de déclencher une alerte (ex. détection d’une coupure de courant sur une installation solaire). (Autre réponse : l’intégrateur calcule l’aire d’un signal, utile pour mesurer l’énergie d’un impulsion.)

:::methode Ce que le correcteur attend
- Les deux règles de l’op-amp idéal citées avant tout calcul.
- Gains signés (−20, +10) et sans unité.
- Systématiquement : $V_S = A_vV_e$ **puis** comparaison à $\\pm E$.
- $\\tau = RC$ en secondes, conversions $\\mathrm{k\\Omega}$, $\\mathrm{\\mu F}$.
- Relation dérivée : sortie constante pour une entrée en rampe.
:::
