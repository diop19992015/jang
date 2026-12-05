## Le dispositif et ses règles

:::formule Schéma électrique
| Élément | Rôle |
| --- | --- |
| Générateur (courant continu) | impose le **sens** du flux d’électrodes |
| Cathode (**−**) | **réduction** : les $e^-$ arrivent du générateur |
| Anode (**+**) | **oxydation** : les $e^-$ repartent vers le générateur |
| Électrolyte (fondu ou solution) | conduit par les **ions**, ferme le circuit |
:::

:::formule Pile / électrolyse, le résumé
$$
\text{Pile : } \mathrm{Ox} + \mathrm{Red} \rightarrow \text{courant} \qquad \text{Électrolyse : } \text{courant} \rightarrow \mathrm{Ox} + \mathrm{Red}
$$

| | Anode | Cathode | Réaction |
| --- | --- | --- | --- |
| Pile | **−** | **+** | spontanée, $\mathcal{E} > 0$ |
| Électrolyse | **+** | **−** | non spontanée, $\mathcal{E} < 0$ |
:::

:::remarque Ce qui ne change jamais
Quelle que soit la disposition : **anode = oxydation** (les électrons **quittent** l’électrode) et **cathode = réduction** (les électrons **y arrivent**). Seule la polarité attribuée par le générateur s’inverse.
:::

## Les réactions aux électrodes

:::formule Ordre de réduction (cathode)
$$
\mathrm{Ag^+ > Cu^{2+} > H^+ > Zn^{2+} > Al^{3+}}
$$

L’espèce **la première** de cet ordre est réduite en premier, même si elle est minoritaire.
:::

:::formule Ordre d’oxydation (anode)
$$
\mathrm{I^- > Br^- > Cl^- > OH^- > F^-,\ NO_3^-,\ SO_4^{2-}}
$$

- $\mathrm{Cl^-}$ présent et concentré → $\mathrm{Cl_2}$ (chlore-soude).
- Sinon $\mathrm{H_2O}$ / $\mathrm{OH^-}$ → $\mathrm{O_2}$.
- $\mathrm{SO_4^{2-}}$, $\mathrm{NO_3^-}$ : **jamais** oxydés en conditions ordinaires.
:::

:::formule Tableau des réactions typiques
| Substance | Cathode (−) | Anode (+) | Global |
| --- | --- | --- | --- |
| $\mathrm{NaCl}$ fondu | $\mathrm{Na^+ + e^- \rightarrow Na}$ | $\mathrm{2\,Cl^- \rightarrow Cl_2 + 2e^-}$ | $\mathrm{2\,NaCl \rightarrow 2\,Na + Cl_2}$ |
| $\mathrm{NaCl}$ aq. | $\mathrm{2\,H_2O + 2e^- \rightarrow H_2 + 2OH^-}$ | $\mathrm{2\,Cl^- \rightarrow Cl_2 + 2e^-}$ | $\mathrm{2\,NaCl + 2\,H_2O \rightarrow H_2 + Cl_2 + 2\,NaOH}$ |
| $\mathrm{CuSO_4}$ aq. | $\mathrm{Cu^{2+} + 2e^- \rightarrow Cu}$ | $\mathrm{2\,H_2O \rightarrow O_2 + 4H^+ + 4e^-}$ | $\mathrm{2\,CuSO_4 + 2\,H_2O \rightarrow 2\,Cu + O_2 + 2\,H_2SO_4}$ |
| $\mathrm{H_2SO_4}$ dil. | $\mathrm{2\,H^+ + 2e^- \rightarrow H_2}$ | $\mathrm{2\,H_2O \rightarrow O_2 + 4H^+ + 4e^-}$ | $\mathrm{2\,H_2O \rightarrow 2\,H_2 + O_2}$ |
| $\mathrm{AgNO_3}$ aq. | $\mathrm{Ag^+ + e^- \rightarrow Ag}$ | $\mathrm{2\,H_2O \rightarrow O_2 + 4H^+ + 4e^-}$ | $\mathrm{4\,AgNO_3 + 2\,H_2O \rightarrow 4\,Ag + O_2 + 4\,HNO_3}$ |
:::

## Le bilan quantitatif

