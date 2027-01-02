## Radioactivité

:::formule Notation nucléaire
$$
{}^{A}_{Z}\text{X}
\qquad
A = Z + N
$$

| Grandeur | Signification |
| --- | --- |
| $Z$ | nombre de protons (numéro atomique) |
| $N$ | nombre de neutrons |
| $A$ | nombre de nucléons (masse) |
:::

:::formule Loi de décroissance
$$
\boxed{N(t) = N_{0}\,e^{-\lambda t}}
$$

$$
\boxed{A(t) = \lambda\,N(t) = A_{0}\,e^{-\lambda t}}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Nombre de noyaux | $N$ | sans unité |
| Constante de décroissance | $\lambda$ | s$^{-1}$ |
| Activité | $A$ | becquerel (Bq) = s$^{-1}$ |

$1\ \text{Ci} = 3{,}7 \times 10^{10}$ Bq (curie, ancienne unité).
:::

:::formule Demi-vie
$$
\boxed{T_{1/2} = \frac{\ln 2}{\lambda} = \frac{0{,}693}{\lambda}}
\qquad
\lambda = \frac{0{,}693}{T_{1/2}}
$$

$$
N(t) = \frac{N_{0}}{2^{n}},
\qquad
n = \frac{t}{T_{1/2}}
$$

| Temps écoulé | Fraction restante |
| --- | --- |
| $T_{1/2}$ | 1/2 = 50 % |
| $2T_{1/2}$ | 1/4 = 25 % |
| $3T_{1/2}$ | 1/8 = 12,5 % |
| $10T_{1/2}$ | $\approx 0{,}1$ % |
:::

:::formule Exemples de demi-vies
| Radioisotope | $T_{1/2}$ | Usage |
| --- | --- | --- |
| ${}^{14}\text{C}$ | 5 730 ans | datation archéologique |
| ${}^{60}\text{Co}$ | 5,27 ans | radiothérapie, stérilisation |
| ${}^{131}\text{I}$ | 8,02 jours | médecine nucléaire |
| ${}^{226}\text{Ra}$ | 1 600 ans | sources historiques |
:::

:::remarque Les trois rayonnements
| Rayonnement | Composition | Charge | Arrêt |
| --- | --- | --- | --- |
| $\alpha$ | noyau ${}^{4}_{2}\text{He}$ | $+2e$ | feuille de papier |
| $\beta^-$ | électron | $-e$ | quelques mm d’aluminium |
| $\beta^+$ | positon | $+e$ | quelques mm d’aluminium |
| $\gamma$ | photon | 0 | cm de plomb ou béton |
:::

## Défaut de masse et énergie

:::formule Équivalence masse-énergie
$$
\boxed{E = \Delta m\,c^{2}} \quad (\text{J})
$$

$$
1\ \text{u} = 1{,}66 \times 10^{-27}\ \text{kg} = 931{,}5\ \text{MeV}/c^{2}
\qquad
1\ \text{MeV} = 1{,}60 \times 10^{-13}\ \text{J}
$$

Raccourci : $\Delta m$ (en u) × 931,5 = $E$ (en MeV).
:::

:::formule Énergie de liaison
$$
\boxed{E_b = \left[Z\,m_p + N\,m_n - m_{\text{noyau}}\right]c^{2}}
$$

$$
\varepsilon = \frac{E_b}{A} \quad (\text{MeV par nucléon})
$$

| Grandeur | Valeur |
| --- | --- |
| $m_p$ | 1,007276 u |
| $m_n$ | 1,008665 u |
| $\varepsilon$ maximale | ≈ 8,8 MeV pour $A \approx 60$ |
:::

:::remarque Maximum de stabilité
Les noyaux légers libèrent de l’énergie en **fusionnant**, les très lourds ($A > 200$ environ) en **fissionnant** : dans les deux cas, on obtient des noyaux dont l’énergie de liaison par nucléon est plus grande, plus proches du maximum ($A \approx 60$).
:::

## Fission et fusion

:::formule Fission de l’uranium 235
$$
{}^{235}_{92}\text{U} + {}^{1}_{0}\text{n} \rightarrow
{}^{141}_{56}\text{Ba} + {}^{92}_{36}\text{Kr} + 3\,{}^{1}_{0}\text{n} + \approx 200\ \text{MeV}
$$

| Grandeur | Ordre de grandeur |
| --- | --- |
| Énergie par fission | $200\ \text{MeV} = 3{,}2 \times 10^{-11}$ J |
| Énergie par réaction chimique | quelques eV |
| Énergie par kg d’${}^{235}\text{U}$ | $\sim 8 \times 10^{13}$ J |
:::

:::formule Facteur de multiplication $k$
| $k$ | Régime |
| --- | --- |
| $k < 1$ | sous-critique : la réaction s’éteint |
| $k = 1$ | critique : réacteur stable |
| $k > 1$ | surcritique : croissance (explosion si non maîtrisée) |

Barres de commande (Cd, B) : absorbent les neutrons pour maintenir $k = 1$.
:::

:::formule Fusion deutérium-tritium
$$
{}^{2}_{1}\text{H} + {}^{3}_{1}\text{H} \rightarrow {}^{4}_{2}\text{He} + {}^{1}_{0}\text{n} + 17{,}6\ \text{MeV}
$$

Température requise : $T > 10^{8}$ K (plasma confiné par champ magnétique ou par implosion).
:::

## Protection

:::formule Loi inverse du carré des distances
$$
\Phi = \frac{\Phi_{0}}{d^{2}}
$$

Doubler la distance divise le débit de dose par **4** ; le tripler le divise par 9.
:::

:::formule Doses
$$
\text{Dose absorbée : } D = \frac{E_{\text{absorbé}}}{m} \quad (\text{gray, Gy = J/kg})
$$

$$
\text{Dose équivalente : } H = D \times w_{R} \quad (\text{sievert, Sv})
$$

$w_R$ : facteur de pondération ($\gamma$ et $\beta$ : 1 ; $\alpha$ : 20).
:::

:::remarque Les trois principes de radioprotection
1. **Justification** : toute exposition doit être justifiée par un bénéfice.
2. **Optimisation** : réduire autant que raisonnablement possible (temps, distance, écran).
3. **Limitation** : ne pas dépasser les doses réglementaires.
:::
