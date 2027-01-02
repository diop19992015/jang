## Acides et bases forts

:::formule pH d’un acide fort (ionisation totale)
$$
\boxed{[H^+] = C_a}
\qquad
\boxed{pH = -\log C_a}
$$

| $C_a$ (mol·L$^{-1}$) | 1 | 0,1 | 0,01 | 0,001 |
| --- | --- | --- | --- | --- |
| pH | 0 | 1 | 2 | 3 |
:::

:::formule pH d’une base forte
$$
\boxed{[OH^-] = C_b}
\qquad
pOH = -\log C_b
\qquad
\boxed{pH = 14 + \log C_b}
$$

| $C_b$ (mol·L$^{-1}$) | 1 | 0,1 | 0,01 | 0,001 |
| --- | --- | --- | --- | --- |
| pH | 14 | 13 | 12 | 11 |
:::

:::remarque Acides et bases forts du programme
- Acides forts : $HCl$, $HNO_3$, $H_2SO_4$ (1er proton), $HBr$, $HClO_4$.
- Bases fortes : $NaOH$, $KOH$, $Ca(OH)_2$, $Ba(OH)_2$.

Leur $K_a$ (ou $K_b$) est très grand : l’ionisation est considérée comme **totale**.
:::

## Neutralisation

:::formule Équation
$$
\boxed{H^+ + OH^- \rightarrow H_2O}
$$

Forme complète : $HCl + NaOH \rightarrow NaCl + H_2O$.
Réaction **totale** : le réactif limitant disparaît entièrement.
:::

:::formule Quantités de matière
$$
\boxed{n = C \times V} \qquad (C\ \text{en mol·L}^{-1},\ V\ \text{en L})
$$

$$
n(H^+)_{\text{initiaux}} = C_aV_a
\qquad
n(OH^-)_{\text{initiaux}} = C_bV_b
$$

1 L = 1 000 mL : $25\ \text{mL} = 0{,}025$ L.
:::

:::formule Point d’équivalence
$$
\boxed{n(H^+) = n(OH^-) \Leftrightarrow C_aV_a = C_bV_b}
$$

$$
V_b^{\text{eq}} = \frac{C_aV_a}{C_b}
\qquad
pH_{\text{éq}} = 7\ (25\ ^\circ C)
$$

Le sel formé ($NaCl$, $KNO_3$…) est **neutre** : ni l’ion acide ni l’ion base ne réagissent avec l’eau.
:::

## Excès réactif

:::formule Méthode du tableau de suivi
| Étape | Acide fort $H^+$ | Base forte $OH^-$ |
| --- | --- | --- |
| Initiaux | $n_a = C_aV_a$ | $n_b = C_bV_b$ |
| Après réaction | $n_a - \min$ | $n_b - \min$ |
| Concentration finale | $n_{\text{excès}} / V_{\text{tot}}$ | $n_{\text{excès}} / V_{\text{tot}}$ |

$$
\boxed{V_{\text{tot}} = V_a + V_b}
$$
:::

:::formule pH de l’excès
Excès **acide** :
$$
[H^+] = \frac{n_{H^+,\text{excès}}}{V_a + V_b}
\qquad pH = -\log[H^+]
$$

Excès **basique** :
$$
[OH^-] = \frac{n_{OH^-,\text{excès}}}{V_a + V_b}
\qquad pH = 14 + \log[OH^-]
$$
:::

:::remarque Exemple
$V_a = 20$ mL de $HCl$ 0,1 titré par 30 mL de $NaOH$ 0,1 :
$n_a = 2$ mmol, $n_b = 3$ mmol → excès de base de 1 mmol dans 50 mL :
$$
[OH^-] = \frac{1}{50} = 0{,}02\ \text{mol·L}^{-1}
\Rightarrow pH = 14 + \log 0{,}02 = 12{,}3
$$
:::

## Courbe de dosage

:::formule Zones de la courbe $pH = f(V_b)$
| Zone | Espèce dominante | Comportement du pH |
| --- | --- | --- |
| $V_b < V^{eq}$ | acide en excès | croissance lente (logarithmique) |
| $V_b = V^{eq}$ | sel neutre | **verticale** (saut de plusieurs unités) |
| $V_b > V^{eq}$ | base en excès | croissance lente → plateau vers pH de la base |

Le **point d’équivalence** est au milieu de la portion verticale ; son abscisse est $V^{eq}$.
:::

:::formule Choix de l’indicateur
| Dosage | $pH_{\text{éq}}$ | Indicateur adapté |
| --- | --- | --- |
| Acide fort / base forte | 7 | bleu de bromothymol (6,0 – 7,6), tournesol |
| Acide fort / base faible | < 7 | rouge de méthyle, hélianthine |
| Acide faible / base forte | > 7 | phénolphtaléine (8 – 10) |

Critère : la **zone de virage** doit être comprise dans la portion **verticale** de la courbe. Pour un dosage acide fort / base forte assez concentré, le saut est grand (environ de pH 4 à pH 10) et la phénolphtaléine convient aussi, mais le bleu de bromothymol reste le mieux centré.
:::

:::remarque Précision du dosage
Plus la portion verticale est étendue et raide, plus le dosage est précis : quelques gouttes suffisent à franchir plusieurs unités de pH. Le saut est d’autant plus grand que les solutions sont concentrées.
:::
