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

:::remarque À quoi ça sert au BAC ?
L’amplificateur opérationnel (op-amp) est le dipôle électronique du programme de Première : on vous demande de reconnaître l’**amplificateur idéal** (impédance d’entrée infinie, gain infini), de déterminer le **régime** (linéaire ou saturé) d’un montage, puis d’écrire les expressions du gain des montages **inverseur**, **non inverseur**, **dérivateur** et **intégrateur**. Les questions de calcul de gain et de forme de sortie tombent régulièrement : c’est un chapitre à points réguliers.
:::

## L’amplificateur opérationnel

:::definition Amplificateur opérationnel
L’**amplificateur opérationnel** (op-amp) est un composant à trois bornes essentielles : l’entrée non inverseuse $E_+$, l’entrée inverseuse $E_-$ et la sortie $S$. Comparant les tensions de $E_+$ et $E_-$, il ajuste sa sortie pour annuler la différence en boucle fermée.
:::

:::formule Propriétés de l’amplificateur idéal
| Propriété | Valeur idéale | Conséquence en pratique |
| --- | --- | --- |
| Impédance d’entrée | $Z_e = +\\infty$ | aucun courant d’entrée : $I_+ = I_- = 0$ |
| Tension différentielle d’entrée | $V_+ - V_- \\to 0$ | **règle de l’égalité des potentiels** |
| Gain en boucle ouverte | $A = +\\infty$ | en boucle fermée, $V_S$ est imposé par la contre-réaction |
| Tension de sortie | bornée par les alimentations $+E$, $-E$ | régime **saturé** possible |
:::

:::methode Analyser un montage : les 3 règles
1. **Règle des courants** : $I_+ = I_- = 0$ (entrées à impédance infinie).
2. **Règle des potentiels** (boucle fermée, non saturé) : $V_+ = V_-$.
3. **Lois des nœuds et des mailles** (loi d’Ohm, loi des courants de Kirchhoff) pour résoudre le circuit autour de l’op-amp.
:::

:::formule Régimes de fonctionnement
$$
\text{Linéaire} : -E < V_S < +E \qquad \text{Saturé} : V_S = +E \ \text{ou} \ V_S = -E
$$

Le montage ne travaille en **régime linéaire** (formules de gain valables) que si la sortie calculée reste comprise entre les tensions d’alimentation.
:::

:::methode Vérifier le régime
1. Calculer $V_S$ avec la formule du gain.
2. Si $|V_S| < E$ : régime linéaire ✓.
3. Sinon : la sortie **sature** : $V_S = +E$ ou $-E$ selon le signe — la formule de gain ne s’applique plus.
:::

:::erreur Les erreurs qui coûtent des points
1. Appliquer les formules de gain en régime saturé (elles ne valent qu’en linéaire).
2. Oublier $I_+ = I_- = 0$ : on ne « fait pas entrer » de courant dans les bornes.
3. Inverser les signes : entrée sur $E_-$ → gain **négatif** (inverseur).
4. Oublier d’alimenter l’op-amp : sans $+E$ et $-E$, pas de sortie possible.
:::

## Les montages amplificateurs

:::formule Montage inverseur
Entrée sur $E_-$ via $R_1$, résistance de contre-réaction $R_2$ entre $E_-$ et $S$, $E_+$ à la masse :

$$
\boxed{A_v = \frac{V_S}{V_e} = -\frac{R_2}{R_1}}
$$

Le signal de sortie est **inversé** ($180\\degree$ de déphasage).
:::

:::formule Montage non inverseur
Entrée sur $E_+$, $R_1$ entre $E_-$ et masse, $R_2$ entre $E_-$ et $S$ :

$$
\boxed{A_v = \frac{V_S}{V_e} = 1 + \frac{R_2}{R_1}}
$$

Sortie **dans le même sens** que l’entrée, gain toujours $\\geq 1$.
:::

:::methode Calculer un gain
1. Identifier le montage : entrée sur $E_-$ → inverseur ; sur $E_+$ → non inverseur.
2. Identifier $R_1$ (entrée) et $R_2$ (contre-réaction).
3. Appliquer la formule : $-R_2/R_1$ ou $1 + R_2/R_1$ (gains **sans unité**).
4. Vérifier la saturation : $V_S = A_v \\times V_e$ doit rester entre $-E$ et $+E$.
:::

