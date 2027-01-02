---
titre: C8. Réaction acide faible / base forte (et inversement), effet tampon ; dosage
accroche: Dosage d’un acide faible · Demi-équivalence et pKa · Solutions tampons
series: S1, S2, S3, S4, S5, STIDD
ordre: 33
duree: 70
demo: false
statut: publie
objectifs:
  - Dosage d’un acide faible
  - Demi-équivalence et pKa
  - Solutions tampons
partie: Acides et bases en solution aqueuse
source: https://samacours.com/programmes/terminale/sciences
---

## L’essentiel du chapitre

:::formule Dosage acide faible / base forte
$$
HA + OH^- \rightarrow A^- + H_2O \quad (\text{réaction totale})
$$

| Zone | Contenu | pH |
| --- | --- | --- |
| $V < V^{eq}$ | $HA + A^-$ (**tampon**) | croissance lente |
| $V = V^{eq}$ | $A^-$ seul | **> 7** ($[OH^-] = \sqrt{K_bC_A}$) |
| $V > V^{eq}$ | $OH^-$ en excès | croissance lente |

$K_b(A^-) = K_w/K_a(HA)$.
:::

:::formule Base faible / acide fort
$$
B + H_3O^+ \rightarrow BH^+ + H_2O \quad (\text{totale})
$$
pH décroissant ; demi-équivalence : $pH = pK_a(BH^+/B)$ ; équivalence : **pH < 7** (ex. 5,3 pour $NH_4^+$ à 0,05 mol·L$^{-1}$) ; indicateur : rouge de méthyle.
:::

:::formule Relation d’Henderson-Hasselbalch
$$
\boxed{pH = pK_a + \log\frac{[A^-]}{[HA]}}
$$

À la **demi-équivalence** ($[A^-] = [HA]$) :

$$
\boxed{pH_{1/2} = pK_a}
$$
:::

:::formule Solution tampon
Mélange **acide faible + base conjuguée** en quantités comparables :

- ajout d’acide fort : $A^- + H_3O^+ \rightarrow HA + H_2O$ ;
- ajout de base forte : $HA + OH^- \rightarrow A^- + H_2O$.

Le pH reste proche de $pK_a$ ; zone d’efficacité $pK_a \pm 1$ ; le pH ne varie pas non plus par dilution modérée.
:::

:::formule pH d’équivalence (exemple éthanoïque 0,1 M / $NaOH$ 0,1 M)
$$
C_{A^-} = 0{,}05\ \text{M (dilution)}
\quad
[OH^-] = \sqrt{\frac{10^{-14}}{1{,}8 \times 10^{-5}} \times 0{,}05} = 5{,}3 \times 10^{-6}
$$

$$
pOH = 5{,}3 \Rightarrow \boxed{pH_{\text{éq}} = 8{,}7}
\quad\text{(phénolphtaléine)}
$$
:::

## Méthode express

1. Écrire la réaction : $HA + OH^- \rightarrow A^- + H_2O$ (totale).
2. Calculer $n(HA)$ et $n(OH^-)$, comparer.
3. **Excès d’acide** (avant équivalence) : mélange tampon → Henderson $pH = pK_a + \log(n_{A^-}/n_{HA})$.
4. **Équivalence** : tout $HA$ → $A^-$ ; $K_b = K_w/K_a$ ; $[OH^-] = \sqrt{K_bC_{A^-}}$ (dilution incluse !) → $pH = 14 + \log[OH^-]$.
5. **Excès de base** : $[OH^-] = n_{\text{excès}}/V_{tot}$.
6. **Tampon** : vérifier présence des deux espèces du couple, puis $pH \approx pK_a$.

:::erreur Les erreurs qui coûtent des points
1. Donner pH 7 à l’équivalence d’un dosage faible/fort (le sel basique hydrolyse !).
2. Oublier la dilution par $V_{tot}$ à l’équivalence.
3. Utiliser $K_a$ au lieu de $K_b$ pour le sel $A^-$.
4. Utiliser Henderson sans vérifier que les deux espèces du couple coexistent.
5. Croire que le tampon maintient le pH même avec un excès d’acide ajouté.
:::

## Vocabulaire

- **Dosage acide faible / base forte** : réaction totale, pH d’équivalence supérieur à 7.
- **Dosage base faible / acide fort** : réaction totale, pH d’équivalence inférieur à 7.
- **Point d’inflexion** : point de la courbe où la concavité change (à la demi-équivalence et à l’équivalence).
- **Demi-équivalence** : $V = V^{eq}/2$, où $pH = pK_a$.
- **Relation d’Henderson-Hasselbalch** : $pH = pK_a + \log([A^-]/[HA])$.
- **Solution tampon** : mélange acide faible / base conjuguée résistant aux variations de pH.
- **Pouvoir tampon** : aptitude à limiter les variations de pH ; il augmente avec les concentrations de $HA$ et $A^-$.
- **Zone d’efficacité** : $pK_a \pm 1$ unité de pH.
- **Saturation d’un tampon** : épuisement de l’une des deux espèces du couple.
