---
titre: Amplificateur opérationnel : gains et régimes
difficulte: 1
type: entrainement
indices:
  - Inverseur : Av = −R2/R1 ; non inverseur : Av = 1 + R2/R1.
  - Vérifie toujours que |V_S| < E : sinon la sortie sature à ±E.
  - C à l’entrée = dérivateur ; C en contre-réaction = intégrateur ; τ = RC.
---

## Énoncé

On considère un amplificateur opérationnel alimenté sous $\\pm 12\\ \\mathrm{V}$.

1. Citer les deux propriétés de l’amplificateur idéal en boucle fermée.
2. Un montage **inverseur** a $R_1 = 10\\ \\mathrm{k\\Omega}$ et $R_2 = 47\\ \\mathrm{k\\Omega}$. Calculer son gain.
3. Calculer la tension de sortie pour $V_e = 0{,}50\\ \\mathrm{V}$ et préciser le régime.
4. Recalculer la tension de sortie pour $V_e = 3{,}0\\ \\mathrm{V}$ : quel régime obtient-on ?
5. Un montage **non inverseur** a $R_1 = 20\\ \\mathrm{k\\Omega}$ et $R_2 = 60\\ \\mathrm{k\\Omega}$. Calculer son gain puis $V_S$ pour $V_e = 0{,}20\\ \\mathrm{V}$.
6. Que vaut le gain d’un montage suiveur ($R_1$ ouvert, $R_2$ nul) ?
7. Un montage dérivateur a $R_2 = 10\\ \\mathrm{k\\Omega}$ et $C = 1\\ \\mathrm{\\mu F}$. Calculer sa constante de temps.
8. Pour quel rapport $dV_e/dt$ la sortie du dérivateur de la question 7 vaut-elle $-0{,}50\\ \\mathrm{V}$ ?

## Solution

**1. Propriétés de l’amplificateur idéal.**

En boucle fermée non saturé : $I_+ = I_- = 0$ (aucun courant d’entrée) et $V_+ = V_-$ (règle des potentiels). La sortie reste bornée par les alimentations $\\pm E$.

**2. Gain de l’inverseur.**

$$
A_v = -\frac{R_2}{R_1} = -\frac{47}{10} = -4{,}7
$$

Le gain est **sans unité** et **négatif** : le signal de sortie est inversé.

**3. Sortie pour $V_e = 0{,}50\\ \\mathrm{V}$.**

$$
V_S = A_v \times V_e = -4{,}7 \times 0{,}50 = -2{,}35\ \mathrm{V}
$$

$|-2{,}35| < 12\\ \\mathrm{V}$ : régime **linéaire** ✓.

**4. Sortie pour $V_e = 3{,}0\\ \\mathrm{V}$.**

Calcul formel : $V_S = -4{,}7 \\times 3{,}0 = -14{,}1\\ \\mathrm{V}$, ce qui dépasse l’alimentation $-12\\ \\mathrm{V}$. La sortie **sature** :

$$
V_S = -12\ \mathrm{V} \quad (\text{régime saturé})
$$

Les formules de gain ne décrivent plus le montage dans ce régime.

**5. Non inverseur.**

$$
A_v = 1 + \frac{R_2}{R_1} = 1 + \frac{60}{20} = 4
$$

$$
V_S = 4 \times 0{,}20 = 0{,}80\ \mathrm{V}
$$

$|0{,}80| < 12\\ \\mathrm{V}$ : régime **linéaire** ✓.

**6. Montage suiveur.**

Avec $R_2 = 0$ (sortie reliée à $E_-$) : $A_v = 1 + 0/R_1 = 1$ : $V_S = V_e$. C’est un **suiveur** (impédance de sortie faible, pas d’amplification) : il sert d’étage d’adaptation.

**7. Constante de temps du dérivateur.**

$R_2 = 10\\ \\mathrm{k\\Omega} = 10^{4}\\ \\mathrm{\\Omega}$, $C = 1\\ \\mathrm{\\mu F} = 10^{-6}\\ \\mathrm{F}$ :

$$
\tau = R_2 C = 10^{4} \times 10^{-6} = 10^{-2}\ \mathrm{s} = 10\ \mathrm{ms}
$$

**8. Pente d’entrée pour $V_S = -0{,}50\\ \\mathrm{V}$.**

$$
V_S = -R_2 C \frac{dV_e}{dt} \Rightarrow \frac{dV_e}{dt} = -\frac{V_S}{R_2 C} = -\frac{-0{,}50}{10^{-2}} = 50\ \mathrm{V \cdot s^{-1}}
$$

Il faut une pente d’entrée de $50\\ \\mathrm{V \\cdot s^{-1}}$ (signal variant de $50\\ \\mathrm{V}$ par seconde).