:::exemple Inverseur : $R_1 = 10\\ \\mathrm{k\\Omega}$, $R_2 = 100\\ \\mathrm{k\\Omega}$, $V_e = 0{,}2\\ \\mathrm{V}$
$$
A_v = -\frac{R_2}{R_1} = -\frac{100}{10} = -10 \qquad V_S = -10 \times 0{,}2 = -2{,}0\ \mathrm{V}
$$

Alimentations $\\pm 12\\ \\mathrm{V}$ : $-2{,}0\\ \\mathrm{V}$ est dans l’interval → régime **linéaire** ✓.
:::

:::forme Saturation : même montage, $V_e = 2{,}0\\ \\mathrm{V}$
:::

:::formule Cas de la saturation
$$
V_S = -10 \times 2{,}0 = -20\ \mathrm{V} \quad \text{impossible si } E = 12\ \mathrm{V}
$$

La sortie vaut donc $V_S = -E = -12\\ \\mathrm{V}$ : régime **saturé**, le gain $-10$ ne s’applique plus.
:::

## Les montages dérivateur et intégrateur

:::formule Montage dérivateur
Remplace $R_1$ (entrée) par un **condensateur** $C$ :

$$
\boxed{V_S = -R_2 C \frac{dV_e}{dt}}
$$

La sortie est proportionnelle à la **dérivée** (variation rapide) du signal d’entrée : le montage fait ressortir les fronts, les transitions rapides.
:::

:::formule Montage intégrateur
Remplace $R_2$ (contre-réaction) par un **condensateur** $C$ :

$$
\boxed{V_S = -\frac{1}{R_1 C}\int V_e\, dt}
$$

La sortie est proportionnelle à l’**intégrale** (aire sous la courbe) du signal : le transforme d’une rampe en signal croissant, lisse les signaux.
:::

:::formule Constante de temps des montages
$$
\tau = R C \qquad (\mathrm{s})
$$

Le choix de $\\tau$ conditionne la bande de fréquences traitée : $\\tau$ doit être grand devant la période du signal pour le dérivateur (petit $\\tau$) et l’intégrateur (grand $\\tau$).
:::

:::methode Reconnaître dérivateur ou intégrateur
1. **Condensateur à l’entrée** (en série avec $E_-$) → **dérivateur** (dérive les variations).
2. **Condensateur en contre-réaction** (entre $E_-$ et $S$) → **intégrateur** (intègre).
3. Mémo : le C **entrée** = « d » pour **d**érivation ; C **réaction** = « i » pour **i**ntégration.
:::

:::exemple Dérivateur : $R_2 = 10\\ \\mathrm{k\\Omega}$, $C = 1\\ \\mathrm{\\mu F}$, signal en dent de scie de pente $10\\ \\mathrm{V \\cdot s^{-1}}$
$$
V_S = -R_2 C \frac{dV_e}{dt} = -10^{4} \times 10^{-6} \times 10 = -0{,}1\ \mathrm{V}
$$

La sortie est une tension constante tant que la pente est constante (la dérivée d’une rampe est un plateau).
:::

:::remarque Applications (contexte industriel)
- **Dérivateur** : détection des fronts, déclenchement rapide (alarmes, comptage d’impulsions).
- **Intégrateur** : mesure de l’**aire** d’un signal (énergie d’un impulsex), filtrage, génération de rampes pour l’asservissement des panneaux solaires (suivi du pic d’ensoleillement).
- **Inverseur / non inverseur** : étage de amplification des capteurs (micro, capteurs de température) avant traitement.
:::

:::piege Le gain n’est pas la tension de sortie
$A_v$ est un rapport **sans unité** : c’est $V_S/V_e$. La tension de sortie s’obtient en multipliant par $V_e$ et doit toujours être confrontée aux alimentations $\\pm E$ pour détecter la saturation.
:::

## Ce qu’il faut retenir

- Amplificateur idéal : $I_+ = I_- = 0$ et $V_+ = V_-$ (boucle fermée) ; sortie bornée par $\\pm E$.
- Inverseur : $A_v = -R_2/R_1$ ; non inverseur : $A_v = 1 + R_2/R_1$.
- Vérifier le régime : $|V_S| \\leq E$ sinon saturation ($V_S = \\pm E$).
- Dérivateur (C à l’entrée) : $V_S = -R_2C\\,dV_e/dt$ ; intégrateur (C en réaction) : $V_S = -\\frac{1}{R_1C}\\int V_e dt$.
- Constante de temps $\\tau = RC$ en secondes.
- Gains sans unités ; tensions en volts ; résistances en ohms, condensateurs en farads.
