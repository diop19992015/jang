---
titre: Gains des montages d’amplificateur opérationnel
difficulte: 1
type: entrainement
indices:
  - Identifie d’abord le montage : signal sur E− = inverseur, sur E+ = non inverseur.
  - Inverseur : G = −Rf/R1 ; non inverseur : G = 1 + Rf/R1 ; suiveur : G = 1.
  - Vérifie après calcul que |Us| reste inférieur à la tension d’alimentation.
---

## Énoncé

**Partie A. Reconnaissance des montages**

1. Citer les trois bornes utiles d’un amplificateur opérationnel.
2. Donner les deux hypothèses de travail utilisées en régime linéaire.
3. Quel montage a un gain $G = -R_f/R_1$ ? Lequel a $G = 1 + R_f/R_1$ ? Et quel est le gain du suiveur ?

**Partie B. Montage inverseur**

4. $R_1 = 10\ \mathrm{k\Omega}$, $R_f = 33\ \mathrm{k\Omega}$. Calculer le gain.
5. $U_e = 0{,}5\ \mathrm{V}$ dans ce montage. Calculer $U_s$.
6. Que signifie le signe de la sortie ?

**Partie C. Montage non inverseur**

7. $R_1 = 2\ \mathrm{k\Omega}$, $R_f = 18\ \mathrm{k\Omega}$. Calculer le gain.
8. $U_e = 0{,}3\ \mathrm{V}$. Calculer $U_s$.
9. L’op-amp est alimenté en $\pm 10\ \mathrm{V}$. Ce montage est-il en régime linéaire ? Justifier.

**Partie D. Suiveur et saturation**

10. Dans un suiveur, $U_e = 1{,}8\ \mathrm{V}$. Quelle est la tension de sortie ? À quoi sert ce montage ?
11. Un montage inverseur a $G = -20$ et $U_e = 2\ \mathrm{V}$ avec une alimentation de $\pm 9\ \mathrm{V}$. Calculer $U_s$ théorique puis dire ce qui se passe réellement.

## Solution

**1. Les bornes.**

L’amplificateur opérationnel a trois bornes utiles : l’entrée **non inverteuse** ($E+$), l’entrée **inverteuse** ($E-$) et la **sortie** ($S$). Il est alimenté par deux tensions ($+V$ et $-V$).

**2. Les hypothèses.**

- Hypothèse A : l’intensité aux entrées est nulle, $I_+ = I_- = 0\ \mathrm{A}$.
- Hypothèse B (avec rétroaction négative) : les deux entrées sont au même potentiel, $U_+ = U_-$.

**3. Les trois gains.**

- $G = -R_f/R_1$ : montage **inverseur**.
- $G = 1 + R_f/R_1$ : montage **non inverseur**.
- Suiveur : $G = 1$, soit $U_s = U_e$.

**4. Gain inverseur.**

$$
G = -\frac{R_f}{R_1} = -\frac{33\ \mathrm{k\Omega}}{10\ \mathrm{k\Omega}} = -3{,}3
$$

Le gain est $G = -3{,}3$ (sans unité).

**5. Sortie du montage inverseur.**

$$
U_s = G \cdot U_e = -3{,}3 \times 0{,}5 = -1{,}65\ \mathrm{V}
$$

La tension de sortie est $U_s = -1{,}65\ \mathrm{V}$.

**6. Signification du signe.**

Le signe **négatif** signifie que la sortie est en **opposition de phase** avec l’entrée : quand l’entrée monte, la sortie descend. C’est l’inversion du signal, pas une erreur : le module $1{,}65\ \mathrm{V}$ est bien l’amplification de $0{,}5\ \mathrm{V}$ par $3{,}3$.

**7. Gain non inverseur.**

$$
G = 1 + \frac{R_f}{R_1} = 1 + \frac{18\ \mathrm{k\Omega}}{2\ \mathrm{k\Omega}} = 1 + 9 = 10
$$

Le gain est $G = 10$ (positif : sortie en phase).

**8. Sortie.**

$$
U_s = G \cdot U_e = 10 \times 0{,}3 = 3\ \mathrm{V}
$$

La tension de sortie est $U_s = 3\ \mathrm{V}$.

**9. Régime linéaire ?**

Oui : $|U_s| = 3\ \mathrm{V} \le 10\ \mathrm{V}$, l’alimentation n’est pas dépassée, l’op-amp fonctionne en régime linéaire (pas de saturation).

**10. Suiveur.**

$$
U_s = U_e = 1{,}8\ \mathrm{V}
$$

La sortie reproduit exactement l’entrée. Le suiveur sert d’**isolement** : il transmet la tension sans la modifier tout en délivrant un courant de sortie suffisant pour alimenter un récepteur (le capteur d’origine n’est pas « chargé »).

**11. Saturation.**

Théoriquement :

$$
U_s = G \cdot U_e = -20 \times 2 = -40\ \mathrm{V}
$$

Mais l’alimentation est $\pm 9\ \mathrm{V}$ : $|-40\ \mathrm{V}| > 9\ \mathrm{V}$. L’op-amp **sature** : la sortie vaut en réalité $U_s = -9\ \mathrm{V}$ (valeur limitée par l’alimentation), et le signal est coupé (distorsion).

:::remarque Contrôle des résultats
Les gains obtenus ($-3{,}3$, $10$, $1$) sont typiques : inverseur négatif, non inverseur $\geq 1$, suiveur $= 1$. Vérifie toujours que la sortie calculée reste sous l’alimentation : $1{,}65\ \mathrm{V}$, $3\ \mathrm{V}$ et $1{,}8\ \mathrm{V}$ le sont ✓.
:::
