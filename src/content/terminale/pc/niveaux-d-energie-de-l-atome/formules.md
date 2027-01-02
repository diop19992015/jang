## Quantification et transitions

:::formule Énergie du photon émis ou absorbé
$$
\boxed{h\,\nu = E_p - E_q}
\qquad
\nu = \frac{E_p - E_q}{h} \quad (\text{Hz})
$$

$$
\lambda = \frac{h\,c}{E_p - E_q} \quad (\text{m})
\qquad
\lambda\ (\text{nm}) = \frac{1240}{\Delta E\ (\text{eV})}
$$

| Grandeur | Unité |
| --- | --- |
| $E$, $\Delta E$ | J ou eV |
| $\nu$ | Hz |
| $\lambda$ | m (ou nm) |
| $h$ | $6{,}63 \times 10^{-34}$ J·s |
:::

:::formule Sens des transitions
| Transition | Sens | Phénomène |
| --- | --- | --- |
| $E_p \to E_q$ avec $E_p > E_q$ | descente | **émission** d’un photon |
| $E_q \to E_p$ avec $E_p > E_q$ | montée | **absorption** d’un photon |

$\Delta E = |E_p - E_q|$ : l’énergie du photon est **toujours** l’écart des niveaux.
:::

## Niveaux de l’hydrogène

:::formule Niveaux d’énergie de l’hydrogène
$$
\boxed{E_n = -\frac{13{,}6}{n^{2}}\ \text{eV}}, \qquad n = 1, 2, 3, \dots
$$

| $n$ | $E_n$ (eV) | Écart avec $n = 1$ |
| --- | --- | --- |
| 1 | $-13{,}6$ | — |
| 2 | $-3{,}40$ | 10,2 eV |
| 3 | $-1{,}51$ | 12,1 eV |
| 4 | $-0{,}85$ | 12,75 eV |
| $\infty$ | 0 (ionisation) | 13,6 eV |
:::

:::formule Transitions de Balmer (visible)
$$
\Delta E = 13{,}6\left(\frac{1}{q^{2}} - \frac{1}{p^{2}}\right) \ \text{eV}, \qquad q = 2,\ p \geq 3
$$

$$
\frac{1}{\lambda} = R_H\left(\frac{1}{q^{2}} - \frac{1}{p^{2}}\right), \qquad R_H \approx 1{,}10 \times 10^{7}\ \text{m}^{-1} \ (\text{constante de Rydberg})
$$

| Transition | $\Delta E$ (eV) | $\lambda$ (nm) | Couleur |
| --- | --- | --- | --- |
| 3 → 2 | 1,89 | 656 | rouge ($H_\alpha$) |
| 4 → 2 | 2,55 | 486 | bleu-vert ($H_\beta$) |
| 5 → 2 | 2,86 | 434 | bleu-violet ($H_\gamma$) |
| 6 → 2 | 3,02 | 410 | violet ($H_\delta$) |
:::

:::remarque Vers le continuum
Plus $p$ augmente, plus les raies de Balmer se rapprochent, jusqu’à converger vers la limite de 364,6 nm ($p = \infty$) : au-delà, l’électron n’est plus lié, le spectre devient continu.
:::

## Spectres

:::formule Les trois types de spectres
| Type | Aspect | Origine |
| --- | --- | --- |
| Continu | dégradé sans interruption | corps chaud (thermique) |
| Émission | raies claires sur fond noir | gaz excité (décharge, arc) |
| Absorption | raies sombres sur continuum | lumière traversant un gaz froid |

Pour un même élément : **raies d’absorption = raies d’émission** (mêmes transitions).
:::

:::formule Longueurs d’onde du spectre visible
$$
\text{Violet} \approx 400\ \text{nm}, \quad
\text{Bleu} \approx 450\ \text{nm}, \quad
\text{Vert} \approx 520\ \text{nm}, \quad
\text{Jaune} \approx 580\ \text{nm}, \quad
\text{Rouge} \approx 700\ \text{nm}
$$

$$
E\ (\text{eV}) = \frac{1240}{\lambda\ (\text{nm})}
$$
:::

:::remarque Utilité de l’analyse spectrale
Chaque élément possède un spectre unique : en comparant les raies observées à une table de référence, on identifie les espèces présentes. Applications : composition des étoiles (méthode de Kirchhoff), contrôle des métaux dans les sols et les eaux, contrôle qualité de l’acier — autant d’usages où la physique quantique devient un outil de mesure.
:::
