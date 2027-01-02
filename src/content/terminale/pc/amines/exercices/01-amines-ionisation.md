---
titre: Amines : classes, ionisation et propriétés basiques
difficulte: 1
type: entrainement
indices:
  - Compte les carbones liés à l’azote pour classer l’amine.
  - Écris l’équation d’ionisation avec $OH^-$ produits avant tout calcul.
  - Utilise $[OH^-] \approx \sqrt{K_bC_0}$ puis $pH = 14 - pOH$.
---

## Énoncé

On donne : $K_b$ de la méthylamine $= 4{,}0 \times 10^{-4}$, $K_b$ de l’aniline $= 4{,}0 \times 10^{-10}$, $\log 6{,}3 = 0{,}80$.

On considère les composés suivants :
- **A** : $CH_3NH_2$ (méthylamine)
- **B** : $(CH_3)_2NH$ (diméthylamine)
- **C** : $(CH_3)_3N$ (triméthylamine)
- **D** : $C_6H_5NH_2$ (aniline)

1. Classer chacun de ces composés (primaire, secondaire, tertiaire) en justifiant.
2. Écrire l’équation de la réaction du composé A avec l’eau, puis l’expression de $K_b$.
3. Calculer le $pOH$ puis le $pH$ d’une solution à 0,10 mol·L$^{-1}$ de méthylamine.
4. Comparer le caractère basique de A et de D, et expliquer la différence.
5. Écrire l’équation de la réaction entre le composé C et l’acide chlorhydrique, et nommer le produit.

## Solution

**1. Classement.**

- **A** ($CH_3\underline{N}H_2$) : l’azote porte **un** substituant carbone → **amine primaire**.
- **B** ($(CH_3)_2\underline{N}H$) : l’azote porte **deux** méthyles → **amine secondaire**.
- **C** ($(CH_3)_3\underline{N}$) : l’azote porte **trois** méthyles → **amine tertiaire**.
- **D** ($C_6H_5NH_2$) : un seul substituant, mais c’est un cycle phényle → **amine primaire aromatique** (aniline, phénylamine).

**2. Ionisation de A.**

$$
CH_3NH_2 + H_2O \rightleftharpoons CH_3NH_3^+ + OH^-
$$

$$
K_b = \frac{[CH_3NH_3^+][OH^-]}{[CH_3NH_2]}
$$

La paire d’électrons de l’azote capte un proton de l’eau : les ions $OH^-$ produits rendent la solution basique.

**3. pH de la solution.**

L’équilibre donne $[CH_3NH_3^+] = [OH^-] = x$ et $[CH_3NH_2]_{\text{éq}} = 0{,}10 - x$. Comme $K_b \ll 0{,}10$, on pose $0{,}10 - x \approx 0{,}10$ :

$$
\frac{x^{2}}{0{,}10} = 4{,}0 \times 10^{-4}
\Rightarrow
x^{2} = 4{,}0 \times 10^{-5}
$$

$$
x = [OH^-] = 6{,}3 \times 10^{-3}\ \text{mol·L}^{-1}
$$

$$
pOH = -\log(6{,}3 \times 10^{-3}) = 3 - 0{,}80 = 2{,}2
\qquad
pH = 14 - 2{,}2 = 11{,}8
$$

La solution est franchement **basique**.

**4. Comparaison A / D.**

La méthylamine (A) est une **base nettement plus forte** que l’aniline (D) : $K_b = 4{,}0 \times 10^{-4}$ contre $4{,}0 \times 10^{-10}$, soit un million de fois plus forte. Dans l’aniline, la paire d’électrons de l’azote se **délocalise dans le cycle benzénique** (conjugaison avec les électrons $\pi$) : elle est moins disponible pour fixer un proton $H^+$. Dans la méthylamine, au contraire, le doublet reste localisé sur l’azote, enrichi en électrons par le groupe méthyle : il capte facilement un proton.

**5. Réaction de C avec $HCl$.**

$$
(CH_3)_3N + HCl \rightarrow (CH_3)_3NH^+Cl^-
$$

Il se forme le **chlorure de triméthylammonium**, un **sel d’ammonium** ionique et soluble dans l’eau. C’est une réaction acido-basique : l’amine (base) capte le proton de l’acide.

:::remarque Contrôle
$pH = 11{,}8$ est cohérent avec une base faible à 0,1 mol·L$^{-1}$ ; l’écart d’un million de $K_b$ entre méthylamine et aniline illustre bien l’effet de délocalisation. Résultats vérifiés.
:::
