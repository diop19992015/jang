---
titre: C10. Électrolyse, bilan quantitatif
accroche: Réactions aux électrodes · Bilan quantitatif · Applications industrielles
series: S1, S2, S3, S4, S5, STIDD
ordre: 32
duree: 60
demo: false
statut: publie
objectifs:
  - Réactions aux électrodes
  - Bilan quantitatif
  - Applications industrielles
partie: Électrochimie
source: https://samacours.com/programmes/premiere/sciences
---

:::remarque À quoi ça sert au BAC ?
L’électrolyse est le **contraire de la pile** : au lieu de produire du courant avec une réaction spontanée, on **impose** un courant pour provoquer une réaction non spontanée. Le BAC la traite en trois questions : **quel réagit à chaque électrode ?** (2 points), **calculer une masse ou une quantité de matière** avec $Q = I \times t$ et $m = n \times M$ (3 points), puis **citer des applications industrielles** (1 à 2 points). Les unités (A, s, C, mol·L⁻¹, g) sont le nerf du sujet : la moitié des copies se trompe sur $\mathrm{mL}$ ou $\mathrm{min}$.
:::

## Le principe de l’électrolyse

:::definition Électrolyse
Une **électrolyse** est la décomposition d’un composé (fondue ou en solution) par le passage d’un **courant continu** : on **impose** le sens du transfert d’électrons pour forcer une réaction **non spontanée**.
:::

:::formule Pile ou électrolyse ?
| | **Pile** | **Électrolyse** |
| --- | --- | --- |
| Énergie | chimique → **électrique** | électrique → **chimique** |
| Réaction | **spontanée** ($\mathcal{E} > 0$) | **forcée**, non spontanée ($\mathcal{E} < 0$) |
| Rôle des électrodes | produire le courant | **imposer** la réaction |
| Anode | borne **−** (oxydation) | borne **+** du générateur (oxydation) |
| Cathode | borne **+** (réduction) | borne **−** du générateur (réduction) |
:::

:::formule Les deux règles inchangées
$$
\boxed{\text{Anode : oxydation (les } e^- \text{ partent)} \qquad \text{Cathode : réduction (les } e^- \text{ arrivent)}}
$$

Seule la **polarité** change : en électrolyse, l’**anode est positive** (reliée au **+** du générateur) et la **cathode négative**. Les électrons circulent **du générateur vers la cathode**, et de l’anode **vers** le générateur.
:::

:::erreur Les erreurs qui coûtent des points
1. Inverser anode et cathode « parce que c’est une pile » : en électrolyse **anode = +** et **cathode = −**.
2. Écrire une réaction à une électrode **sans electrons**.
3. Oublier de dire que la réaction imposée est **non spontanée** (c’est la raison d’être du dispositif).
:::

## Que se passe-t-il à chaque électrode ?

:::methode Prédire les produits en cinq étapes
1. Lister les **espèces présentes** dans la solution (cations, anions, $\mathrm{H_2O}$, $\mathrm{H^+}$, $\mathrm{OH^-}$).
2. **Cathode (réduction)** : le cation le **plus facile à réduire** se réduit — même règle que le chapitre C7 (forme oxydante la plus forte). En pratique : $\mathrm{Ag^+} > \mathrm{Cu^{2+}} > \mathrm{H^+} > \mathrm{Zn^{2+}} > \mathrm{Al^{3+}}$.
3. **Anode (oxydation)** : l’anion le plus facile à oxyder ; sinon $\mathrm{OH^-}$ (ou $\mathrm{H_2O}$) qui libère $\mathrm{O_2}$. Les anions $\mathrm{SO_4^{2-}}$, $\mathrm{NO_3^-}$ **ne s’oxydent jamais**.
4. Écrire les deux demi-équations avec les $e^-$.
5. Additionner pour l’équation globale et **vérifier le bilan électronique**.
:::

