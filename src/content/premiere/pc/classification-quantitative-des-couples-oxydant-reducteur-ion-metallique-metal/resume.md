---
titre: C8. Classification quantitative des couples oxydant-réducteur ion métallique/métal
accroche: Pile Daniell et force électromotrice · Électrode à hydrogène · Potentiels standard
series: S1, S2, S3, S4, S5, STIDD
ordre: 30
duree: 60
demo: false
statut: publie
objectifs:
  - Pile Daniell et force électromotrice
  - Électrode à hydrogène
  - Potentiels standard
partie: Électrochimie
source: https://samacours.com/programmes/premiere/sciences
---

## L’essentiel du chapitre

:::formule La force électromotrice
$$
\mathcal{E} = \mathcal{E}_{\text{cathode}} - \mathcal{E}_{\text{anode}} \quad [\mathrm{V}]
$$

- **cathode** = borne **+** (réduction) ; **anode** = borne **−** (oxydation).
- Daniell : $\mathcal{E} = (+0{,}34) - (-0{,}76) = 1{,}10\ \mathrm{V}$.
:::

:::formule L’électrode à hydrogène (référence)
| Élément | Condition |
| --- | --- |
| Lame de platine | inertes, surface d’échange |
| $\mathrm{[H^+]}$ | $1\ \mathrm{mol\cdot L^{-1}}$ |
| Pression $\mathrm{H_2}$ | $1\ \mathrm{bar}$ |
| Température | $298\ \mathrm{K}$ |
| Potentiel attribué | $\mathcal{E}^{\circ}(\mathrm{H^+/H_2}) = 0{,}00\ \mathrm{V}$ |
:::

:::formule Échelle des potentiels standard (en V)
$$
\mathrm{Zn^{2+}/Zn}\ (-0{,}76) < \mathrm{Fe^{2+}/Fe}\ (-0{,}44) < \mathrm{H^+/H_2}\ (0{,}00) < \mathrm{Cu^{2+}/Cu}\ (+0{,}34)
$$

$$
< \mathrm{Fe^{3+}/Fe^{2+}}\ (+0{,}77) < \mathrm{Ag^+/Ag}\ (+0{,}80) < \mathrm{Cl_2/Cl^-}\ (+1{,}36)
$$

- Grand $\mathcal{E}^{\circ}$ → forme $\mathrm{Ox}$ est un **bon oxydant**.
- Petit $\mathcal{E}^{\circ}$ → forme $\mathrm{Red}$ est un **bon réducteur**.
:::

:::formule Prédiction
$$
\mathcal{E}^{\circ} > 0 \Rightarrow \text{réaction spontanée} \qquad \mathcal{E}^{\circ} < 0 \Rightarrow \text{sens inverse}
$$

Ex. : $\mathrm{Zn + Cu^{2+}}$ → $\mathcal{E}^{\circ} = +1{,}10\ \mathrm{V} > 0$ ✓ ; $\mathrm{Cu + Zn^{2+}}$ → $-1{,}10\ \mathrm{V}$ : impossible spontanément.
:::

## Méthode express

1. Écrire les **deux couples** en présence, sous la forme $\mathrm{Ox/Red}$.
2. Noter $\mathcal{E}^{\circ}$ de chaque couple (tableau fourni ou à connaître), **avec son signe**.
3. Calculer $\mathcal{E}^{\circ}_{\text{cell}} = \mathcal{E}^{\circ}(\text{forme oxydante}) - \mathcal{E}^{\circ}(\text{forme réduite})$, ou plus simplement $\mathcal{E}^{\circ}_{\text{cathode}} - \mathcal{E}^{\circ}_{\text{anode}}$.
4. Signer le résultat **en volts** ; si $> 0$ : spontané ; si $< 0$ : sens inverse.
5. En déduire la polarité (l’électrode de la forme réduite qui s’oxyde est la borne **−**).

:::erreur Les erreurs qui coûtent des points
1. Oublier l’**unité V** ou le **signe** du potentiel.
2. Calculer dans le mauvais ordre : $\mathcal{E}_{\text{cathode}} - \mathcal{E}_{\text{anode}}$.
3. Confondre les couples de fer : $\mathrm{Fe^{3+}/Fe^{2+}} = +0{,}77\ \mathrm{V}$ mais $\mathrm{Fe^{2+}/Fe} = -0{,}44\ \mathrm{V}$.
4. Dire « spontané » alors que $\mathcal{E}^{\circ} < 0$.
5. Oublier l’**électrode à hydrogène** quand on demande la référence à 0,00 V.
:::

## Vocabulaire

- **Force électromotrice (fem)** : différence de potentiel à vide d’une pile, en volts.
- **Potentiel standard $\mathcal{E}^{\circ}$** : potentiel d’une demi-pile rapporté à l’ESH, à 298 K, 1 mol·L⁻¹, 1 bar.
- **Électrode à hydrogène (ESH)** : référence à 0,00 V (Pt, $\mathrm{H_2}$ 1 bar, $\mathrm{H^+}$ 1 M).
- **Cathode / anode** : électrode de réduction (+) / d’oxydation (−).
- **Spontanéité** : $\mathcal{E}^{\circ} > 0$ (équivalent de $\Delta G < 0$).
- **Échelle des potentiels** : classement croissant des couples.
- **Empilement** : somme des fem d’éléments en série.
- **Demi-pile** : un couple avec son électrode et sa solution.
- **Circuit ouvert** : mesure de la fem sans courant débité.
- **Nernst** : équation reliant potentiel et concentrations (chapitre C9).
