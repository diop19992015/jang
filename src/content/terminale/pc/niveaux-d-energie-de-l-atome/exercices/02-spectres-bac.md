---
titre: Sujet type BAC — Niveaux d’énergie, spectres et transitions
difficulte: 3
type: bac
indices:
  - Pour chaque transition, calcule d’abord $\Delta E$ en eV.
  - Utilise $\lambda = 1240/\Delta E$ (nm) pour gagner du temps.
  - Explique toujours si c’est émission ou absorption en citant le sens de la transition.
---

## Énoncé

On donne : $h = 6{,}63 \times 10^{-34}$ J·s, $c = 3{,}00 \times 10^{8}$ m·s$^{-1}$, $1\ \text{eV} = 1{,}60 \times 10^{-19}$ J, et pour l’atome d’hydrogène $E_n = -13{,}6/n^2$ eV.

**Partie A — Niveaux et transitions (5 points)**

1. Calculer les énergies des niveaux $n = 1$, $n = 2$ et $n = 5$. **(1,5 pt)**
2. Calculer l’énergie du photon émis lors de la transition $n = 5 \to n = 2$ et sa longueur d’onde. **(2 pts)**
3. Préciser si la lumière correspondante appartient au visible, à l’UV ou à l’IR. **(0,5 pt)**
4. Calculer l’énergie minimale pour ioniser l’hydrogène à partir de $n = 2$. **(1 pt)**

**Partie B — Spectres (4 points)**

5. Décrire la différence entre un spectre d’émission et un spectre d’absorption. **(2 pts)**
6. Expliquer pourquoi les raies d’absorption d’un gaz occupent les mêmes positions que ses raies d’émission. **(1 pt)**
7. Quel type de spectre produit un filament de lampe incandescente ? Justifier. **(1 pt)**

**Partie C — Photon et ionisation (3 points)**

8. Calculer, en joules, l’énergie du photon de la transition $n = 3 \to n = 2$. **(1,5 pt)**
9. Un photon de 12,1 eV est envoyé sur un atome d’hydrogène au repos ($n = 1$). Que se passe-t-il ? Justifier. **(1,5 pt)**

## Solution

**Partie A**

**1.**
$$
E_1 = -13{,}6\ \text{eV}, \qquad
E_2 = -\frac{13{,}6}{4} = -3{,}40\ \text{eV}, \qquad
E_5 = -\frac{13{,}6}{25} = -0{,}54\ \text{eV}
$$

**2.**
$$
\Delta E = E_5 - E_2 = -0{,}54 - (-3{,}40) = 2{,}86\ \text{eV}
$$
$$
\lambda = \frac{1240}{2{,}86} = 434\ \text{nm}
$$

Le photon émis a une énergie de **2,86 eV** et une longueur d’onde de **434 nm**.

**3.** 434 nm se situe entre 400 et 700 nm : c’est une lumière **visible**, bleu-violet (raie $H_\gamma$ de la série de Balmer).

**4.** Ionisation depuis $n = 2$ :
$$
\Delta E = E_\infty - E_2 = 0 - (-3{,}40) = 3{,}40\ \text{eV}
$$

Il faut **3,40 eV** seulement (contre 13,6 eV depuis le fondamental) : l’atome excité est plus facile à ioniser.

**Partie B**

**5.** Le **spectre d’émission** d’un gaz excité présente des **raies lumineuses** de couleurs précises sur un fond noir : chaque raie correspond à un photon émis lors d’une transition d’un état excité vers un état plus bas. Le **spectre d’absorption** présente l’inverse : un spectre **continu** (toutes les couleurs) sur lequel apparaissent des **raies sombres**, là où des photons ont été retirés par les atomes au repos. Les mêmes éléments sont en jeu, mais les atomes émettent dans le premier cas et absorbent dans le second.

**6.** Les transitions possibles d’un atome dépendent uniquement de ses niveaux d’énergie, qui sont les mêmes qu’il émette ou absorbe. Le photon absorbé doit avoir exactement l’énergie $E_p - E_q$ d’une transition : les longueurs d’onde retirées du continuum sont donc précisément celles que l’atome émettrait. D’où la coïncidence des raies : un élément absorbe exactement les radiations qu’il est capable d’émettre.

**7.** Un filament incandescent est un **solide chaud** : ses atomes, très proches les uns des autres, interagissent fortement et n’ont plus de niveaux d’énergie bien séparés. Il émet un rayonnement thermique de spectre **continu**, sans raie, qui ne dépend que de sa température ; pour un filament vers 2 500 °C, il couvre tout le visible (lumière blanche légèrement jaune).

**Partie C**

**8.**
$$
\Delta E = 1{,}89\ \text{eV} = 1{,}89 \times 1{,}60 \times 10^{-19} = 3{,}0 \times 10^{-19}\ \text{J}
$$

**9.** L’énergie nécessaire pour la transition $n = 1 \to n = 2$ vaut $E_2 - E_1 = -3{,}40 + 13{,}6 = 10{,}2$ eV ; pour $n = 1 \to n = 3$, 12,1 eV. Le photon de 12,1 eV correspond **exactement** à la transition $n = 1 \to n = 3$ : il est **absorbé**, l’atome passe dans l’état excité $n = 3$. Il ne peut pas être absorbé partiellement : un photon d’énergie intermédiaire (par exemple 11 eV) ne serait, lui, pas absorbé du tout.

:::methode Points clés
- Les trois niveaux calculés avec le signe moins.
- $\Delta E$ positif, $\lambda$ en nm et le domaine cité.
- L’énergie d’ionisation depuis $n = 2$ (3,40 eV) avec le raisonnement.
- Définitions contrastées des deux spectres et l’explication des raies communes.
- L’absorption justifiée par l’égalité exacte 12,1 eV = $E_3 - E_1$.
:::
