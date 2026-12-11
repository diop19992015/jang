---
titre: C11. Oxydoréduction par voie sèche
accroche: Nombres d’oxydation · Métallurgie · Corrosion et protection des métaux
series: S1, S2, S3, S4, S5, STIDD
ordre: 33
duree: 40
demo: false
statut: publie
objectifs:
  - Nombres d’oxydation
  - Métallurgie
  - Corrosion et protection des métaux
partie: Électrochimie
source: https://samacours.com/programmes/premiere/sciences
---

:::remarque À quoi ça sert au BAC ?
Ce chapitre rassemble trois questions indépendantes et **très sûres** : (1) **calculer un nombre d’oxydation** et repérer l’élément qui s’oxyde ou se réduit (2 points) ; (2) expliquer une **extraction de métal** — par le carbone, par aluminothermie ou par électrolyse (2 points) ; (3) décrire la **corrosion** et les moyens de la **protéger** (2 points). Le tout relève d’un même principe : dans un composé, les degrés d’oxydation doivent être répartis selon des règles strictes, et c’est leur **variation** qui définit oxydation et réduction.
:::

## Les nombres d’oxydation

:::definition Nombre d’oxydation (degré d’oxydation)
Le **nombre d’oxydation** (NO) d’un atome dans un composé est la charge **fictive** qu’il porterait si tous les liens étaient **ioniques**, c’est-à-dire si les électrons de la liaison appartenaient à l’élément le plus électronégatif. Sa somme, dans un composé, vaut la **charge totale** (SOMR : somme des nombres d’oxydation).
:::

:::formule Les six règles, dans l’ordre d’application
| Règle | Élément | NO |
| --- | --- | --- |
| 1 | élément **libre** ($\mathrm{O_2}$, $\mathrm{Fe}$, $\mathrm{S_8}$) | $0$ |
| 2 | ion **monoatomique** ($\mathrm{Na^+}$, $\mathrm{Cl^-}$, $\mathrm{Fe^{2+}}$) | $=$ **charge de l’ion** |
| 3 | **oxygen** dans un composé (sauf peroxydes) | $-2$ ($\mathrm{H_2O_2}$ : $-1$) |
| 4 | **hydrogène** lié à un métal ou un non-métal | $+1$ ($\mathrm{NaH}$ : $-1$) |
| 5 | **fluor** dans un composé | $-1$ |
| 6 | en **dernier recours** : SOMR = charge du composé | inconnue $= x$ |
:::

:::methode Calculer un NO en trois gestes
1. Repérer les éléments connus (O, H, charges).
2. Poser l’inconnue sur l’élément étudié.
3. Appliquer la SOMR = charge ; **comparer** avant/après pour dire si c’est oxydation ou réduction.

Ex. $\mathrm{MnO_4^-}$ : $x + 4(-2) = -1 \Rightarrow x = +7$. Après réaction en $\mathrm{Mn^{2+}}$ : $+2$. Le NO **diminue** ($+7 \rightarrow +2$) : c’est une **réduction**.
:::

:::formule Exemples à connaître
| Espèce | Calcul | NO |
| --- | --- | --- |
| $\mathrm{KMnO_4}$ ($\mathrm{K^+}$, $\mathrm{MnO_4^-}$) | $x + 4(-2) = -1$ | Mn = $+7$ |
| $\mathrm{Cr_2O_7^{2-}}$ | $2x + 7(-2) = -2$ | Cr = $+6$ |
| $\mathrm{SO_4^{2-}}$ | $x + 4(-2) = -2$ | S = $+6$ |
| $\mathrm{NH_4^+}$ | $x + 4(+1) = +1$ | N = $-3$ |
| $\mathrm{Fe_2O_3}$ (rouille) | $2x + 3(-2) = 0$ | Fe = $+3$ |
| $\mathrm{CH_4}$ | $x + 4(+1) = 0$ | C = $-4$ |
| $\mathrm{H_2O_2}$ | $2(+1) + 2x = 0$ | O = $-1$ |
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier la **SOMR** : la somme vaut la **charge du composé** (0 pour une molécule, $-1$ pour $\mathrm{MnO_4^-}$).
2. Confondre **NO** (chiffre fictif, ±) et **valence** : $\mathrm{Fe^{2+}}$ a NO = +2 et valence 2 (sans signe).
3. Conclure « le NO augmente donc c’est une réduction » : **augmentation = oxydation**, **diminution = réduction**.
4. Négliger que les deux variations sont **simultanées** dans un redox.
:::

