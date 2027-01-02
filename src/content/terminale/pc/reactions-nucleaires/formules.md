## Masse et énergie

:::formule Équivalence masse-énergie
$$
\boxed{E = \Delta m\,c^{2}} \quad (\text{J})
$$

| Grandeur | Unité |
| --- | --- |
| $\Delta m$ | kg |
| $c$ | $3{,}00 \times 10^{8}$ m·s$^{-1}$ |
| $E$ | J |
:::

:::formule Unités nucléaires
$$
1\ \text{u} = 1{,}66 \times 10^{-27}\ \text{kg} = 931{,}5\ \text{MeV}/c^{2}
$$

$$
1\ \text{MeV} = 1{,}60 \times 10^{-13}\ \text{J}, \qquad
1\ \text{eV} = 1{,}60 \times 10^{-19}\ \text{J}
$$

Raccourci : $\Delta m$ en u $\times$ 931,5 = $E$ en MeV.
:::

:::formule Énergie de liaison
$$
\boxed{E_b = \left[Z\,m_p + N\,m_n - m_{\text{noyau}}\right]c^{2}}
$$

$$
\varepsilon = \frac{E_b}{A} \quad (\text{MeV par nucléon})
$$

| Grandeur | Unité |
| --- | --- |
| $E_b$ | J ou MeV |
| $m_p = 1{,}007276$ u | masse du proton |
| $m_n = 1{,}008665$ u | masse du neutron |
:::

:::remarque Maximum de stabilité
$\varepsilon \approx 8{,}8$ MeV pour $A \approx 60$ (fer, nickel). Les noyaux légers gagnent de l’énergie en **fusionnant**, les très lourds ($A > 200$) en **fissionnant** : les deux voies conduisent vers le maximum de la courbe d’Aston ($-E_b/A$ en fonction de $A$).
:::

## Radioactivité

:::formule Les trois rayonnements
| Rayonnement | Composition | Charge | Arrêt |
| --- | --- | --- | --- |
| $\alpha$ | noyau ${}^{4}_{2}\text{He}$ | $+2e$ | feuille de papier, peau |
| $\beta^-$ | électron ${}^{\;0}_{-1}\text{e}$ | $-e$ | quelques mm d’aluminium |
| $\beta^+$ | positon ${}^{0}_{1}\text{e}$ | $+e$ | quelques mm d’aluminium |
| $\gamma$ | photon | 0 | cm de plomb ou béton |

Lois de Soddy : conservation du nombre de masse $A$ et du nombre de charge $Z$.
:::

:::formule Loi de décroissance
$$
\boxed{N(t) = N_{0}\,e^{-\lambda t}}
\qquad
\boxed{A(t) = \lambda\,N(t) = A_{0}\,e^{-\lambda t}}
$$

| Grandeur | Unité SI |
| --- | --- |
| $N$ | nombre de noyaux |
| $\lambda$ | s$^{-1}$ |
| $A$ | becquerel (Bq) = s$^{-1}$ |
| $1\ \text{Ci}$ (curie) | $3{,}7 \times 10^{10}$ Bq |
:::

:::formule Demi-vie
$$
\boxed{T_{1/2} = \frac{\ln 2}{\lambda} = \frac{0{,}693}{\lambda}}
\qquad
\lambda = \frac{0{,}693}{T_{1/2}}
$$

$$
N(t) = \frac{N_{0}}{2^{n}}, \qquad n = \frac{t}{T_{1/2}}
$$

| Temps | Fraction restante |
| --- | --- |
| $T_{1/2}$ | 1/2 = 50 % |
| $2T_{1/2}$ | 1/4 = 25 % |
| $3T_{1/2}$ | 1/8 = 12,5 % |
| $10T_{1/2}$ | $\approx 0{,}1\ \%$ |

Datation : $t = \dfrac{T_{1/2}}{\ln 2}\ln\dfrac{A_0}{A}$.
:::

:::formule Exemples de demi-vies
| Radioisotope | $T_{1/2}$ | Usage |
| --- | --- | --- |
| ${}^{14}\text{C}$ | 5 730 ans | datation archéologique |
| ${}^{60}\text{Co}$ | 5,27 ans | radiothérapie, stérilisation |
| ${}^{131}\text{I}$ | 8,02 jours | médecine nucléaire (thyroïde) |
| ${}^{226}\text{Ra}$ | 1 600 ans | sources historiques |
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
| Énergie par réaction chimique (par molécule) | quelques eV |
| Énergie par kg d’${}^{235}\text{U}$ | $\sim 8 \times 10^{13}$ J |
:::

:::formule Facteur de multiplication $k$
$$
k = \frac{\text{neutrons de la génération suivante}}{\text{neutrons de la génération}}
$$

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

Température requise : $T > 10^{8}$ K (plasma confiné magnétiquement ou par implosion).
:::

## Protection et dose

:::formule Loi inverse du carré des distances
$$
\frac{\Phi_2}{\Phi_1} = \left(\frac{d_1}{d_2}\right)^{2}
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

$w_R$ : facteur de pondération ($\gamma$ : 1 ; $\beta$ : 1 ; $\alpha$ : 20).
:::

:::remarque Les trois principes de radioprotection
1. **Justification** : toute exposition doit être justifiée par un bénéfice.
2. **Optimisation** : réduire autant que raisonnablement possible (temps, distance, écran).
3. **Limitation** : ne pas dépasser les doses réglementaires (public : 1 mSv/an en plus du naturel).
:::
