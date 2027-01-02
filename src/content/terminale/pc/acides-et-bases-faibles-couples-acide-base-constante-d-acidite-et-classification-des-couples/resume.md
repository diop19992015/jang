---
titre: C7. Acides et bases faibles – couples acide-base – constante d’acidité et classification des couples
accroche: Couple acide-base · Constante d’acidité Ka et pKa · Classification des couples
series: S1, S2, S3, S4, S5, STIDD
ordre: 32
duree: 80
demo: false
statut: publie
objectifs:
  - Couple acide-base
  - Constante d’acidité Ka et pKa
  - Classification des couples
partie: Acides et bases en solution aqueuse
source: https://samacours.com/programmes/terminale/sciences
---

## L’essentiel du chapitre

:::formule Couple acide-base
$$
\boxed{\text{Acide} \rightleftharpoons H^+ + \text{Base conjuguée}}
$$

Ex. : $CH_3COOH / CH_3COO^-$, $NH_4^+ / NH_3$, $H_2O / OH^-$.

Réaction type : $\text{Acide}_1 + \text{Base}_2 \rightleftharpoons \text{Base}_1 + \text{Acide}_2$ (transfert de proton).
:::

:::formule Constante d’acidité
$$
HA + H_2O \rightleftharpoons H_3O^+ + A^-
$$

$$
\boxed{K_a = \frac{[H_3O^+][A^-]}{[HA]}}
\qquad
\boxed{pK_a = -\log K_a}
$$

$pK_a$ petit ⇔ $K_a$ grand ⇔ acide **plus fort**. Repère : $CH_3COOH$ $pK_a = 4{,}75$.
:::

:::formule Domaines de prédominance
$$
\boxed{pH = pK_a + \log \frac{[A^-]}{[HA]}}
$$

$pH < pK_a$ : l’acide prédomine ; $pH > pK_a$ : la base prédomine ; $pH = pK_a$ : autant de l’un que de l’autre.
:::

:::formule pH des acides et bases faibles
$$
\boxed{[H^+] = \sqrt{K_aC_0}} \quad (K_a \ll C_0)
\qquad
\boxed{[OH^-] = \sqrt{K_bC_0}} \quad (K_b \ll C_0)
$$

puis $pH = -\log[H^+]$ ou $pH = 14 + \log[OH^-]$.
:::

:::formule Relier $K_a$ et $K_b$ d’un couple
$$
\boxed{K_a \times K_b = K_w = 10^{-14}}
\qquad
\boxed{pK_a + pK_b = 14}
$$

Plus l’acide est fort, plus sa base conjuguée est **faible** ; celle d’un acide fort est indifférente.
:::

:::formule Classification et indicateurs
| Dosage | $pH_{\text{éq}}$ | Indicateur |
| --- | --- | --- |
| acide fort / base forte | 7 | bleu de bromothymol |
| acide fort / base faible | < 7 | rouge de méthyle |
| acide faible / base forte | > 7 | phénolphtaléine |
:::

## Méthode express

1. **Repérer le couple** : retirer (ou ajouter) un $H^+$ et ajuster la charge.
2. **Écrire la réaction** : transfert de proton de l’acide 1 vers la base 2 ; $K = 10^{\,pK_{a2} - pK_{a1}}$, pratiquement totale si $K > 10^4$.
3. **Comparer les forces** : $pK_a$ plus petit → acide plus fort ; base conjuguée d’un acide fort → indifférente.
4. **pH d’acide faible** : vérifier $K_a \ll C_0$, puis $[H^+] = \sqrt{K_aC_0}$, $pH = -\log[H^+]$.
5. **pH de base faible** : $[OH^-] = \sqrt{K_bC_0}$, $pOH$, puis $pH = 14 - pOH$.
6. **Passer entre les constantes** : $K_b(\text{conjuguée}) = K_w / K_a(\text{acide})$.

:::erreur Les erreurs qui coûtent des points
1. Oublier le test $K_a \ll C_0$ avant $\sqrt{K_aC_0}$.
2. Utiliser $K_a$ de l’acide là où il faut $K_b$ de la base conjuguée.
3. Écrire le couple sans équilibrer les charges ($CH_3COOH / CH_3COOH^-$ est faux).
4. Confondre $pK_a$ (force acide) et $pK_b$ (force basique) : $pK_a + pK_b = 14$.
5. Croire que l’ion éthanoate $CH_3COO^-$ est sans action sur l’eau : c’est une base faible. Seules les bases conjuguées d’acides **forts** ($Cl^-$, $NO_3^-$) sont indifférentes.
:::

## Vocabulaire

- **Couple acide-base** : paire d’espèces conjuguées par transfert d’un proton.
- **Base conjuguée / acide conjugué** : espèce résultant de la perte / le gain d’un $H^+$.
- **Ampholyte** : espèce ($H_2O$, $HCO_3^-$) qui est l’acide d’un couple et la base d’un autre.
- **Constante d’acidité $K_a$** : constante d’équilibre de la réaction de l’acide avec l’eau ; $pK_a = -\log K_a$.
- **Acide fort / faible** : réaction totale / partielle avec l’eau.
- **Coefficient de dissociation $\alpha$** : fraction dissociée, $[A^-]/C_0$ ; il augmente avec la dilution.
- **Domaine de prédominance** : zone de pH où une forme du couple est majoritaire.
- **$K_a \times K_b = K_w$** : relation des constantes conjuguées.
- **Classification des couples** : nature du titrage → pH d’équivalence → indicateur.
