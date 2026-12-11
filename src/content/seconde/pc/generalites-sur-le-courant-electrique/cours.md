---
titre: P2. Généralités sur le courant électrique
accroche: Circuit et symboles normalisés · Montages en série et en dérivation · Effets, sens et nature du courant
series: S1, S2, S3, S4, S5, STIDD
ordre: 12
duree: 30
demo: false
objectifs:
  - Circuit et symboles normalisés
  - Montages en série et en dérivation
  - Effets, sens et nature du courant
---

:::remarque À quoi ça sert au BAC ?
Le circuit électrique est la base de presque tous les sujets d’électricité en série S : reconnaître un schéma, distinguer montage en série et en dérivation, définir le courant et son sens conventionnel. Ces notions sont reprises dans les chapitres intensité, tension et dipôles : sans elles, impossible de traiter une chaîne de mesure.
:::

## Le circuit électrique

:::definition Circuit électrique
Un **circuit électrique** est un ensemble de dipôles reliés entre eux par des **conducteurs** (fils), formant une boucle fermée dans laquelle le courant peut circuler. Pour qu’il y ait courant, il faut au minimum un **générateur** (pile, batterie) et un **récepteur** (lampe, résistor).
:::

Trois éléments indispensables :

- le **générateur** : fournit l’énergie électrique (pile, batterie, panneau solaire) ;
- les **récepteurs** : transforment l’énergie électrique (lampe, moteur, résistor) ;
- les **conducteurs** : fils de cuivre qui relient les dipôles ; l’**interrupteur** ouvre ou ferme le circuit.

:::formule Symboles normalisés
| Dipôle | Symbole |
| --- | --- |
| Pile (générateur) | trait long = borne **positive**, trait court = borne **négative** |
| Lampe | cercle avec une croix |
| Résistor | rectangle |
| Interrupteur ouvert / fermé | ligne interrompue / ligne continue |
| Fil de connexion | ligne continue |
:::

:::methode Lire un schéma de circuit
1. Repérer le **générateur** et ses deux bornes (+ et −).
2. Suivre un fil depuis la borne **positive** : c’est le **sens conventionnel** du courant dans les conducteurs extérieurs.
3. Identifier les dipôles traversés et dire s’ils sont en **série** ou en **dérivation**.
4. Vérifier que le circuit est **fermé** (sinon, pas de courant).
:::

:::erreur Attention
Le fil ne « contient » pas du courant parce qu’il est en cuivre : c’est le **circuit fermé** qui permet la circulation. Un circuit ouvert ne consomme rien, même s’il est correctement câblé.
:::

## Montages en série et en dérivation

:::definition Montage en série
Les dipôles sont placés **les uns à la suite des autres sur une seule boucle** : le courant ne dispose que d’**un seul chemin**. Si un dipôle est coupé, tout le circuit s’arrête.
:::

:::definition Montage en dérivation (parallèle)
Les dipôles sont placés **en parallèle** entre deux points : le courant se **partage** entre plusieurs branches. Si une branche est coupée, les autres continuent de fonctionner.
:::

:::formule Comparaison des montages
| | Série | Dérivation |
| --- | --- | --- |
| Chemins du courant | **un seul** | **plusieurs** branches |
| Courant | le même partout | se partage : $I = I_1 + I_2$ |
| Si un dipôle est coupé | tout s’arrête | les autres continuent |
| Exemple | guirlande ancienne | installations domestiques |
:::

:::exemple Le tableau électrique d’une maison
Dans une maison à Dakar, les prises sont montées **en dérivation** : si la lampe du salon grille, les prises de la chambre continuent de fonctionner. En revanche, dans une guirlande à l’ancienne, les lampes sont en série : une seule grille et toute la guirlande s’éteint.
:::

:::piege Piège du schéma
Un montage peut **sembler** en dérivation alors que deux points reliés par un fil sont en réalité le **même point** : raccourcis le fil mentalement. Deux dipôles sont en dérivation si leurs deux bornes sont reliées deux à deux.
:::

## Effets du courant électrique

Le courant électrique produit trois effets principaux :

- **effet thermique** : tout conducteur traversé par un courant **s’échauffe (effet Joule)** — fer à repasser, grille-pain ;
- **effet chimique** : le courant provoque des transformations chimiques (**électrolyse**) — électrolyse de l’eau ;
- **effet magnétique** : le courant crée un champ magnétique — électroaimant, cloche de voiture.

:::remarque L’énergie solaire au Sénégal
Les panneaux solaires des toits des maisons transforment la lumière en courant continu ; les batteries stockent l’énergie pour la nuit. C’est le même courant (continu) que celui d’une pile, avec les mêmes effets.
:::

## Sens et nature du courant

:::definition Sens conventionnel du courant
Le **sens conventionnel** du courant est le sens dans lequel le courant circule **à l’extérieur du générateur, de la borne positive vers la borne négative**. À l’intérieur du générateur, le courant circule de la borne négative vers la borne positive.
:::

:::definition Nature du courant
- **Courant continu (continu, noté CC ou DC)** : le sens et l’intensité ne varient pas dans le temps (pile, batterie, panneau solaire).
- **Courant alternatif (alternatif, noté CA ou AC)** : le sens et l’intensité changent périodiquement (réseau électrique 230 V, 50 Hz).
:::

:::formule Le courant au niveau microscopique
Dans un conducteur métallique, le courant est une **circulation ordonnée des électrons libres**, du côté négatif vers le côté positif du générateur (sens réel **opposé** au sens conventionnel).

$$
I = \frac{q}{t}
$$

- $I$ : intensité du courant, en ampères ($\mathrm{A}$) ;
- $q$ : quantité de charge circulant, en coulombs ($\mathrm{C}$) ;
- $t$ : durée, en secondes ($\mathrm{s}$).
:::

:::exemple Calculer une intensité
Si $q = 30\ \mathrm{C}$ traversent une section en $t = 6\ \mathrm{s}$ :

$$
I = \frac{q}{t} = \frac{30\ \mathrm{C}}{6\ \mathrm{s}} = 5\ \mathrm{A}
$$

L’intensité du courant est $5\ \mathrm{A}$.
:::

:::erreur Les erreurs qui coûtent des points
1. Dessiner le courant de la borne **négative** vers la borne **positive** dans les fils extérieurs : c’est l’inverse du sens conventionnel.
2. Confondre sens réel (électrons, − vers +) et sens conventionnel (+ vers −).
3. Donner $I = q/t$ sans unité : il faut $I$ en ampères ($\mathrm{A}$).
4. Dire que le courant continu « change de sens » : c’est le courant **alternatif** qui le fait.
:::

## Ce qu’il faut retenir

- Un **circuit électrique** comporte un **générateur**, des **récepteurs** et des **conducteurs** ; il doit être **fermé** pour circuler.
- Symboles normalisés : pile (trait long = +), lampe (cercle croisé), résistor (rectangle), interrupteur.
- En **série** : un seul chemin, même courant partout, tout s’arrête si un dipôle est coupé.
- En **dérivation** : plusieurs branches, le courant se partage ($I = I_1 + I_2$), les branches fonctionnent indépendamment.
- **Effets du courant** : thermique (Joule), chimique (électrolyse), magnétique.
- **Sens conventionnel** : + vers − à l’extérieur du générateur ; le sens réel des électrons est opposé.
- **Continu** : constant (pile) ; **alternatif** : variable (réseau 230 V, 50 Hz).
- $I = q/t$ avec $q$ en $\mathrm{C}$, $t$ en $\mathrm{s}$, $I$ en ampères ($\mathrm{A}$).
