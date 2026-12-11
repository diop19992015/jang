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

:::remarque À quoi ça sert au BAC ?
L’amplificateur opérationnel (op-amp) apparaît régulièrement dans les sujets d’électricité de série S : identifier les bornes, écrire le gain d’un montage, calculer $U_s$ à partir de $U_e$. Le montage suiveur et les deux montages à gain simple sont suffisants pour gagner les points consacrés à l’électronique.
:::

## L’amplificateur opérationnel

:::definition Amplificateur opérationnel
L’**amplificateur opérationnel** (op-amp) est un composant à **trois bornes utiles** : une entrée **non inverteuse** ($E+$), une entrée **inverteuse** ($E-$) et une sortie ($S$). Alimenté par deux tensions ($+V$ et $-V$ ou $+V$ et masse), il amplifie la **différence de tensions** entre ses deux entrées.
:::

:::formule Symbole et bornes
| Repère | Signification |
| --- | --- |
| $+$ (entrée non inverteuse) | sortie de même signe que l’entrée $+$ |
| $-$ (entrée inverteuse) | sortie de signe opposé à l’entrée $-$ |
| $S$ | sortie, tension $U_s$ par rapport à la masse |
| $+V$, $-V$ (ou $+V$/masse) | alimentation : borne $+V$ au-dessus, $-V$ en dessous |
:::

:::remarque Hypothèses de travail
On travaille toujours dans le domaine linéaire (alimentation non saturée) :

1. **Hypothèse A** : l’intensité aux entrées est nulle, $I_+ = I_- = 0\ \mathrm{A}$.
2. **Hypothèse B** : si la réaction est négative, $U_+ = U_-$ (les deux entrées sont au même potentiel).
:::

:::erreur Attention
Le montage doit comporter une **rétroaction négative** (résistor reliant la sortie à l’entrée $-$). Sans elle, l’op-amp **sature** : la sortie vaut $+V$ ou $-V$ et le gain n’a plus de sens.
:::

## Le montage inverseur

:::definition Montage inverseur
Dans le montage **inverseur**, le signal est appliqué à l’entrée $-$ via $R_1$, l’entrée $+$ est à la masse, et la rétroaction $R_f$ relie la sortie à l’entrée $-$. La sortie est **en opposition de phase** avec l’entrée.
:::

:::formule Gain du montage inverseur
$$
G = \frac{U_s}{U_e} = -\frac{R_f}{R_1}
$$

- $G$ : gain en tension (sans unité) ;
- $U_s$ : tension de sortie en volts ($\mathrm{V}$) ;
- $U_e$ : tension d’entrée en volts ($\mathrm{V}$) ;
- $R_f$, $R_1$ : résistances en ohms ($\Omega$).
:::

:::exemple Calculer dans un montage inverseur
$R_1 = 10\ \mathrm{k\Omega}$, $R_f = 47\ \mathrm{k\Omega}$, $U_e = 0{,}2\ \mathrm{V}$ :

$$
G = -\frac{47}{10} = -4{,}7 \qquad U_s = G \cdot U_e = -4{,}7 \times 0{,}2 = -0{,}94\ \mathrm{V}
$$

La sortie est inverseur : $-0{,}94\ \mathrm{V}$, soit un signal de même amplitude mais de signe opposé.
:::

## Le montage non inverseur

:::definition Montage non inverseur
Le signal est appliqué à l’entrée $+$, l’entrée $-$ reçoit une part de la sortie via un diviseur $R_1$-$R_f$. La sortie est **en phase** avec l’entrée.
:::

:::formule Gain du montage non inverseur
$$
G = \frac{U_s}{U_e} = 1 + \frac{R_f}{R_1}
$$

:::

:::exemple Calculer dans un montage non inverseur
$R_1 = 10\ \mathrm{k\Omega}$, $R_f = 90\ \mathrm{k\Omega}$, $U_e = 0{,}1\ \mathrm{V}$ :

$$
G = 1 + \frac{90}{10} = 10 \qquad U_s = 10 \times 0{,}1 = 1\ \mathrm{V}
$$

Le gain est positif : la sortie est en phase avec l’entrée.
:::

:::remarque Comparer les deux gains
Le gain non inverseur $1 + R_f/R_1$ est **toujours $\geq 1$** et de signe positif ; le gain inverseur $-R_f/R_1$ est **négatif** et peut avoir un module inférieur ou supérieur à 1. Aucun des deux ne descend sous 0 : on ne « dé-amplifie » pas en dessous de 1 dans un montage non inverseur (sauf avec un diviseur passif).
:::

## Le suiveur (voltage follower)

:::definition Montage suiveur
Le suiveur est un montage non inverseur où la sortie est **reliée directement à l’entrée $-$** : $R_1$ est absent ($R_1 \to \infty$) et $R_f = 0$.
:::

:::formule Gain du suiveur
$$
G = 1 \qquad \text{c’est-à-dire} \qquad U_s = U_e
$$

:::

:::exemple À quoi sert un suiveur ?
La tension de sortie **reproduit** la tension d’entrée, mais avec une intensité de sortie bien plus grande : le suiveur sert d’**étage d’isolement** entre un capteur (faible courant) et un récepteur qui demande du courant. Il ne change pas la tension, il « renforce » le courant.
:::

:::methode Résoudre un problème d’op-amp
1. Identifier le montage : entrée sur $-$ → inverseur ; entrée sur $+$ → non inverseur ; sortie reliée à $-$ sans résistor → suiveur.
2. Écrire le gain correspondant avec les résistors (convertir $\mathrm{k\Omega}$ : seul le **rapport** compte).
3. Calculer $G$, puis $U_s = G \cdot U_e$.
4. Vérifier que $U_s$ reste dans les bornes d’alimentation : sinon, **saturation** ($U_s = +V$ ou $-V$).
:::

:::erreur Les erreurs qui coûtent des points
1. Confondre les formules : inverseur $-R_f/R_1$, non inverseur $1 + R_f/R_1$.
2. Oublier le signe du gain inverseur (la sortie est inversée).
3. Négliger la saturation : un gain de 100 avec $U_e = 1\ \mathrm{V}$ donne $100\ \mathrm{V}$… impossible sous $\pm 12\ \mathrm{V}$ : la sortie sature.
4. Inverser $R_1$ et $R_f$ dans le rapport.
:::

:::piege Les deux hypothèses
On suppose toujours $I_+ = I_- = 0$ et, en rétroaction négative, $U_+ = U_-$. Si un exercice donne $U_+$ et $R_1$, $R_f$, commence par écrire $U_- = U_+$ : c’est la clé de tous les calculs.
:::

## Ce qu’il faut retenir

- Op-amp à trois bornes utiles : $E+$, $E-$, $S$, alimenté par $+V$ et $-V$ ; hypothèses $I_\pm = 0$ et $U_+ = U_-$.
- **Inverseur** : $G = -R_f/R_1$ (sortie en opposition de phase).
- **Non inverseur** : $G = 1 + R_f/R_1$ (sortie en phase, $G \geq 1$).
- **Suiveur** : $G = 1$, $U_s = U_e$ : isolement, délivrance de courant.
- Gain sans unité : les résistors sont en $\mathrm{k\Omega}$ ou $\Omega$, seul le rapport compte.
- Vérifier la **saturation** : $|U_s| \le$ tension d’alimentation.
- La **rétroaction négative** (de la sortie vers $E-$) est indispensable au fonctionnement linéaire.
