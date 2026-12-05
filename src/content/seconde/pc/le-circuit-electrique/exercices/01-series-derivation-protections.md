---
titre: Reconnaître et décrire un circuit électrique
difficulte: 1
type: entrainement
indices:
  - Suis le courant depuis le pôle + : s’il se partage, c’est la dérivation ; une seule boucle = série.
  - En série : courant identique, tension qui se partage. En dérivation : tension identique, courant qui se partage.
  - Un circuit doit toujours être FERMÉ et contenir au moins un récepteur.
---

## Énoncé

**Partie A. Éléments du circuit**

1. Définir un circuit électrique et donner la condition pour qu’il y ait un courant.
2. Citer les quatre éléments de base d’un circuit et le rôle de chacun.
3. Dans quel sens le courant conventionnel circule-t-il à l’extérieur du générateur ?
4. Expliquer ce qu’est un court-circuit et son danger.

**Partie B. Série et dérivation**

5. Définir un montage en série et un montage en dérivation.
6. Deux lampes $L_1$ et $L_2$ sont en **série** sur un générateur de $U = 6\ \mathrm{V}$. La lampe $L_1$ reçoit $U_1 = 2{,}5\ \mathrm{V}$. Quelle tension reçoit $L_2$ ?
7. Toujours en série, quelle est l’intensité dans $L_2$ si le courant dans $L_1$ vaut $0{,}3\ \mathrm{A}$ ?
8. Les mêmes lampes sont mises en **dérivation** sur le même générateur de $6\ \mathrm{V}$. Que vaut la tension aux bornes de chaque lampe ?
9. En dérivation, $I_1 = 0{,}3\ \mathrm{A}$ et $I_2 = 0{,}2\ \mathrm{A}$ : quelle est l’intensité totale fournie par le générateur ?
10. Expliquer pourquoi l’installation domestique utilise la dérivation.

**Partie C. Protections et dangers**

11. Définir le rôle du fusible et du disjoncteur.
12. À quoi sert l’interrupteur différentiel ? Le fil de terre ?
13. Un élève branche trois appareils chauffants sur la même multiprise : quel danger et quel organe coupe le circuit ?

## Solution

**1. Circuit et condition.**

Un **circuit électrique** est un ensemble de conducteurs formant une **boucle fermée** reliant les pôles du générateur aux récepteurs. Condition : le circuit doit être **fermé** et contenir au moins un récepteur — sinon pas de courant (ouvert) ou court-circuit (pôles reliés sans récepteur).

**2. Éléments de base.**

- Le **générateur** : fournit l’énergie électrique (pôles $+$ et $–$).
- Les **conducteurs** (fils) : assurent la liaison entre les éléments.
- Les **récepteurs** : transforment l’énergie électrique (lumière, chaleur, mouvement).
- L’**interrupteur** : ferme ou ouvre le circuit.

**3. Sens conventionnel.**

Le courant conventionnel circule du **pôle +** vers le **pôle –** du générateur, à l’**extérieur** du générateur (c’est-à-dire dans les récepteurs). À l’intérieur du générateur, il circule du – au +.

**4. Court-circuit.**

Un **court-circuit** est une liaison **directe** entre les deux pôles du générateur, sans récepteur. Le circuit étant presque sans résistance, le courant devient **très intense** : les conducteurs s’échauffent, risque d’incendie. Le fusible ou le disjoncteur coupe alors le circuit.

**5. Définitions.**

- **Série** : les récepteurs se succèdent sur **une seule boucle** ; le courant passe successivement par tous.
- **Dérivation** (parallèle) : chaque branche relie les **deux mêmes points** du circuit ; chaque récepteur a sa propre boucle.

**6. Tension de $L_2$ en série.**

En série, les tensions s’additionnent :

$$
U_2 = U - U_1 = 6 - 2{,}5 = 3{,}5\ \mathrm{V}
$$

**7. Courant en série.**

En série, le courant est **identique** partout :

$$
I_2 = I_1 = 0{,}3\ \mathrm{A}
$$

**8. Tension en dérivation.**

En dérivation, chaque branche reçoit **toute** la tension du générateur :

$$
U_1 = U_2 = U = 6\ \mathrm{V}
$$

**9. Courant total en dérivation.**

En dérivation, les courants des branches s’additionnent :

$$
I = I_1 + I_2 = 0{,}3 + 0{,}2 = 0{,}5\ \mathrm{A}
$$

**10. Dérivation domestique.**

L’installation utilise la dérivation car chaque appareil doit recevoir la **même tension** ($230\ \mathrm{V}$) et fonctionner **indépendamment** : éteindre ou griller une lampe ne doit pas couper les prises ni les autres lampes.

**11. Fusible et disjoncteur.**

Le **fusible** fond et **ouvre le circuit** lorsque l’intensité dépasse sa valeur graduelle ; le **disjoncteur** coupe automatiquement le circuit en cas de surintensité ou de court-circuit et se remet en marche manuellement. Les deux protègent contre l’échauffement des conducteurs (incendie).

**12. Différentiel et terre.**

L’**interrupteur différentiel** compare le courant d’aller et le courant de retour : toute différence (fuite à la terre, passage par un corps humain) déclenche la coupure, évitant l’électrocution. Le **fil de terre** relie la masse métallique d’un appareil au sol : en cas de fuite, il évacue le courant et fait sauter le disjoncteur au lieu de charger l’appareil sous tension.

**13. Multiprise surchargée.**

Le danger est la **surcharge** : le courant total dépasse la capacité du circuit → surintensité → échauffement, risque d’incendie. C’est le **disjoncteur (ou le fusible) du circuit** qui détecte la surintensité et **coupe** le circuit.

:::remarque Contrôle des résultats
$U_1 + U_2 = 2{,}5 + 3{,}5 = 6\ \mathrm{V}$ ✓ (tensions en série). $I_1 + I_2 = 0{,}5\ \mathrm{A}$ ✓ (courant en dérivation). En série : courant identique ($0{,}3\ \mathrm{A}$) ✓. Aucun résultat ne mélange addition de tensions et addition de courants.
:::
