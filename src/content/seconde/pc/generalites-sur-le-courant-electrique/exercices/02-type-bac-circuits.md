---
titre: Sujet type BAC — Circuit, montages et intensités
difficulte: 3
type: bac
annee: 2023
indices:
  - Trace mentalement le parcours du courant à partir de la borne positive de la pile.
  - Distingue série (un chemin) et dérivation (deux points communs) avant de poser les relations.
  - Convertis toujours les durées en secondes avant d’utiliser I = q/t ou q = I·t.
---

## Énoncé

**Contexte.** Le laboratoire de physique du lycée de Saint-Louis utilise un circuit constitué d’une pile de tension $U = 12\ \mathrm{V}$, d’un interrupteur $K$, de deux résistors $R_1$ et $R_2$ montés en **dérivation**, et d’une lampe $L$ montée en **série** avec l’ensemble. Le courant total délivré par la pile vaut $I = 1{,}5\ \mathrm{A}$, et la branche de $R_1$ reçoit $I_1 = 0{,}6\ \mathrm{A}$.

**Partie A — Lecture du circuit** (3 points)

1. Décrire le sens conventionnel du courant dans les fils extérieurs de ce circuit. (1 pt)
2. Expliquer pourquoi les résistors $R_1$ et $R_2$ sont dits montés en dérivation, alors que la lampe $L$ est en série avec cet ensemble. (1 pt)
3. L’interrupteur $K$ est ouvert : que devient l’intensité dans chaque dipôle ? Justifier. (1 pt)

**Partie B — Intensités** (3,5 points)

4. Calculer l’intensité $I_2$ qui circule dans la branche de $R_2$. (1,5 pt)
5. Calculer la quantité de charge $q$ qui traverse la borne positive de la pile pendant $t = 5\ \mathrm{min}$. (1 pt)
6. Calculer le nombre d’électrons correspondant à cette charge (on rappelle $e = 1{,}6 \times 10^{-19}\ \mathrm{C}$). (1 pt)

**Partie C — Nature et effets du courant** (3,5 points)

7. On remplace la pile par un générateur du réseau 230 V, 50 Hz. Quelle devient la **nature** du courant ? (1 pt)
8. Citer les trois effets du courant électrique et donner un exemple concret de chacun dans la vie courante. (1,5 pt)
9. Expliquer pourquoi, dans une maison, les prises sont montées en dérivation alors que certaines guirlandes anciennes étaient en série. (1 pt)

**Barème total : 10 points**

## Solution

**1. Sens conventionnel.**

Dans les fils extérieurs, le courant conventionnel circule **de la borne positive (+) de la pile vers la borne négative (−)** : il sort de +, traverse l’interrupteur, se sépare entre les branches, traverse la lampe et rentre dans −. À l’intérieur de la pile, il circule de − vers +.

**2. Montages.**

$R_1$ et $R_2$ relient leurs deux bornes aux **mêmes deux points** du circuit : ce sont plusieurs chemins pour le courant, donc un montage en **dérivation**. La lampe $L$ est sur la boucle unique qui rejoint la pile : tout le courant la traverse, donc elle est en **série** avec l’ensemble $R_1 // R_2$.

**3. Interrupteur ouvert.**

$K$ est ouvert : le circuit n’est pas fermé, il n’y a aucun chemin complet. Toutes les intensités sont **nulles** : $I = I_1 = I_2 = 0\ \mathrm{A}$, les lampes et résistors ne consomment rien.

**4. Intensité dans $R_2$.**

En dérivation, le courant total se partage : $I = I_1 + I_2$.

$$
I_2 = I - I_1 = 1{,}5\ \mathrm{A} - 0{,}6\ \mathrm{A} = 0{,}9\ \mathrm{A}
$$

L’intensité dans la branche de $R_2$ est $I_2 = 0{,}9\ \mathrm{A}$.

**5. Quantité de charge.**

Données : $I = 1{,}5\ \mathrm{A}$, $t = 5\ \mathrm{min} = 5 \times 60 = 300\ \mathrm{s}$.

$$
q = I \cdot t = 1{,}5\ \mathrm{A} \times 300\ \mathrm{s} = 450\ \mathrm{C}
$$

La charge qui traverse la borne positive est $q = 450\ \mathrm{C}$.

**6. Nombre d’électrons.**

Données : $q = 450\ \mathrm{C}$, $e = 1{,}6 \times 10^{-19}\ \mathrm{C}$.

$$
n = \frac{q}{e} = \frac{450}{1{,}6 \times 10^{-19}} \approx 2{,}8 \times 10^{21}
$$

Il circule environ $2{,}8 \times 10^{21}$ électrons (c’est normal : un seul électron porte une charge minuscule).

**7. Nature du courant.**

Le réseau 230 V, 50 Hz fournit un courant **alternatif (CA)** : l’intensité et le sens changent 100 fois par seconde (50 périodes doubles). La pile, elle, fournit du courant **continu (CC)**.

**8. Les trois effets.**

- **Thermique (effet Joule)** : le courant échauffe le conducteur — fer à repasser, grille-pain.
- **Chimique** : le courant provoque des réactions chimiques — électrolyse de l’eau.
- **Magnétique** : le courant crée un champ magnétique — électroaimant, klaxon de voiture.

**9. Série ou dérivation dans la maison.**

En **dérivation**, chaque prise forme une branche indépendante : on peut couper un appareil (ou une chambre au disjoncteur) sans affecter les autres, et chaque appareil reçoit la même tension. En **série** (ancienne guirlande), la coupure d’un seul dipôle arrête tout et les tensions se partagent : le fonctionnement devient fragile et inégal.

:::methode Ce que le correcteur attend
- Les formules **écrites puis remplacées** avec leurs unités : $I_2 = I - I_1 = 0{,}9\ \mathrm{A}$, $q = I \cdot t = 450\ \mathrm{C}$.
- La **conversion des minutes en secondes** explicitée ($5\ \mathrm{min} = 300\ \mathrm{s}$).
- Le vocabulaire exact : sens conventionnel, dérivation (deux points communs), série (un seul chemin), courant alternatif 50 Hz.
- Le nombre d’électrons donné en **puissance de 10** avec l’unité absente (nombre sans dimension).
:::

:::erreur Pièges classiques
1. Oublier de convertir $5\ \mathrm{min}$ en secondes : $q = 1{,}5 \times 5 = 7{,}5\ \mathrm{C}$ est faux.
2. Écrire $I_2 = I \cdot I_1$ ou $I_2 = I/I_1$ : en dérivation les intensités s’**ajoutent**, elles ne se multiplient pas.
3. Dire que la lampe est en dérivation parce qu’elle est « après » les résistors : c’est le nombre de chemins qui compte, pas l’ordre.
4. Confondre continu et alternatif : 50 Hz signifie alternatif.
:::