:::formule Formules et unités
| Formule | Unités | Remarque |
| --- | --- | --- |
| $Q = I \times t$ | C = **A × s** | $t$ doit être en secondes : 1 min = 60 s |
| $n = \dfrac{Q}{z \times F}$ | mol = C / (C·mol⁻¹) | $F = 96\,500\ \mathrm{C\cdot mol^{-1}}$ |
| $m = n \times M$ | g | $M$ en g·mol⁻¹ |
| $m = \dfrac{M \times I \times t}{z \times F}$ | g | formule synthétique |
| $c = n / V$ | mol·L⁻¹ | si l’on demande la concentration |
:::

:::formule Tableau de calcul type ($\mathrm{Cu^{2+} + 2e^- \rightarrow Cu}$)
| Étape | Calcul | Résultat |
| --- | --- | --- |
| Durée | $t = 10\ \mathrm{min} \times 60$ | $600\ \mathrm{s}$ |
| Charge | $Q = 2{,}0 \times 600$ | $1\,200\ \mathrm{C}$ |
| Quantité de matière | $n = \dfrac{1\,200}{2 \times 96\,500}$ | $6{,}2 \times 10^{-3}\ \mathrm{mol}$ |
| Masse (Cu = 64 g·mol⁻¹) | $m = 6{,}2 \times 10^{-3} \times 64$ | $0{,}40\ \mathrm{g}$ |
:::

:::formule Comparaison à charge égale ($Q = 1\,200\ \mathrm{C}$)
| Ion | $z$ | $m = \dfrac{M \times Q}{z \times F}$ | Masse déposée |
| --- | --- | --- | --- |
| $\mathrm{Ag^+}$ ($M = 108$) | 1 | $\dfrac{108 \times 1\,200}{96\,500}$ | **1,34 g** |
| $\mathrm{Cu^{2+}}$ ($M = 64$) | 2 | $\dfrac{64 \times 1\,200}{2 \times 96\,500}$ | **0,40 g** |
| $\mathrm{Cu^{2+}}$ vs $\mathrm{Ag^+}$ | — | $\dfrac{M}{z}$ : 32 vs 108 | l’argent dépose 3,4 fois plus |
:::

:::remarque Contrôles rapides
- Un dépôt de **0,40 g** en 10 min à 2 A : ordre de grandeur plausible (quelques milligrammes à quelques grammes).
- Si les temps sont donnés en **minutes** et que le résultat est 60 fois trop grand → conversion oubliée.
- L’électrolyse de l’eau donne deux fois plus de $\mathrm{H_2}$ que d’$\mathrm{O_2}$ : si un calcul inverse ce rapport, l’équation est mal écrite.
:::

## Applications industrielles

:::formule Les cinq grands procédés
| Procédé | Électrolyse de… | Produits | Usage |
| --- | --- | --- | --- |
| Chlore-soude | $\mathrm{NaCl}$ aqueux | $\mathrm{Cl_2}$, $\mathrm{H_2}$, $\mathrm{NaOH}$ | traitement de l’eau, soude |
| Hall-Héroult | $\mathrm{Al_2O_3}$ fondu ($\mathrm{Na_3AlF_6}$) | $\mathrm{Al}$ | aluminium |
| Raffinage du cuivre | anode $\mathrm{Cu}$ impur | $\mathrm{Cu}$ > 99,99 % à la cathode | câbles |
| Dépôt électrolytique | solution d’or/argent/chrome | couche fine sur pièce | bijoux, outillage |
| Eau oxygénée | cathode à forte densité | $\mathrm{H_2O_2}$ | blanchiment, asepsie |
:::

:::remarque Prophylaxie de la corrosion
La corrosion est une **oxydation** du fer par $\mathrm{O_2}$ et $\mathrm{H_2O}$. On la freine par la **peinture**, le **zincage**, et surtout les **anodes sacrificielles** : un métal plus réactif (zinc, magnésium) est relié à la structure et se corrode **à la place** du fer — c’est le principe de la protection cathodique appliqué aux coques de navires et aux canalisations enterrées.
:::

:::remarque Phrase de synthèse
« L’électrolyse applique à l’échelle industrielle la règle du chapitre C7 : on sépare un couple, on impose un courant, et chaque électrode ne fait qu’une seule chose — oxyder ou réduire. Le bilan quantitatif n’est que la traduction chiffrée de cette séparation : charge → électrons → quantité de matière → masse, avec $F$ pour conversion. »
:::
