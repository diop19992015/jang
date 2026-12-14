---
titre: P4. Calorimétrie
accroche: Chaleur et température · Quantité de chaleur, calorimètre · Chaleur latente
series: S1, S2, S3, S4, S5, STIDD
ordre: 15
duree: 60
demo: false
objectifs:
  - Chaleur et température
  - Quantité de chaleur, calorimètre
  - Chaleur latente
---

## L’essentiel du chapitre

:::formule Chaleur sensible (variation de température)
$$
Q = m c \Delta T
$$

| Grandeur | Unité SI |
| --- | --- |
| $Q$ (chaleur) | $\mathrm{J}$ |
| $m$ | $\mathrm{kg}$ |
| $c$ (capacité massique) | $\mathrm{J \cdot kg^{-1} \cdot K^{-1}}$ |
| $\Delta T = T_f - T_i$ | $\mathrm{K}$ ou ${}^{\circ}\mathrm{C}$ |

$c_{\text{eau}} = 4180\ \mathrm{J \cdot kg^{-1} \cdot K^{-1}}$.
:::

:::formule Chaleur latente (changement d’état)
$$
Q = m L
$$

| Grandeur | Unité SI |
| --- | --- |
| $L$ (chaleur latente) | $\mathrm{J \cdot kg^{-1}}$ |

$L_v(\text{eau}) = 2{,}26 \times 10^{6}\ \mathrm{J \cdot kg^{-1}}$ à $100\ {}^{\circ}\mathrm{C}$ ; $L_f(\text{eau}) = 3{,}34 \times 10^{5}\ \mathrm{J \cdot kg^{-1}}$ à $0\ {}^{\circ}\mathrm{C}$.
:::

:::formule Équation de calorimétrie
$$
Q_{\text{cédé}} + Q_{\text{reçu}} = 0
$$

Corps chaud + eau : $m_s c_s (T_f - T_{s,i}) + m_w c_w (T_f - T_{w,i}) = 0$. $T_f$ est toujours **entre** les deux températures initiales.
:::

:::formule Échelles de température
$$
\theta ({}^{\circ}\mathrm{C}) = T (\mathrm{K}) - 273{,}15 \qquad \Delta T (\mathrm{K}) = \Delta T ({}^{\circ}\mathrm{C})
$$
:::

## Méthode express

1. Convertir en SI : $m$ en $\mathrm{kg}$, $T$ en ${}^{\circ}\mathrm{C}$ (ou $\mathrm{K}$), $\Delta T = T_f - T_i$.
2. Chaleur sensible : $Q = mc\Delta T$ ; changement d’état : $Q = mL$ (pas de $\Delta T$ pendant le palier).
3. Calorimétrie : écrire $Q_{\text{cédé}} + Q_{\text{reçu}} = 0$, remplacer, résoudre $T_f$ (ou $m$ ou $c$).
4. Vérifier le signe : corps chaud → $Q < 0$ ; corps froid → $Q > 0$.
5. Vérifier que $T_f$ est bien entre les températures initiales.

:::erreur Les erreurs qui coûtent des points
1. Oublier $\frac{1}{2}$… non : ici la formule est $mc\Delta T$ — le piège est d’oublier $\Delta T$ et d’utiliser $T_f$ seule.
2. Mélanger $Q = mc\Delta T$ (variation de $T$) et $Q = mL$ (changement d’état).
3. Masse en grammes au lieu de kilogrammes.
4. Signes inversés dans l’équation de mélange ($T_f$ hors intervalle).
5. Chaleur latente en $\mathrm{kJ \cdot kg^{-1}}$ non convertie en $\mathrm{J \cdot kg^{-1}}$.
:::

## Vocabulaire

- **Température** : grandeur d’état, mesure de l’agitation thermique (${}^{\circ}\mathrm{C}$, $\mathrm{K}$).
- **Chaleur ($Q$)** : énergie échangée par effet thermique ($\mathrm{J}$).
- **Capacité massique ($c$)** : énergie pour échauffer $1\ \mathrm{kg}$ de $1\ \mathrm{K}$.
- **Calorimètre** : appareil isolé pour mesurer $Q$ par échange avec l’eau.
- **Chaleur latente ($L$)** : énergie d’un changement d’état à $T$ constante.
- **Palier** : plage de température constante pendant une transition.
- **Évaporation / vaporisation** : passage liquide → gaz ($L_v$).
