---
titre: Sujet type BAC — Circuits en série et en dérivation
difficulte: 3
type: bac
annee: 2023
indices:
  - Dans un circuit, suis le courant depuis le pôle + : partage = dérivation, boucle unique = série.
  - Série : I identique, U = U₁ + U₂. Dérivation : U identique, I = I₁ + I₂.
  - Réponds toujours au sens physique : pourquoi c’est dangereux, pourquoi ça protège, ce que change le montage.
---

## Énoncé

**Contexte.** Dans une installation de salle de classe, deux lampes $L_1$ et $L_2$ sont alimentées par un générateur de tension $U = 12\ \mathrm{V}$. L’élève réalise successivement deux montages :

- **Montage A** : les deux lampes en **série**. Dans ce montage, l’intensité mesurée est $I = 0{,}25\ \mathrm{A}$ et la tension aux bornes de $L_1$ est $U_1 = 7\ \mathrm{V}$.
- **Montage B** : les deux lampes en **dérivation** sur le même générateur. L’intensité dans $L_1$ est $I_1 = 0{,}4\ \mathrm{A}$ et celle dans $L_2$ est $I_2 = 0{,}25\ \mathrm{A}$.

**Partie A — Montage en série** (3 points)

1. Citer deux caractéristiques électriques du montage en série. (1 pt)
2. Calculer la tension $U_2$ aux bornes de la lampe $L_2$. Justifier par la relation utilisée. (1 pt)
3. Quelle est l’intensité dans la lampe $L_2$ ? Justifier. (1 pt)

**Partie B — Montage en dérivation** (3 points)

4. Citer deux caractéristiques électriques du montage en dérivation. (1 pt)
5. Que vaut la tension aux bornes de chaque lampe dans le montage B ? Justifier. (1 pt)
6. Calculer l’intensité totale $I$ délivrée par le générateur. (1 pt)

**Partie C — Comparaison et sécurité** (4 points)

7. Comparer les deux montages : lequel permet-il l’indépendance des lampes ? Justifier par le comportement en cas de panne d’une lampe. (1,5 pts)
8. Dans le montage A, les deux lampes sont-elles aussi lumineuses que dans le montage B ? Justifier brièvement. (1 pt)
9. Citer les deux organes de protection d’une installation domestique contre (a) la surintensité et (b) le choc électrique, et préciser le rôle de chacun. (1,5 pts)

**Barème total : 10 points**

## Solution

**1. Caractéristiques du montage en série.**

- Le **courant est identique** dans tous les récepteurs : $I = I_1 = I_2$.
- La **tension se répartit** entre les récepteurs : $U = U_1 + U_2$.
- Les récepteurs sont **indépendants** : la panne d’un seul interrompt tout le circuit. (Deux de ces caractéristiques suffisent.)

**2. Tension $U_2$ en série.**

En série, les tensions s’additionnent :

$$
U_2 = U - U_1 = 12 - 7 = 5\ \mathrm{V}
$$

$U_1 + U_2 = 7 + 5 = 12\ \mathrm{V}$, soit bien la tension du générateur.

**3. Courant dans $L_2$ en série.**

En série, le courant est le **même** dans toute la boucle :

$$
I_2 = I_1 = I = 0{,}25\ \mathrm{A}
$$

**4. Caractéristiques du montage en dérivation.**

- La **tension est identique** dans chaque branche : $U_1 = U_2 = U$ (chaque branche est reliée aux deux mêmes points).
- Le **courant se répartit** : $I = I_1 + I_2$.
- Les branches sont **indépendantes** : la panne d’une lampe n’affecte pas les autres. (Deux caractéristiques suffisent.)

**5. Tension en dérivation.**

Chaque lampe est reliée directement aux bornes du générateur :

$$
U_1 = U_2 = U = 12\ \mathrm{V}
$$

**6. Courant total en dérivation.**

En dérivation, les courants de branches s’additionnent :

$$
I = I_1 + I_2 = 0{,}4 + 0{,}25 = 0{,}65\ \mathrm{A}
$$

**7. Indépendance des lampes.**

C’est le **montage B (dérivation)** qui permet l’indépendance : chaque lampe forme sa propre branche, donc si $L_1$ grille, le courant continue de circuler dans la branche de $L_2$ et elle reste allumée. Dans le montage A (série), les lampes sont sur une **seule boucle** : si l’une grille, le circuit s’ouvre et **les deux s’éteignent**.

**8. Luminosité.**

Non : dans le montage A, chaque lampe ne reçoit qu’une **part** de la tension ($7\ \mathrm{V}$ et $5\ \mathrm{V}$, soit moins que les $12\ \mathrm{V}$ du générateur) : elle brille moins fort. Dans le montage B, chaque lampe reçoit **toute** la tension ($12\ \mathrm{V}$) : elle brille à sa pleine intensité. (En série, les lampes sont donc toujours plus faibles.)

**9. Protections.**

- (a) **Surintensité** : le **disjoncteur** (ou le **fusible**) détecte un courant trop élevé (court-circuit, surcharge) et **coupe le circuit** pour éviter l’échauffement et l’incendie.
- (b) **Choc électrique** : l’**interrupteur différentiel** compare le courant d’aller et de retour et **coupe** dès qu’il détecte une fuite à la terre (courant passant par un corps humain) ; le **fil (mise à la terre)** évacue vers le sol les fuites sur la masse métallique d’un appareil et déclenche la coupure du disjoncteur. (Réponse attendue : différentiel + terre, avec leurs rôles.)

:::methode Ce que le correcteur attend
- Les caractéristiques **citées par paire** (courant/tension, ou indépendance) pour chaque montage.
- Les calculs **posés avec la relation** : $U_2 = U - U_1$ (série), $I = I_1 + I_2$ (dérivation).
- La comparaison fondée sur la **tension reçue** par chaque lampe et sur le nombre de **boucles**.
- Les deux protections nommées **exactement** : disjoncteur/fusible (surintensité), différentiel + terre (choc).
:::

:::erreur Pièges classiques
1. Inverser : « en série la tension est identique, en dérivation le courant est identique » — c’est l’inverse.
2. Additionner les courants en série ou « partager » la tension en dérivation.
3. Écrire $U_2 = U - U_1$ sans citer la règle de la série.
4. Donner le différentiel comme protection contre la surintensité (il protège contre les **fuites** ; c’est le disjoncteur qui traite la surintensité).
:::
