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

:::remarque À quoi ça sert au BAC ?
Le chapitre C7 a donné la règle **qualitative** (quel couple est le plus fort ?). Ici on la mesure : on calcule la **force électromotrice** d’une pile avec des **potentiels standard**, on localise l’**électrode à hydrogène** (référence à 0,00 V) et on **prédit le sens** d’une réaction par $\mathcal{E} > 0$. Le BAC demande chaque année : « Déterminez la fem de cette pile », « Placez les couples dans l’échelle des potentiels », « Dites si la réaction est spontanée » — 3 à 5 points, toujours avec **l’unité V**.
:::

## La force électromotrice d’une pile

:::definition Force électromotrice (fem)
La **force électromotrice** $\mathcal{E}$ d’une pile est la **différence de potentiel** mesurée entre ses deux bornes lorsqu’aucun courant ne circule (circuit ouvert, voltmètre à très grande résistance). Elle s’exprime en **volts (V)**.
:::

:::formule Calcul de la fem
$$
\boxed{\mathcal{E} = \mathcal{E}_{\text{cathode}} - \mathcal{E}_{\text{anode}}}
$$

- **cathode** = borne **positive** (réduction) ;
- **anode** = borne **négative** (oxydation).

Exemple (pile Daniell) : $\mathcal{E} = 1{,}10\ \mathrm{V} = (+0{,}34) - (-0{,}76)$.
:::

:::exemple Lire un voltmètre
Une pile relie $\mathrm{Zn/Zn^{2+}}$ et $\mathrm{Cu/Cu^{2+}}$ : l’aiguille indique **1,10 V** et le **+** se trouve côté cuivre. Le sens de lecture est imposé : l’électrode qui **fournit** les électrons (oxydation, zinc) est la borne **négative**. Si on inverse les fils, l’aiguille bat dans l’autre sens : c’est le signe qui indique la polarité.
:::

:::erreur Les erreurs qui coûtent des points
1. Écrire « $\mathcal{E} = 1,10$ » **sans unité** : le volt est obligatoire.
2. Inverser cathode et anode dans la formule : $\mathcal{E}_{\text{cathode}} - \mathcal{E}_{\text{anode}}$, jamais l’inverse.
3. Confondre le sens des **électrons** (de la borne négative vers la borne positive, dans le fil) et le sens du **courant conventionnel** (inverse).
4. Confondre **fem** (tension à vide, énergie par unité de charge) et **intensité** (courant débité, en ampères).
:::

## L’électrode à hydrogène

:::definition L’électrode standard à hydrogène (ESH)
L’**électrode à hydrogène** est constituée d’une lame de **platine** noircie au platine, plongée dans une solution d’acide à $\mathrm{[H^+]} = 1\ \mathrm{mol\cdot L^{-1}}$, en présence d’**hydrogène gazeux** à la pression **1 bar** à **298 K**. On lui attribue arbitrairement :

$$
\mathcal{E}^{\circ}(\mathrm{H^+/H_2}) = 0{,}00\ \mathrm{V}
$$
:::

:::methode Pourquoi cette référence ?
1. Le platine ne réagit pas : il ne fait que **fournir** (ou **capter**) les électrons.
2. Un potentiel **absolu** d’une demi-pile est **inmesurable** : on ne peut mesurer qu’une **différence** entre deux électrodes.
3. On fixe donc un **zéro conventionnel** ($\mathrm{H^+/H_2}$) et l’on rapporte tous les couples à cette référence : les potentiels deviennent des **potentiels normaux (standard)** notés $\mathcal{E}^{\circ}$.
:::

:::remarque Conditions standard
Les valeurs $\mathcal{E}^{\circ}$ sont valables pour : $T = 298\ \mathrm{K}$ (25 °C), concentrations à $1\ \mathrm{mol\cdot L^{-1}}$ et pression des gaz à $1\ \mathrm{bar}$. Hors de ces conditions, le potentiel varie avec les concentrations (loi de **Nernst**) : la lettre ° signifie précisément « en conditions normales ».
:::

## L’échelle des potentiels standard

:::formule Échelle (croissante, en volts)
$$
\mathrm{Al^{3+}/Al}\ (-1{,}66) < \mathrm{Zn^{2+}/Zn}\ (-0{,}76) < \mathrm{Fe^{2+}/Fe}\ (-0{,}44) < \mathrm{H^+/H_2}\ (0{,}00)
$$

$$
< \mathrm{Cu^{2+}/Cu}\ (+0{,}34) < \mathrm{I_2/I^-}\ (+0{,}54) < \mathrm{Fe^{3+}/Fe^{2+}}\ (+0{,}77) < \mathrm{Ag^+/Ag}\ (+0{,}80)
$$

$$
< \mathrm{Br_2/Br^-}\ (+1{,}09) < \mathrm{Cl_2/Cl^-}\ (+1{,}36) < \mathrm{MnO_4^-/Mn^{2+}}\ (+1{,}51)
$$
:::

:::formule Comment lire l’échelle
| Place dans l’échelle | Signification |
| --- | --- |
| $\mathcal{E}^{\circ}$ **négatif** (avant $\mathrm{H_2}$) | le métal est un **meilleur réducteur** que $\mathrm{H_2}$ : il dégage $\mathrm{H_2}$ avec les acides |
| $\mathcal{E}^{\circ}$ **positif** (après $\mathrm{H_2}$) | la forme oxydante est un **meilleur oxydant** que $\mathrm{H^+}$ : le métal n’attaque pas les acides |
| Plus $\mathcal{E}^{\circ}$ est **élevé** | plus la forme $\mathrm{Ox}$ est un **bon oxydant** |
| Plus $\mathcal{E}^{\circ}$ est **bas** | plus la forme $\mathrm{Red}$ est un **bon réducteur** |
:::

