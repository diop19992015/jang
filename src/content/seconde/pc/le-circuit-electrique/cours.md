---
titre: P2. Le circuit électrique
accroche: Générateur, récepteurs, interrupteur · Circuits en série et en dérivation · Installation domestique et dangers
series: L
ordre: 2
duree: 50
demo: false
objectifs:
  - Générateur, récepteurs, interrupteur
  - Circuits en série et en dérivation
  - Installation domestique et dangers
---

:::remarque À quoi ça sert au BAC ?
Savoir lire et dessiner un circuit, distinguer montage en série et en dérivation, connaître le rôle des organes de protection : c’est la base des exercices d’électricité du BAC. Les questions sur les lampes en série/en dérivation et sur le rôle de la terre reviennent presque chaque année, souvent en début de sujet pour asseoir des points faciles.
:::

## Les éléments d’un circuit

:::definition Circuit électrique
Un **circuit électrique** est un ensemble de conducteurs reliés entre eux formant une **boucle fermée** qui permet la circulation du courant, du pôle + au pôle – du générateur.
:::

:::formule Les éléments du circuit
| Élément | Symbole courant | Rôle |
| --- | --- | --- |
| **Générateur** | $E$, pile, batterie | fournit l’**énergie électrique** (pôles $+$ et $–$) |
| **Récepteur** | lampe, moteur, résistance | **transforme** l’énergie électrique (lumière, chaleur, mouvement) |
| **Interrupteur** | contacteur | **ferme** ou **ouvre** le circuit (courant / pas de courant) |
| **Conducteurs** | fils | relient les éléments (cuivre) |
| **Organes de protection** | fusible, disjoncteur | **coupent** le circuit en cas de surintensité |
:::

:::remarque Sens conventionnel du courant
Le courant **conventionnel** circule du **pôle +** vers le **pôle –** du générateur, à l’**extérieur** du générateur (dans les récepteurs) ; à l’intérieur du générateur, il va du pôle – au pôle +. (Les électrons, eux, circulent en sens inverse : du – au +.)
:::

:::erreur Les erreurs qui coûtent des points
1. Dessiner un circuit **ouvert** (un fil qui n’aboutit nulle part) : le courant ne circule pas.
2. Relier un pôle du générateur directement à l’autre : c’est un **court-circuit** (fil sans récepteur → échauffement, danger).
3. Oublier l’interrupteur ou le placer **après** les récepteurs sans raison : l’ordre des éléments en série est indifférent, mais le circuit doit rester fermé pour fonctionner.
:::

## Circuits en série et en dérivation

:::formule Montage en série
Les récepteurs se suivent **les uns après les autres** sur **une seule boucle**.

| Propriété | En série |
| --- | --- |
| Courant | **identique** dans tous les récepteurs |
| Interruption | si un récepteur grille, **tout s’éteint** |
| Tension | se **répartit** entre les récepteurs ($U_{\text{total}} = U_1 + U_2$) |
| Exemple | guirlande de Noël ancienne |
:::

:::formule Montage en dérivation (parallèle)
Les récepteurs sont branchés **chacun entre les deux mêmes points** : chaque branche forme sa propre boucle.

| Propriété | En dérivation |
| --- | --- |
| Tension | **identique** (égale à celle du générateur) dans chaque branche |
| Courant | se **répartit** entre les branches ($I = I_1 + I_2$) |
| Indépendance | si une lampe grille, **les autres continuent** |
| Exemple | installation domestique |
:::

:::methode Reconnaître un montage en figure
1. Suivre le courant depuis le pôle +.
2. S’il **partage** en plusieurs chemins qui se **rejoignent** ensuite → **dérivation**.
3. S’il n’y a qu’**une seule boucle** sans partage → **série**.
4. Vérifier : en dérivation, chaque récepteur est relié **directement** aux deux rails du générateur.
:::

:::exemple Lampe sur secteur
Les lampes d’une maison sont en **dérivation** : chacune reçoit $230\ \mathrm{V}$ (tension du secteur) indépendamment des autres ; éteindre une lampe n’éteint pas les autres. En **série**, la même tension se partagerait entre les lampes : elles seraient toutes plus faibles et une seule panne tout éteindrait.
:::

:::piege « En série les lampes sont plus faibles »
En série, chaque lampe reçoit une **part** de la tension ($U_1 + U_2 = U$), donc elle brille moins ; le courant, lui, est le même partout. En dérivation, chaque lampe reçoit **toute** la tension : elle brille normalement et indépendamment. Ne jamais écrire « en série le courant se partage » (c’est la **tension** qui se partage !).
:::

## L’installation domestique et ses dangers

:::formule Organes de protection
| Organe | Rôle | Où ? |
| --- | --- | --- |
| **Fusible** | fond (circuit ouvert) si l’intensité dépasse sa valeur graduelle | en tête de circuit, avant les appareils |
| **Disjoncteur** | **coupe automatiquement** le circuit en cas de surintensité ou de fuite à la terre ; remise en marche manuelle | tableau électrique |
| **Interrupteur différentiel** | coupe si courant d’aller ≠ courant de retour (**fuite à la terre**, choc risqué) | tableau, 30 mA (protection des personnes) |
| **Mise à la terre** | évacue les fuites de courant d’un appareil métallique vers le sol | borne de terre (fils vert-jaune) |
:::

:::formule Schéma d’une installation
$$
\text{Compteur} \longrightarrow \text{disjoncteur général} \longrightarrow \text{interrupteur différentiel} \longrightarrow
\begin{cases}
\text{circuit éclairage (interrupteurs)} \\
\text{circuit prises (fusibles/disjoncteurs)}
\end{cases}
$$

Chaque circuit a **sa propre protection** : une panne d’un circuit ne coupe pas les autres.
:::

:::remarque Pourquoi la terre ?
Si le conducteur actif touche la masse métallique d’un appareil (panne), celle-ci devient sous tension : la **mise à la terre** évacue le courant vers le sol et fait **sauter le disjoncteur** au lieu de électrocuter la personne qui touche l’appareil. Le fil de terre (vert-jaune) ne doit **jamais** être coupé ni branché ailleurs.
:::

:::erreur Les erreurs et dangers à connaître
1. **Court-circuit** : deux pôles reliés sans récepteur → échauffement, incendie ; le fusible/disjoncteur protège.
2. **Surcharge** : trop d’appareils sur une seule prise (multiprise) → surintensité → risque d’incendie.
3. Chocs : contact direct avec le conducteur actif → courant traverse le corps (peau humide = conducteur) ; $230\ \mathrm{V}$ peut être mortel.
4. Appareil **mâle** sous tension → vérifier la terre avant d’enfoncer la fiche.
:::

## Ce qu’il faut retenir

- **Circuit fermé** obligatoire : générateur (énergie) + récepteurs (transformation) + interrupteur + protections ; courant conventionnel du $+$ au $–$.
- **Série** : une seule boucle, courant **identique**, tension **partagée**, panne générale.
- **Dérivation** : branches indépendantes, tension **identique**, courant **partagé**, panne isolée → c’est l’installation domestique.
- Reconnaître un montage : le courant se **partage-t-il** ? oui → dérivation ; non → série.
- Protections : **fusible/disjoncteur** (surintensité), **différentiel** (fuite à la terre), **mise à la terre** (appareils métalliques).
- Dangers : court-circuit, surcharge, contact avec le conducteur actif — jamais toucher un fil sous tension.
