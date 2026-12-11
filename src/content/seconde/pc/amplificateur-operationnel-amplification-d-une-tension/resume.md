---
titre: "P7. Amplificateur opérationnel : amplification d’une tension"
accroche: Bornes et alimentation · Montages inverseur, non inverseur, suiveur · Gain en tension
series: S1, S2, S3, S4, S5, STIDD
ordre: 17
duree: 60
demo: false
objectifs:
  - Bornes et alimentation
  - Montages inverseur, non inverseur, suiveur
  - Gain en tension
---

## L’essentiel du chapitre

:::formule L’op-amp et ses hypothèses
- Bornes : entrée non inverteuse $+$, entrée inverteuse $-$, sortie $S$ ; alimentation $+V$ / $-V$.
- Hypothèse A : $I_+ = I_- = 0\ \mathrm{A}$.
- Hypothèse B (rétroaction négative) : $U_+ = U_-$.
:::

:::formule Le tableau des gains
| Montage | Gain $G = U_s/U_e$ | Phase |
| --- | --- | --- |
| Inverseur | $G = -\dfrac{R_f}{R_1}$ | opposée |
| Non inverseur | $G = 1 + \dfrac{R_f}{R_1}$ | idem |
| Suiveur | $G = 1$ | idem |
:::

:::formule Exemples numériques
- Inverseur : $R_1 = 10\ \mathrm{k\Omega}$, $R_f = 47\ \mathrm{k\Omega} \Rightarrow G = -4{,}7$ ; $U_e = 0{,}2\ \mathrm{V} \Rightarrow U_s = -0{,}94\ \mathrm{V}$.
- Non inverseur : $R_1 = 10\ \mathrm{k\Omega}$, $R_f = 90\ \mathrm{k\Omega} \Rightarrow G = 10$ ; $U_e = 0{,}1\ \mathrm{V} \Rightarrow U_s = 1\ \mathrm{V}$.
- Suiveur : $U_s = U_e$ (isolement, délivrance de courant).
:::

:::formule Saturation
$$
|U_s| \le V_{\text{alim}}
$$

Si $G \cdot U_e$ dépasse la tension d’alimentation, l’op-amp **sature** : $U_s = +V$ ou $-V$.
:::

## Méthode express

1. Identifier le montage : signal sur $E-$ → **inverseur** ; sur $E+$ → **non inverseur** ; sortie reliée à $E-$ sans résistor → **suiveur**.
2. Écrire le bon gain (avec le signe !) : $-R_f/R_1$ ou $1 + R_f/R_1$.
3. Convertir les résistances de même unité (le rapport se calcule aussi en $\mathrm{k\Omega}$).
4. Calculer $U_s = G \cdot U_e$ avec l’unité $\mathrm{V}$.
5. Contrôler la saturation : $|U_s| \le +V$.

:::erreur Les erreurs qui coûtent des points
1. Inverser les deux formules de gain.
2. Oublier le signe « − » du gain inverseur.
3. Utiliser $G = R_f/R_1$ pour le non inverseur (il faut $1 + R_f/R_1$).
4. Accepter un $U_s$ supérieur à l’alimentation sans parler de saturation.
5. Confondre gain (sans unité) et tension (en volts).
:::

## Vocabulaire

- **Amplificateur opérationnel** : composant à $E+$, $E-$, $S$.
- **Entrée inverteuse $-$** : sortie en signe opposé.
- **Entrée non inverteuse $+$** : sortie de même signe.
- **Rétroaction négative** : liaison sortie → $E-$, indispensable au fonctionnement linéaire.
- **Gain en tension** $G = U_s/U_e$ : rapport sans unité.
- **Inversion de phase** : sortie opposée à l’entrée (inverseur).
- **Suiveur** : montage à gain 1, $U_s = U_e$.
- **Saturation** : dépassement de l’alimentation, sortie bloquée à $\pm V$.
