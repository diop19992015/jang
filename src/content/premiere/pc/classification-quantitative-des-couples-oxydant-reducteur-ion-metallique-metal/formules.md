## La force électromotrice

:::formule Formules principales
$$
\mathcal{E} = \mathcal{E}_{\text{cathode}} - \mathcal{E}_{\text{anode}} \quad [\mathrm{V}]
$$

$$
\mathcal{E}^{\circ}_{\text{cell}} = \mathcal{E}^{\circ}(\mathrm{Ox}) - \mathcal{E}^{\circ}(\mathrm{Red})
$$

(où $\mathrm{Ox}$ = forme oxydante du couple réduit à la cathode, $\mathrm{Red}$ = forme réduite du couple oxydé à l’anode)

| Grandeur | Symbole | Unité | Sens |
| --- | --- | --- | --- |
| Force électromotrice | $\mathcal{E}$ | **volt (V)** | $> 0$ : sens écrit spontané |
| Potentiel standard | $\mathcal{E}^{\circ}$ | volt (V) | conditions : 298 K, 1 M, 1 bar |
| Intensité du courant | $I$ | ampère (A) | ne pas confondre avec $\mathcal{E}$ |
:::

:::remarque Fem de la pile Daniell, pas à pas
Cathode : $\mathrm{Cu^{2+} + 2e^- \rightarrow Cu}$, $\mathcal{E}^{\circ} = +0{,}34\ \mathrm{V}$.
Anode : $\mathrm{Zn \rightarrow Zn^{2+} + 2e^-}$, $\mathcal{E}^{\circ}(\mathrm{Zn^{2+}/Zn}) = -0{,}76\ \mathrm{V}$.

$$
\mathcal{E}^{\circ} = (+0{,}34) - (-0{,}76) = +1{,}10\ \mathrm{V}
$$

Borne **+** : cuivre ; borne **−** : zinc ; $\mathcal{E}^{\circ} > 0$ → réaction spontanée.
:::

## Les potentiels standard à connaître

:::formule Tableau de référence (en volts)
| Couple $\mathrm{Ox/Red}$ | $\mathcal{E}^{\circ}$ (V) | Remarque |
| --- | --- | --- |
| $\mathrm{Al^{3+}/Al}$ | $-1{,}66$ | très bon réducteur (Al) |
| $\mathrm{Zn^{2+}/Zn}$ | $-0{,}76$ | borne négative de Daniell |
| $\mathrm{Fe^{2+}/Fe}$ | $-0{,}44$ | avant $\mathrm{H_2}$ : dégage $\mathrm{H_2}$ |
| $\mathrm{Ni^{2+}/Ni}$ | $-0{,}25$ | |
| $\mathrm{H^+/H_2}$ | $0{,}00$ | **référence (ESH)** |
| $\mathrm{Cu^{2+}/Cu}$ | $+0{,}34$ | borne positive de Daniell |
| $\mathrm{I_2/I^-}$ | $+0{,}54$ | |
| $\mathrm{Fe^{3+}/Fe^{2+}}$ | $+0{,}77$ | attention : couple **ionique** |
| $\mathrm{Ag^+/Ag}$ | $+0{,}80$ | bon oxydant $\mathrm{Ag^+}$ |
| $\mathrm{Br_2/Br^-}$ | $+1{,}09$ | |
| $\mathrm{Cl_2/Cl^-}$ | $+1{,}36$ | |
| $\mathrm{MnO_4^-/Mn^{2+}}$ (milieu acide) | $+1{,}51$ | oxydant du dosage (C9) |
:::

:::formule Tableau de lecture rapide
| Si $\mathcal{E}^{\circ}$ du couple… | Alors la forme $\mathrm{Ox}$ est… | La forme $\mathrm{Red}$ est… |
| --- | --- | --- |
| $> 0$ (après $\mathrm{H_2}$) | un bon **oxydant** | un réducteur faible |
| $= 0$ | référence | référence |
| $< 0$ (avant $\mathrm{H_2}$) | un oxydant faible | un bon **réducteur** (métal qui dégage $\mathrm{H_2}$) |
:::

## Calculs types

:::formule Exemples d’évaluations
| Réaction | Calcul | $\mathcal{E}^{\circ}$ | Spontanée ? |
| --- | --- | --- | --- |
| $\mathrm{Zn + Cu^{2+}}$ | $(+0{,}34) - (-0{,}76)$ | $+1{,}10\ \mathrm{V}$ | **oui** |
| $\mathrm{Cu + Zn^{2+}}$ | $(-0{,}76) - (+0{,}34)$ | $-1{,}10\ \mathrm{V}$ | non |
| $\mathrm{Fe + Cu^{2+}}$ | $(+0{,}34) - (-0{,}44)$ | $+0{,}78\ \mathrm{V}$ | **oui** |
| $\mathrm{Cu + 2\,Ag^+}$ | $(+0{,}80) - (+0{,}34)$ | $+0{,}46\ \mathrm{V}$ | **oui** |
| $\mathrm{Zn + 2\,H^+}$ | $(0{,}00) - (-0{,}76)$ | $+0{,}76\ \mathrm{V}$ | **oui** |
| $\mathrm{Cu + 2\,H^+}$ | $(0{,}00) - (+0{,}34)$ | $-0{,}34\ \mathrm{V}$ | non |
| $\mathrm{Cl_2 + 2\,Fe^{2+}}$ | $(+1{,}36) - (+0{,}77)$ | $+0{,}59\ \mathrm{V}$ | **oui** |
:::

:::remarque Empilement de piles
En série (même sens) :

$$
\mathcal{E}_{\text{tot}} = \mathcal{E}_1 + \mathcal{E}_2 + \dots
$$

3 éléments Daniell : $3 \times 1{,}10 = 3{,}30\ \mathrm{V}$. Si on empile **à l’envers**, les tensions se **soustraient** : 2 éléments opposés → $1{,}10 - 1{,}10 = 0\ \mathrm{V}$ (aucun courant).
:::

## L’électrode à hydrogène

:::formule Schéma de l’ESH
| Composant | Rôle |
| --- | --- |
| Lame de **platine** | surface d’échange des électrons (inerte) |
| Solution $\mathrm{H^+}$ à $1\ \mathrm{mol\cdot L^{-1}}$ | forme oxydante du couple |
| $\mathrm{H_2}$ à $1\ \mathrm{bar}$ | forme réduite du couple |
| Potentiel conventionnel | $\mathcal{E}^{\circ} = 0{,}00\ \mathrm{V}$ à 298 K |
:::

:::remarque À quoi sert la référence ?
Un potentiel **absolu** ne se mesure pas : seule une **différence** se mesure. En fixant $\mathcal{E}^{\circ}(\mathrm{H^+/H_2}) = 0{,}00\ \mathrm{V}$, on transforme chaque mesure de fem en **potentiel de demi-pile** : $\mathcal{E}^{\circ}(\mathrm{Cu^{2+}/Cu}) = 0{,}34\ \mathrm{V}$ signifie « 0,34 V au-dessus de l’électrode à hydrogène ». Tous les tableaux de potentiels reposent sur cette convention.
:::

:::remarque Phrase de conclusion type
« La force électromotrice mesure l’écart de réactivité entre deux couples : plus cet écart est grand, plus le transfert d’électrons est « favorable » et plus la tension est élevée. La classification quantitative n’est donc que la mesure chiffrée de la classification qualitative — d’où le lien direct entre $\mathcal{E}^{\circ} > 0$ et le sens de la réaction. »
:::