:::formule Tableau des produits attendus
| Solution / substance | Cathode (−) : réduction | Anode (+) : oxydation | Équation globale |
| --- | --- | --- | --- |
| $\mathrm{NaCl}$ fondu | $\mathrm{Na^+ \rightarrow Na}$ | $\mathrm{2\,Cl^- \rightarrow Cl_2 + 2\,e^-}$ | $\mathrm{2\,NaCl \rightarrow 2\,Na + Cl_2}$ |
| $\mathrm{NaCl}$ aqueux | $\mathrm{2\,H_2O + 2\,e^- \rightarrow H_2 + 2\,OH^-}$ | $\mathrm{2\,Cl^- \rightarrow Cl_2 + 2\,e^-}$ | $\mathrm{2\,NaCl + 2\,H_2O \rightarrow H_2 + Cl_2 + 2\,NaOH}$ |
| $\mathrm{CuSO_4}$ (électrodes $\mathrm{Cu}$) | $\mathrm{Cu^{2+} + 2\,e^- \rightarrow Cu}$ | $\mathrm{Cu \rightarrow Cu^{2+} + 2\,e^-}$ | transfert de Cu de l’anode vers la cathode |
| $\mathrm{H_2SO_4}$ dilué | $\mathrm{2\,H^+ + 2\,e^- \rightarrow H_2}$ | $\mathrm{2\,H_2O \rightarrow O_2 + 4\,H^+ + 4\,e^-}$ | $\mathrm{2\,H_2O \rightarrow 2\,H_2 + O_2}$ |
| $\mathrm{AgNO_3}$ aqueux | $\mathrm{Ag^+ + e^- \rightarrow Ag}$ | $\mathrm{2\,H_2O \rightarrow O_2 + 4H^+ + 4e^-}$ | $\mathrm{4\,AgNO_3 + 2\,H_2O \rightarrow 4\,Ag + O_2 + 4\,HNO_3}$ |
:::

:::remarque Pourquoi l’eau réagit-elle à l’anode ?
Dans $\mathrm{CuSO_4}$, les anions $\mathrm{SO_4^{2-}}$ sont trop stables : c’est l’**eau** qui s’oxyde et libère $\mathrm{O_2}$. Dans $\mathrm{NaCl}$ concentré en revanche, les $\mathrm{Cl^-}$ sont assez nombreux et assez réducteurs : on obtient du **chlore** $\mathrm{Cl_2}$ — c’est le procédé **chlore-soude**. Le choix n’est donc pas arbitraire : il dépend des **potentiels** (chapitre C8) et des **concentrations**.
:::

:::exemple Électrolyse de l’eau
$$
\mathrm{2\,H_2O \xrightarrow{\text{courant}} 2\,H_2 \uparrow + O_2 \uparrow}
$$

Volume d’$\mathrm{H_2}$ = **deux fois** le volume d’$\mathrm{O_2}$ (rapport stœchiométrique 2 : 1) : expérience de référence pour vérifier un bilan.
:::

## Le bilan quantitatif

:::formule Les trois formules
$$
Q = I \times t \qquad [\mathrm{C} = \mathrm{A \cdot s}]
$$

$$
n = \frac{Q}{z \times F} \qquad F = 96\,500\ \mathrm{C\cdot mol^{-1}}
$$

$$
m = n \times M \qquad [\mathrm{g}]
$$

où $z$ = nombre d’électrons échangés par formule, $I$ en **ampères**, $t$ en **secondes**.
:::

:::formule Lois de Faraday, version pratique
$$
\boxed{m = \frac{M \times I \times t}{z \times F}}
$$

- La masse déposée est **proportionnelle** à l’intensité et à la durée.
- Autre conséquence : à intensité égale, deux solutions qui consomment la même charge déposent des masses **proportionnelles à $M/z$**.
:::

:::exemple Calcul type (BAC)
Électrolyse d’une solution de $\mathrm{CuSO_4}$ avec une intensité $I = 2{,}0\ \mathrm{A}$ pendant $t = 10\ \mathrm{min}$ ($= 600\ \mathrm{s}$) :

$$
Q = I \times t = 2{,}0 \times 600 = 1\,200\ \mathrm{C}
$$

$$
n = \frac{Q}{zF} = \frac{1\,200}{2 \times 96\,500} = 6{,}2 \times 10^{-3}\ \mathrm{mol} \qquad (\mathrm{Cu^{2+} + 2\,e^- \rightarrow Cu})
$$

$$
m(\mathrm{Cu}) = 6{,}2 \times 10^{-3} \times 64 = 0{,}40\ \mathrm{g}
$$

Avec $\mathrm{Ag^+}$ ($z = 1$, $M = 108$) sur la même charge : $m = \dfrac{108 \times 1\,200}{1 \times 96\,500} \approx 1{,}34\ \mathrm{g}$ : l’argent dépose **davantage** car il consomme **1 seul électron** par atome.
:::