:::methode Placer un couple dans l’échelle
1. Lire $\mathcal{E}^{\circ}$ du couple (tableau fourni par le sujet ou à connaître).
2. Le comparer à $\mathcal{E}^{\circ}(\mathrm{H^+/H_2}) = 0{,}00\ \mathrm{V}$ et aux couples voisins.
3. Conclure : forme oxydante forte ? forme réduite forte ? — puis en déduire le sens de la réaction.
:::

:::exemple Vérifier la pile Daniell
$$
\mathcal{E}^{\circ}_{\text{cell}} = \mathcal{E}^{\circ}(\mathrm{Cu^{2+}/Cu}) - \mathcal{E}^{\circ}(\mathrm{Zn^{2+}/Zn}) = (+0{,}34) - (-0{,}76) = +1{,}10\ \mathrm{V}
$$

$\mathcal{E}^{\circ} > 0$ : la réaction $\mathrm{Zn + Cu^{2+} \rightarrow Zn^{2+} + Cu}$ est **spontanée** ; le cuivre est la borne **+**, le zinc la borne **−**. Le résultat correspond à la valeur mesurée en laboratoire : la classification quantitative est bien celle de l’expérience.
:::

:::formule Prévision par la fem
$$
\mathcal{E}^{\circ} > 0 \Rightarrow \text{réaction spontanée} \qquad \mathcal{E}^{\circ} < 0 \Rightarrow \text{réaction non spontanée (dans ce sens)}
$$

Si $\mathcal{E}^{\circ} < 0$, la réaction inverse est spontanée : c’est le cas de $\mathrm{Cu + Zn^{2+}}$, pour lequel $\mathcal{E}^{\circ} = -1{,}10\ \mathrm{V}$.
:::

:::piege Les pièges de la classification quantitative
1. Oublier le **signe** : $\mathcal{E}^{\circ}(\mathrm{Zn^{2+}/Zn}) = -0{,}76\ \mathrm{V}$ ; dans la soustraction, $-(-0{,}76) = +0{,}76$.
2. Soustraire dans le mauvais ordre : toujours $\mathcal{E}_{\text{cathode}} - \mathcal{E}_{\text{anode}}$, où la **cathode** est l’électrode où se fait la **réduction** (le couple dont la forme oxydante intervient).
3. Conclure « spontané » alors que le calcul donne $\mathcal{E}^{\circ} = -0{,}10\ \mathrm{V}$ : tout résultat **négatif** signifie le sens inverse.
4. Confondre $\mathrm{Fe^{3+}/Fe^{2+}}$ ($+0{,}77\ \mathrm{V}$) et $\mathrm{Fe^{2+}/Fe}$ ($-0{,}44\ \mathrm{V}$) : deux couples, deux valeurs.
:::

## Empilement et additivité des tensions

:::formule Empiler des piles
Les fem s’**ajoutent** quand on empile les éléments dans le même sens :

$$
\mathcal{E}_{\text{total}} = \mathcal{E}_1 + \mathcal{E}_2 + \dots
$$

Trois éléments Daniell en série : $\mathcal{E} = 3 \times 1{,}10 = 3{,}30\ \mathrm{V}$.
:::

:::remarque Ce que cela mesure au fond
Plus l’écart entre les deux couples est grand, plus la fem est élevée : $\mathrm{Zn/Ag^+}$ donne $\mathcal{E}^{\circ} = (+0{,}80) - (-0{,}76) = 1{,}56\ \mathrm{V}$, contre 1,10 V pour Daniell. La fem est donc la **mesure numérique** de l’écart de réactivité entre deux couples : la classification quantitative prolonge directement la classification qualitative du chapitre précédent.
:::

## Ce qu’il faut retenir

- La **fem** $\mathcal{E}$ se mesure en **volts** et vaut $\mathcal{E}_{\text{cathode}} - \mathcal{E}_{\text{anode}}$.
- L’**électrode à hydrogène** ($\mathrm{Pt}$, $\mathrm{H_2}$ 1 bar, $\mathrm{H^+}$ 1 M) sert de référence : $\mathcal{E}^{\circ}(\mathrm{H^+/H_2}) = 0{,}00\ \mathrm{V}$.
- Les **potentiels standard** $\mathcal{E}^{\circ}$ (298 K, 1 mol·L⁻¹, 1 bar) classent les couples : grand $\mathcal{E}^{\circ}$ = bon oxydant, petit $\mathcal{E}^{\circ}$ = bon réducteur.
- **Prévision** : $\mathcal{E}^{\circ} > 0$ → réaction spontanée dans le sens écrit ; $\mathcal{E}^{\circ} < 0$ → sens inverse.
- Pile Daniell : $(+0{,}34) - (-0{,}76) = +1{,}10\ \mathrm{V}$ ; zinc = borne **−**, cuivre = borne **+**.
- Les fem **s’ajoutent** en empilement ; elles se soustraient si on inverse la polarité.
- Toujours écrire l’unité, les signes et la borne : le calcul juste sans unité perd son point.
