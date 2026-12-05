---
titre: Calculer une fem et classer des couples par leurs potentiels
difficulte: 1
type: entrainement
indices:
  - Écris les couples sous la forme Ox/Red et repère bien quel est le cathode (forme oxydante qui se réduit) et quel est l’anode.
  - Calcule E = E cathode − E anode, puis signe le résultat en volts.
  - Un résultat négatif signifie que le sens proposé n’est pas spontané.
---

## Énoncé

On donne les potentiels standard suivants (à 298 K, 1 mol·L⁻¹, 1 bar) :

$\mathcal{E}^{\circ}(\mathrm{Zn^{2+}/Zn}) = -0{,}76\ \mathrm{V}$ ; $\mathcal{E}^{\circ}(\mathrm{Fe^{2+}/Fe}) = -0{,}44\ \mathrm{V}$ ; $\mathcal{E}^{\circ}(\mathrm{H^+/H_2}) = 0{,}00\ \mathrm{V}$ ; $\mathcal{E}^{\circ}(\mathrm{Cu^{2+}/Cu}) = +0{,}34\ \mathrm{V}$ ; $\mathcal{E}^{\circ}(\mathrm{Ag^+/Ag}) = +0{,}80\ \mathrm{V}$.

**1.** Dire à quoi correspond exactement l’électrode à hydrogène et pourquoi on lui attribue $0{,}00\ \mathrm{V}$.

**2.** Classer les couples $\mathrm{Zn^{2+}/Zn}$, $\mathrm{Fe^{2+}/Fe}$, $\mathrm{H^+/H_2}$, $\mathrm{Cu^{2+}/Cu}$, $\mathrm{Ag^+/Ag}$ dans l’ordre **croissant** de potentiel, puis en déduire quel métal est le meilleur réducteur et quel ion est le meilleur oxydant.

**3.** Calculer la fem d’une pile composée d’une lame de **fer** et d’une lame d’**argent** plongées respectivement dans des solutions de $\mathrm{FeSO_4}$ et $\mathrm{AgNO_3}$. Identifier les bornes (+ et −).

**4.** Écrire la réaction globale de cette pile et donner la valeur de $\mathcal{E}^{\circ}$ pour le sens inverse.

**5.** Une pile relie le zinc et l’argent. Calculer sa fem et dire si la réaction $\mathrm{Ag + Zn^{2+} \rightarrow Ag^+ + Zn}$ est spontanée.

## Solution

**1.** L’**électrode à hydrogène** (ESH) est constituée d’une lame de platine noircie au platine, plongée dans une solution d’acide dont $\mathrm{[H^+]} = 1\ \mathrm{mol\cdot L^{-1}}$, en présence d’hydrogène gazeux à la pression de 1 bar, à la température de 298 K. Le platine, inerte, ne fait qu’assurer l’échange des électrons entre $\mathrm{H^+}$ et $\mathrm{H_2}$. On lui attribue $0{,}00\ \mathrm{V}$ car **aucun potentiel absolu n’est mesurable** : seule une différence de potentiel entre deux électrodes l’est. La référence est donc **conventionnelle** et sert d’origine à l’échelle des potentiels standard.

**2.** Classement croissant :

$$
\mathrm{Zn^{2+}/Zn}\ (-0{,}76) < \mathrm{Fe^{2+}/Fe}\ (-0{,}44) < \mathrm{H^+/H_2}\ (0{,}00) < \mathrm{Cu^{2+}/Cu}\ (+0{,}34) < \mathrm{Ag^+/Ag}\ (+0{,}80)
$$

- Le couple au potentiel le plus **bas** donne la meilleure forme réduite : le **zinc $\mathrm{Zn}$ est le meilleur réducteur** de la liste (il est placé le plus loin avant $\mathrm{H_2}$).
- Le couple au potentiel le plus **élevé** donne la meilleure forme oxydante : l’**ion argent $\mathrm{Ag^+}$ est le meilleur oxydant** de la liste.

**3.** L’ion argent se réduit (cathode, borne **+**) et le fer s’oxyde (anode, borne **−**) :

$$
\mathcal{E}^{\circ} = \mathcal{E}^{\circ}(\mathrm{Ag^+/Ag}) - \mathcal{E}^{\circ}(\mathrm{Fe^{2+}/Fe}) = (+0{,}80) - (-0{,}44) = +1{,}24\ \mathrm{V}
$$

La fem vaut **1,24 V** : borne **+** = argent $\mathrm{Ag}$, borne **−** = fer $\mathrm{Fe}$.

**4.** Demi-équations : $\mathrm{Fe \rightarrow Fe^{2+} + 2\,e^-}$ (oxydation) et $\mathrm{Ag^+ + e^- \rightarrow Ag}$ (réduction) ; PPCM de 2 et 1 = 2 électrons :

$$
\mathrm{Fe + 2\,Ag^+ \rightarrow Fe^{2+} + 2\,Ag}
$$

Pour le sens **inverse** ($\mathrm{Fe^{2+} + 2\,Ag \rightarrow Fe + 2\,Ag^+}$), on inverse la soustraction :

$$
\mathcal{E}^{\circ}_{\text{inverse}} = -1{,}24\ \mathrm{V}
$$

Comme cette valeur est **négative**, le sens inverse n’est pas spontané : l’argent métallique ne peut pas réduire $\mathrm{Fe^{2+}}$.

**5.** Pile zinc/argent : $\mathcal{E}^{\circ} = (+0{,}80) - (-0{,}76) = +1{,}56\ \mathrm{V}$.

La fem vaut **1,56 V** pour la réaction $\mathrm{Zn + 2\,Ag^+ \rightarrow Zn^{2+} + 2\,Ag}$. Pour la réaction proposée ($\mathrm{Ag + Zn^{2+} \rightarrow Ag^+ + Zn}$, qui est le sens **inverse**), $\mathcal{E}^{\circ} = -1{,}56\ \mathrm{V} < 0$ : elle **n’est pas spontanée**.

:::remarque À retenir
Toujours $\mathcal{E} = \mathcal{E}_{\text{cathode}} - \mathcal{E}_{\text{anode}}$ en **volts** ; $\mathcal{E} > 0$ → spontané, $\mathcal{E} < 0$ → sens inverse. Potentiel bas = bon réducteur (forme réduite) ; potentiel haut = bon oxydant (forme oxydante).
:::
