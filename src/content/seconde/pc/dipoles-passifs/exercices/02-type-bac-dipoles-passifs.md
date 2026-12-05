---
titre: Sujet type BAC — Dipôles passifs, loi d’Ohm et association de résistors
difficulte: 3
type: bac
annee: 2023
indices:
  - Traite le circuit bloc par bloc : d’abord la dérivation, puis la série.
  - Convertis kΩ en Ω et mA en A avant toute application de la loi d’Ohm.
  - Vérifie chaque résultat : Réq série > Ri, Réq dérivation < Ri, U totale = somme des U.
---

## Énoncé

**Contexte.** Le circuit ci-après comprend une pile de tension $U = 12\ \mathrm{V}$ (idéale), un résistor $R_1 = 200\ \Omega$ en série avec un bloc de deux résistors $R_2 = 300\ \Omega$ et $R_3 = 600\ \Omega$ montés en **dérivation**.

**Partie A — Résistance équivalente** (3,5 points)

1. Calculer la résistance équivalente $R_{23}$ du bloc $R_2 // R_3$. (1,5 pt)
2. Calculer la résistance équivalente totale $R_{\text{éq}}$ du circuit. (1 pt)
3. Vérifier que $R_{\text{éq}}$ est cohérent avec les règles de comparaison (série/dérivation). (1 pt)

**Partie B — Courants et tensions** (3,5 points)

4. Calculer l’intensité totelle $I$ délivrée par la pile. (1,5 pt)
5. Calculer la tension $U_1$ aux bornes de $R_1$, puis la tension $U_{23}$ aux bornes du bloc. Vérifier $U = U_1 + U_{23}$. (2 pt)

**Partie C — Diode et LED** (3 points)

6. Une diode est polarisée **inverse** dans un circuit : quelle est l’intensité qui la traverse ? (1 pt)
7. Une LED dont la chute de tension est $U_{\text{LED}} = 2\ \mathrm{V}$ doit être alimentée par une pile de $9\ \mathrm{V}$ avec $I = 20\ \mathrm{mA}$. Calculer la valeur de la résistor de protection. (1,5 pt)
8. Donner deux différences entre un dipôle passif et un dipôle actif. (0,5 pt)

**Barème total : 10 points**

## Solution

**1. Résistance équivalente du bloc.**

$R_2$ et $R_3$ sont en **dérivation** :

$$
R_{23} = \frac{R_2 \cdot R_3}{R_2 + R_3} = \frac{300 \times 600}{300 + 600} = \frac{180000}{900} = 200\ \Omega
$$

Le bloc équivaut à $R_{23} = 200\ \Omega$.

**2. Résistance équivalente totale.**

$R_1$ est en série avec le bloc $R_{23}$ :

$$
R_{\text{éq}} = R_1 + R_{23} = 200 + 200 = 400\ \Omega
$$

**3. Vérification.**

- En dérivation : $R_{23} = 200\ \Omega < 300\ \Omega$ (plus petit que le plus petit) ✓.
- En série : $R_{\text{éq}} = 400\ \Omega > 200\ \Omega$ (plus grand que le plus grand) ✓.

Les deux règles de comparaison sont respectées.

**4. Intensité totale.**

Données : $U = 12\ \mathrm{V}$, $R_{\text{éq}} = 400\ \Omega$.

$$
I = \frac{U}{R_{\text{éq}}} = \frac{12}{400} = 0{,}03\ \mathrm{A} = 30\ \mathrm{mA}
$$

La pile délivre $I = 30\ \mathrm{mA}$.

**5. Tensions.**

Tension aux bornes de $R_1$ (le courant $I$ le traverse) :

$$
U_1 = R_1 \cdot I = 200 \times 0{,}03 = 6\ \mathrm{V}
$$

Tension aux bornes du bloc :

$$
U_{23} = R_{23} \cdot I = 200 \times 0{,}03 = 6\ \mathrm{V}
$$

Vérification :

$$
U_1 + U_{23} = 6 + 6 = 12\ \mathrm{V} = U \quad \checkmark
$$

**6. Diode en polarisation inverse.**

En polarisation inverse, la diode est **bloquée** : l’intensité qui la traverse est nulle.

$$
I = 0\ \mathrm{A}
$$

**7. Résistor de LED.**

Données : $U_s = 9\ \mathrm{V}$, $U_{\text{LED}} = 2\ \mathrm{V}$, $I = 20\ \mathrm{mA} = 0{,}02\ \mathrm{A}$.

La résistor doit tomber la tension restante :

$$
R = \frac{U_s - U_{\text{LED}}}{I} = \frac{9 - 2}{0{,}02} = \frac{7}{0{,}02} = 350\ \Omega
$$

On retiendra un résistor standard de $330\ \Omega$ ou $390\ \Omega$ (proche de $350\ \Omega$).

**8. Passif et actif.**

- Le **dipôle passif** (résistor) ne fournit pas d’énergie : il la dissipe (chaleur, lumière).
- Le **dipôle actif** (pile, générateur) fournit de l’énergie au circuit.

Autre différence : le résistor n’a pas de polarité imposée (fonctionne dans les deux sens), alors qu’un générateur a des bornes + et −.

:::methode Ce que le correcteur attend
- Les formules **écrites puis remplacées** avec les unités : $R_{23} = 200\ \Omega$, $I = 0{,}03\ \mathrm{A}$.
- L’ordre de traitement : **dérivation d’abord**, puis série.
- La **vérification** explicite ($U_1 + U_{23} = 12\ \mathrm{V}$, règles de comparaison).
- Les conversions affichées : $30\ \mathrm{mA} = 0{,}03\ \mathrm{A}$.
:::

:::erreur Pièges classiques
1. Additionner $R_2 + R_3$ pour le bloc : ce sont $300$ et $600$ en **dérivation**, pas en série.
2. Écrire $I = U \cdot R_{\text{éq}}$ : c’est $I = U/R_{\text{éq}}$.
3. Oublier de diviser la chute de tension de la LED : $R = 9/0{,}02 = 450\ \Omega$ est faux, il faut $(9-2)/0{,}02 = 350\ \Omega$.
4. Donner $I = 30\ \mathrm{A}$ au lieu de $30\ \mathrm{mA}$ : vérifier les puissances de 10.
:::