:::methode Traitement d’un bilan quantitatif
1. Écrire la **demi-équation de l’électrode étudiée** : elle donne $z$.
2. Convertir : $t$ en **secondes** (min × 60), $V$ en **litres** si nécessaire.
3. $Q = I \times t$ (en coulombs).
4. $n = Q / (zF)$ puis $m = n \times M$ — ou $c = n/V$ si on demande une concentration.
5. Vérifier l’**ordre de grandeur** : quelques dixièmes de gramme pour quelques minutes à 2 A.
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier de convertir les **minutes en secondes** ($t$ est en s, pas en min).
2. Utiliser le mauvais $z$ : $z = 2$ pour $\mathrm{Cu^{2+}}$, $z = 1$ pour $\mathrm{Ag^+}$.
3. Oublier $F = 96\,500\ \mathrm{C\cdot mol^{-1}}$ ou la confondre avec une constante inconnue.
4. Répondre en « mol » alors qu’on demande la **masse en grammes**.
:::

## Applications industrielles

:::formule Les grands procédés
| Procédé | Électrodes | Produits | Usage |
| --- | --- | --- | --- |
| **Chlore-soude** ($\mathrm{NaCl}$ aq.) | acier / titane | $\mathrm{Cl_2}$, $\mathrm{H_2}$, $\mathrm{NaOH}$ | désinfection de l’eau, industrie |
| **Aluminium (Hall-Héroult)** | carbone | $\mathrm{Al}$ + $\mathrm{O_2}$ (de $\mathrm{Al_2O_3}$ fondu) | aluminium du monde entier |
| **Raffinage du cuivre** | anode $\mathrm{Cu}$ impur, cathode $\mathrm{Cu}$ pur | cuivre > 99,99 % | câbles électriques |
| **Dépôt électrolytique** | pièce à plaquer | dorure, argenture, chrome | bijoux, durcissement |
| **Eau oxygénée** | cathode à forte densité | $\mathrm{H_2O_2}$ | blanchiment, asepsie |
:::

:::exemple Le Sénégal et l’électrolyse
Le **chlore** produit par électrolyse sert à traiter l’eau potable ; l’**aluminium** électrolytique entre dans les réseaux électriques et la construction ; la **corrosion** des canalisations et des armatures de béton est elle aussi un phénomène d’oxydoréduction qu’on limite par des **anodes sacrificielles** (protection cathodique) — c’est l’électrolyse vue à l’envers : le métal se consume là où il aurait dû être protégé.
:::

:::piege Le piège de l’électrolyse « qui produit de l’énergie »
Une électrolyse **consomme** de l’énergie électrique pour provoquer une réaction **non spontanée** : elle ne peut pas être à elle-même sa propre source de courant. Si la réaction était spontanée, ce serait une **pile**. Toujours vérifier : $\mathcal{E} < 0$ sous courant imposé → électrolyse.
:::

## Ce qu’il faut retenir

- Électrolyse = réaction **non spontanée** imposée par un courant : chimie → électricité pour la pile, **électricité → chimie** pour l’électrolyse.
- **Anode = oxydation** (borne **+**), **cathode = réduction** (borne **−**) : seule la polarité change par rapport à la pile.
- Cathode : se réduit l’espèce la **plus facile à réduire** ($\mathrm{Ag^+} > \mathrm{Cu^{2+}} > \mathrm{H^+} > \mathrm{Zn^{2+}}$) ; anode : $\mathrm{Cl^-}$ s’il est présent et concentré, sinon $\mathrm{OH^-}$/$\mathrm{H_2O}$ ($\mathrm{O_2}$) — jamais $\mathrm{SO_4^{2-}}$ ni $\mathrm{NO_3^-}$.
- Bilan : $Q = I \times t$ (A·s = C), $n = Q/(zF)$ avec $F = 96\,500\ \mathrm{C\cdot mol^{-1}}$, $m = n \times M$.
- Convertir les **minutes en secondes** avant tout calcul ; donner la masse en **grammes** avec l’unité.
- Applications : chlore-soude, aluminium, raffinage du cuivre, dépôts métalliques, eau oxygénée.
- Les volumes d’$\mathrm{H_2}$ et $\mathrm{O_2}$ de l’électrolyse de l’eau sont dans le rapport **2 : 1**.
