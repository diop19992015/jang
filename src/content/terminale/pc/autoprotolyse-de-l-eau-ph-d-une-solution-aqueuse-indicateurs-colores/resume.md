---
titre: C5. Autoprotolyse de l’eau – pH d’une solution aqueuse – Indicateurs colorés
accroche: Produit ionique de l’eau · Mesure du pH · Zone de virage d’un indicateur
series: S1, S2, S3, S4, S5, STIDD
ordre: 30
duree: 60
demo: false
statut: publie
objectifs:
  - Produit ionique de l’eau
  - Mesure du pH
  - Zone de virage d’un indicateur
partie: Acides et bases en solution aqueuse
source: https://samacours.com/programmes/terminale/sciences
---

## L’essentiel du chapitre

:::formule Autoprotolyse et produit ionique
$$
2\,H_2O \rightleftharpoons H_3O^+ + OH^-
$$

$$
\boxed{K_w = [H_3O^+][OH^-] = 1{,}0 \times 10^{-14}\ (\text{mol·L}^{-1})^2}\ (25\ ^\circ C)
$$

Neutre : $[H^+] = [OH^-] = 10^{-7}$ ; acide : $[H^+] > [OH^-]$ ; basique : $[H^+] < [OH^-]$.
:::

:::formule pH et conversions
$$
\boxed{pH = -\log[H^+]}
\qquad
pOH = -\log[OH^-]
\qquad
pH + pOH = 14
$$

$$
[H^+] = 10^{-pH}
\qquad
[OH^-] = \frac{10^{-14}}{[H^+]}
$$
:::

:::formule Repères d’échelle
| pH | Nature | Exemple |
| --- | --- | --- |
| 0 – 3 | très acide | citron, vinaigre |
| 7 | neutre (25 °C) | eau pure |
| 8 – 11 | basique | savon, ammoniaque |
| 12 – 14 | très basique | soude |

1 unité de pH = facteur 10 en $[H^+]$.
:::

:::formule Indicateurs colorés
| Indicateur | Acide | Basique | Virage |
| --- | --- | --- | --- |
| Rouge de méthyle | rouge | jaune | 4,2 – 6,2 |
| Phénolphtaléine | incolore | rose | 8,2 – 10 |
| Bleu de bromothymol | jaune | bleu | 6,0 – 7,6 |

Zone de virage ≈ $pK_i \pm 1$ ($pK_i$ : $pK_a$ du couple de l’indicateur).
:::

## Méthode express

1. **Tout part de $K_w$** : si on connaît $[H^+]$, alors $[OH^-] = 10^{-14}/[H^+]$.
2. $pH = -\log[H^+]$ ; pour $[H^+] = a \times 10^{-n}$, $pH = n - \log a$.
3. Inverse : $[H^+] = 10^{-pH}$ (touche « $10^x$ »).
4. À partir de $pOH$ : $pH = 14 - pOH$ (25 °C).
5. Nature : comparer $[H^+]$ à $10^{-7}$, ou pH à 7 (25 °C).
6. Indicateur : choisir celui dont la **zone de virage** est dans le saut de pH, autour du pH d’équivalence, puis préciser le sens du virage.

:::erreur Les erreurs qui coûtent des points
1. Oublier $[OH^-] = K_w/[H^+]$ : croire qu’une base ne contient pas de $H^+$.
2. Calculer $pH = -\log$ d’une concentration autre que $[H^+]$ (ex. $\log[OH^-]$ donne $pOH$).
3. Lire « pH 3 » comme « 3 fois plus acide que pH 4 » : c’est **10 fois** (logarithmique).
4. Proposer la phénolphtaléine pour un virage à pH 4 (elle reste incolore).
5. Dire que $K_w$ dépend des concentrations : elle ne dépend que de la **température**.
:::

## Vocabulaire

- **Autoprotolyse** : auto-ionisation de l’eau, $2H_2O \rightleftharpoons H_3O^+ + OH^-$.
- **Ions oxonium $H_3O^+$ / hydroxyde $OH^-$** : indices d’acidité / de basicité.
- **Produit ionique $K_w$** : $[H_3O^+][OH^-] = 10^{-14}$ à 25 °C.
- **pH** : $-\log[H^+]$ ; **pOH** : $-\log[OH^-]$ ; $pH + pOH = 14$.
- **Solution neutre** : $[H^+] = [OH^-]$ (pH 7 à 25 °C).
- **Papier indicateur / pH-mètre** : mesure du pH (±0,5 / ±0,1 à ±0,01).
- **Indicateur coloré** : couple HIn (couleur A) / In$^-$ (couleur B).
- **Zone de virage** : intervalle de pH où l’indicateur change de couleur.
