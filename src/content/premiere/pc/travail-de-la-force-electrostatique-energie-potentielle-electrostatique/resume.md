---
titre: P6. Travail de la force électrostatique. Énergie potentielle électrostatique
accroche: Potentiel et différence de potentiel · Énergie potentielle électrostatique · L’électronvolt
series: S1, S2, S3, S4, S5
ordre: 17
duree: 50
demo: false
objectifs:
  - Potentiel et différence de potentiel
  - Énergie potentielle électrostatique
  - L’électronvolt
---

## L’essentiel du chapitre

:::formule Travail de la force électrostatique (champ uniforme)
$$
W_{A \rightarrow B} = q_0 E x \cos\theta
$$

$W$ en $\\mathrm{J}$, $q_0$ en $\\mathrm{C}$, $E$ en $\\mathrm{V \\cdot m^{-1}}$, $x$ en $\\mathrm{m}$. Force motrice → $W > 0$ ; force résistante → $W < 0$.
:::

:::formule Potentiel et tension
$$
U_{AB} = V_A - V_B = \frac{W_{A \rightarrow B}}{q_0} \qquad W_{A \rightarrow B} = q_0 U_{AB}
$$

| Grandeur | Unité SI |
| --- | --- |
| $V$, $U$ | $\\mathrm{V}$ (volt) |
| $W$ | $\\mathrm{J}$ |
| $q_0$ | $\\mathrm{C}$ |

$1\\ \\mathrm{V} = 1\\ \\mathrm{J \\cdot C^{-1}}$.
:::

:::formule Énergie potentielle électrostatique
$$
E_p = q_0 V \qquad W_{A \rightarrow B} = E_{p,A} - E_{p,B}
$$

Force conservative → le travail ne dépend que des points A et B, pas du chemin.
:::

:::formule Conservation de l’énergie
$$
q_0 V_A + \frac{1}{2}m_0v_A^{2} = q_0 V_B + \frac{1}{2}m_0v_B^{2}
$$

Électron parti du repos : $eU = \\frac{1}{2}m_ev^2 \\Rightarrow v = \\sqrt{2eU/m_e}$.
:::

:::formule Électronvolt
$$
1\ \mathrm{eV} = 1{,}6 \times 10^{-19}\ \mathrm{J}
$$

Charge $n \\cdot e$ sous $U$ volts → énergie $= nU\\ \\mathrm{eV}$ (conversion directe).
:::

## Méthode express

1. Champ uniforme : $F = q_0E$, puis $W = Fx\\cos\\theta$.
2. Passer au potentiel : $U_{AB} = W/q_0$ ; vérifier le signe de la charge.
3. Énergie potentielle : $E_p = q_0V$ ; travail = différence d’énergie potentielle.
4. Problème de vitesse : conservation $q_0V_A + \\frac{1}{2}m_0v_A^2 = q_0V_B + \\frac{1}{2}m_0v_B^2$.
5. Convertir en eV : diviser par $1{,}6 \\times 10^{-19}$ (ou $nU$ eV directement).

:::erreur Les erreurs qui coûtent des points
1. Oublier le signe de la charge dans $W = q_0U_{AB}$ (un électron : $q_0 = -e$).
2. Écrire $U = W \\cdot q_0$ au lieu de $U = W/q_0$.
3. Mélanger volts et volts par mètre ($U$ vs $E$).
4. Laisser l’énergie en $\\mathrm{J}$ quand l’énoncé demande des $\\mathrm{eV}$.
5. Oublier $\\cos\\theta$ quand déplacement et force ne sont pas parallèles.
:::

## Vocabulaire

- **Travail $W$** : énergie échangée par une force ($\\mathrm{J}$).
- **Potentiel $V$** : énergie potentielle par unité de charge ($\\mathrm{V}$).
- **Différence de potentiel $U_{AB}$** : $V_A - V_B$.
- **Force conservative** : travail indépendant du chemin (électrostatique).
- **Électronvolt ($\\mathrm{eV}$)** : énergie d’une charge $e$ sous $1\\ \\mathrm{V}$.
- **$1\\ \\mathrm{V}$** : $1\\ \\mathrm{J}$ par coulomb.
- **Accélération de particules** : $eU = \\Delta E_c$.
