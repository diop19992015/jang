---
titre: "P9. Amplificateur opérationnel : montages dérivateur et intégrateur ; applications"
accroche: Amplificateur idéal, régimes linéaire et saturé · Montages dérivateur et intégrateur
series: S1, S2, S3, S4, S5
ordre: 20
duree: 60
demo: false
objectifs:
  - Amplificateur idéal, régimes linéaire et saturé
  - Montages dérivateur et intégrateur
---

## L’essentiel du chapitre

:::formule Amplificateur idéal — les deux règles
$$
I_+ = I_- = 0 \qquad V_+ = V_- \ (\text{boucle fermée, régime linéaire})
$$

Sortie bornée : $-E < V_S < +E$ (linéaire) ; sinon $V_S = \\pm E$ (**saturation**).
:::

:::formule Montages amplificateurs
| Montage | Entrée | Gain $A_v = V_S/V_e$ |
| --- | --- | --- |
| Inverseur | sur $E_-$ | $A_v = -\\dfrac{R_2}{R_1}$ |
| Non inverseur | sur $E_+$ | $A_v = 1 + \\dfrac{R_2}{R_1}$ |
:::

:::formule Montages dérivateur et intégrateur
$$
\text{Dérivateur (C à l'entrée)} : V_S = -R_2 C \frac{dV_e}{dt}
$$

$$
\text{Intégrateur (C en contre-réaction)} : V_S = -\frac{1}{R_1 C}\int V_e\, dt
$$

Constante de temps : $\\tau = R C$ (en $\\mathrm{s}$).
:::

:::formule Vérification du régime
$$
V_S = A_v \cdot V_e \ ; \ |V_S| \leq E \Rightarrow \text{linéaire} \ ; \ \text{sinon } V_S = \pm E
$$
:::

## Méthode express

1. Repérer le montage : entrée sur $E_-$ (inverseur, gain négatif) ou $E_+$ (non inverseur).
2. Appliquer : $-R_2/R_1$ ou $1 + R_2/R_1$ (gains sans unité).
3. Calculer $V_S = A_vV_e$ et comparer à $\\pm E$ : sinon saturation.
4. C à l’entrée → dérivateur ; C en contre-réaction → intégrateur ; $\\tau = RC$.
5. Résoudre les nœuds avec $I_+ = I_- = 0$ et $V_+ = V_-$.

:::erreur Les erreurs qui coûtent des points
1. Utiliser une formule de gain pendant la saturation.
2. Oublier le signe négatif de l’inverseur.
3. Confondre dérivateur (C en entrée) et intégrateur (C en réaction).
4. Comparer $V_S$ aux alimentations sans les connaître : toujours vérifier.
5. Donner un gain en volts : le gain est un rapport sans dimension.
:::

## Vocabulaire

- **Amplificateur opérationnel** : composant à $E_+$, $E_-$, $S$.
- **Boucle fermée** : contre-réaction par $R_2$ (régime stable).
- **Règle des potentiels** : $V_+ = V_-$ (op-amp idéal).
- **Gain $A_v$** : rapport $V_S/V_e$, sans unité.
- **Saturation** : sortie collée à $+E$ ou $-E$.
- **Dérivateur** : sortie ∝ dérivée du signal.
- **Intégrateur** : sortie ∝ intégrale du signal.
- **Constante de temps $\\tau = RC$** : échelle de temps du montage.