## La métallurgie

:::definition Métallurgie
La **métallurgie** est l’ensemble des opérations permettant d’extraire un métal de son **minerai** (roche qui le contient sous forme combinée) et de le **purifier**. Toute extraction est une **réduction** : l’ion métallique gagne les électrons qu’il faut pour redevenir un métal.
:::

:::formule Les grandes voies d’extraction
| Méthode | Principe | Exemple | Métal obtenu |
| --- | --- | --- | --- |
| **Réduction par le carbone** (coke) | $\mathrm{C}$ réduit l’oxyde métallique, $\mathrm{C}$ devient $\mathrm{CO_2}$ | $\mathrm{Fe_2O_3 + 3\,C \rightarrow 2\,Fe + 3\,CO \uparrow}$ (haut fourneau) | fer |
| **Aluminothermie** | $\mathrm{Al}$, très réducteur, réduit un oxyde réfractaire | $\mathrm{Fe_2O_3 + 2\,Al \rightarrow 2\,Fe + Al_2O_3}$ | fer (thermite), chrome, titane |
| **Réduction par $\mathrm{H_2}$** | hydrogène réducteur | $\mathrm{CuO + H_2 \rightarrow Cu + H_2O}$ | cuivre |
| **Électrolyse** (voie sèche) | le métal est trop réducteur pour le carbone | $\mathrm{2\,Al_2O_3 \xrightarrow{\text{courant}} 4\,Al + 3\,O_2}$ | aluminium, sodium, magnésium |
:::

:::methode Choisir la méthode d’extraction
1. Placer le métal dans l’échelle de réactivité ($\mathrm{K, Ca, Na, Mg, Al}$…).
2. Métal **peu réducteur** (après le carbone : $\mathrm{Fe}$, $\mathrm{Cu}$, $\mathrm{Zn}$) → **réduction par le carbone** ou l’$\mathrm{H_2}$ suffit.
3. Métal **très réducteur** (avant le carbone : $\mathrm{Al}$, $\mathrm{Mg}$, $\mathrm{Na}$) → seul l’**électrolyse** (ou un réducteur plus fort, comme l’alumine en aluminothermie) donne le métal.
4. Toujours justifier par les **potentiels** : le réducteur doit être meilleur réducteur que le métal à extraire.
:::

:::exemple Trois exemples bien distincts
- **Le fer** : minerais de fer → réduction au **coke** dans le haut fourneau → $\mathrm{Fe_2O_3 + 3\,CO \rightarrow 2\,Fe + 3\,CO_2}$ puis affinage (acier).
- **L’aluminium** : bauxite → $\mathrm{Al_2O_3}$ pur → **électrolyse** (procédé Hall-Héroult) : trop électronégatif pour être réduit par le carbone ($\mathcal{E}^{\circ}(\mathrm{Al^{3+}/Al}) = -1{,}66\ \mathrm{V}$).
- **Le chrome** : **aluminothermie** de la chromite, $\mathrm{Cr_2O_3 + 2\,Al \rightarrow 2\,Cr + Al_2O_3}$, réaction **exothermique** utilisée aussi pour souder les rails.
:::

:::remarque Le principe commun
Toute extraction revient à écrire un **redox** : le réducteur ($\mathrm{C}$, $\mathrm{Al}$, $\mathrm{H_2}$, ou les électrons du courant) **cède** ses électrons à l’ion métallique qui les **capte**. La méthode n’est rien d’autre que le choix du meilleur réducteur **économiquement disponible**.
:::

:::piege Le piège de l’électrolyse « n’importe laquelle »
On n’électrolyse pas un minerai de fer : le carbone suffit et coûte moins cher. L’électrolyse est réservée aux métaux **trop réducteurs** (Al, Na, Mg, Ca) — justifier par l’échelle de réactivité, jamais par « parce que c’est moderne ».
:::

## Corrosion et protection des métaux

:::definition Corrosion
La **corrosion** est la destruction progressive d’un métal par réaction chimique avec son environnement (oxygène, eau, acides, sel) : c’est une **oxydation** du métal qui revient à l’état de minerai.
:::

:::formule La rouille du fer
$$
\mathrm{2\,Fe + O_2 + 2\,H_2O \rightarrow 2\,Fe(OH)_2} \ \xrightarrow{\text{oxydation}} \ \text{rouille } \mathrm{Fe_2O_3 \cdot n H_2O}
$$

Conditions nécessaires : **oxygène + eau** (et présence d’ions — le **sel** de la mer accélère considérablement la corrosion).
:::

:::formule Les moyens de protection
| Moyen | Principe | Exemple concret |
| --- | --- | --- |
| **Barrière physique** | empêcher $\mathrm{O_2}$ et $\mathrm{H_2O}$ d’atteindre le métal | peinture, vernis, graissage, plastique |
| **Protection cathodique** (anode sacrificielle) | un métal **plus réducteur** s’oxyde à la place | plaques de **zinc** sur les coques, tuyaux enterrés |
| **Zincage / galvanisation** | couche de Zn (même percée, il protège : réaction locale) | tôles de construction, clôtures |
| **Alliage** | modifier la structure : couche passive | **inox** (chrome + nickel), laiton, bronze |
| **Dépôt électrolytique** | enduire d’un métal noble | chromage, nickelage, argenture |
:::

:::methode Répondre « comment protéger ce métal ? »
1. Identifier le **redox de la corrosion** (oxydant = $\mathrm{O_2}$/$\mathrm{H^+}$ ; réducteur = le métal).
2. Proposer un moyen **par nature** (barrière) ou **par électrochimie** (anode sacrificielle) — et justifier.
3. Citer un exemple **local** : véhicules, charpentes, pipes et structures du port de Dakar exposés à l’air marin, armatures du béton, canalisations.
:::

:::exemple Corrosion au Sénégal
L’air marin salé et humide de la côte accélère l’oxydation : véhicules, charpentes métalliques, clôtures et armatures du béton se corrodent vite. Les réponses locales : **peinture** et **zingage** des tôles, **anodes sacrificielles** sur les installations portuaires, **alliances** (inox) pour les ouvrages exposés, entretien régulier — autant de redox **maîtrisés** au lieu d’être subis.
:::

:::erreur Les erreurs qui coûtent des points
1. Dire que la rouille « protège le métal » : elle est **poruse** et **friable** — elle ne freine pas la corrosion (contrairement à la couche d’alumine de l’aluminium).
2. Écrire « le zinc protège le fer car il est plus solide » : la vraie raison est **électrochimique** (Zn meilleur réducteur, donc il s’oxyde à la place).
3. Oublier qu’une protection sans **barrière** ($\mathrm{O_2}$ + $\mathrm{H_2O}$) reste incomplète : eau et oxygène sont **nécessaires** à la rouille.
:::

## Ce qu’il faut retenir

- **NO** : élément libre = 0 ; ion monoatomique = charge ; O = $-2$ (sauf peroxydes), H = $+1$ ; **SOMR = charge** du composé.
- Variation du NO : **augmentation = oxydation**, **diminution = réduction** — toujours les deux ensemble.
- **Métallurgie** : toute extraction est une **réduction** ; carbone/hydrogène pour Fe, Cu, Zn ; **aluminothermie** pour Cr, Fe (thermite) ; **électrolyse** pour Al, Na, Mg.
- Choisir la méthode = comparer les **réactivités** : un réducteur ne peut extraire qu’un métal **moins réducteur** que lui.
- **Corrosion = oxydation** par $\mathrm{O_2}$ + $\mathrm{H_2O}$ (accélérée par le sel) ; protection = **barrière**, **alliages**, **dépôts** ou **anode sacrificielle**.
- Toute la justification reste dans le langage redox : qui perd, qui gagne, quel couple intervient.
