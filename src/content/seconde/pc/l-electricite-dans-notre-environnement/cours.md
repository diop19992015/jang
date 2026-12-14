---
titre: P1. L’électricité dans notre environnement
accroche: Modes d’électrisation · Deux espèces de charges, Q = n·e · Conducteurs et isolants
series: L
ordre: 1
duree: 30
demo: false
objectifs:
  - Modes d’électrisation
  - Deux espèces de charges, Q = n·e
  - Conducteurs et isolants
---

:::remarque À quoi ça sert au BAC ?
L’électricité domine la partie « phénomènes électriques » du programme : comprendre l’électrisation, les deux espèces de charges et la conduction permet de résoudre les questions de départ de nombreux sujets (objet chargé, échange de charges, isolant qui se décharge). Le calcul $Q = n \cdot e$ avec $e = 1{,}6 \times 10^{-19}\ \mathrm{C}$ revient régulièrement.
:::

## L’électrisation d’un corps

:::definition Électrisation
Un corps est **électrisé** (ou chargé électriquement) lorsqu’il possède un excès ou un déficit d’électrons, lui donnant une charge électrique nette non nulle.
:::

:::formule Les trois modes d’électrisation
| Mode | Principe | Exemple |
| --- | --- | --- |
| **Par frottement** | deux corps frottés l’un contre l’autre échangent des électrons | bâton de résine frotté sur de la laine |
| **Par contact** | un corps chargé touche un corps neutre : les charges se partagent | boule métallique chargée touchée à une seconde |
| **Par influence (induction)** | un corps chargé, **sans contact**, attire les charges d’un corps voisin : ce dernier se charge par **mise à la terre** puis déconnexion | chargeur près d’un métal, coupure du fil de terre |
:::

:::remarque L’électrisation par influence
1. Approcher un corps positif d’un conducteur neutre : les électrons du conducteur migrent du côté du chargeur (face la plus proche négative, l’autre positive).
2. **Mettre à la terre** le conducteur (le sol absorbe les électrons excédentaires).
3. **Retirer la terre**, puis le chargeur : le conducteur reste chargé **négativement**.

Aucun contact direct n’a eu lieu : c’est le mode utilisé pour charger un objet par un chargeur à friction sans le toucher.
:::

:::erreur Les erreurs qui coûtent des points
1. Dire que l’électrisation par influence exige un contact (elle n’en exige **jamais** : c’est sa définition).
2. Oublier que c’est toujours **les électrons** qui se déplacent, jamais les noyaux.
3. Affirmer qu’un corps neutre « n’a aucune charge » : il contient autant de charges positives que négatives, il est **globalement neutre**.
:::

## Les deux espèces de charges

:::formule Charges électriques
| Espèce | Symbole | Porteur | Charge |
| --- | --- | --- | --- |
| Positive | $+$ | proton (noyau) | $+e$ |
| Négative | $-$ | **électron** | $-e$ |

Elementaire :
$$
e = 1{,}6 \times 10^{-19}\ \mathrm{C}
$$

Règle : **même espèce → répulsion ; espèces différentes → attraction.**
:::

:::formule Charge totale d’un corps
Un corps possède $n$ électrons **en excès** ou en déficit par rapport à son état neutre :

$$
Q = n \cdot e
$$

- $Q$ : charge en coulombs ($\mathrm{C}$) ;
- $n$ : nombre d’électrons (sans unité) ;
- $e = 1{,}6 \times 10^{-19}\ \mathrm{C}$ : charge élémentaire.

Excès d’électrons → $Q$ **négatif** ; déficit d’électrons → $Q$ **positif**.
:::

:::methode Calculer une charge
1. Déterminer $n$ : excès (charge négative) ou déficit (charge positive) d’électrons.
2. Écrire $Q = n \cdot e$ avec $e = 1{,}6 \times 10^{-19}\ \mathrm{C}$.
3. Remplacer et calculer : le résultat est en $\mathrm{C}$, **signé** selon le sens de l’écart.
4. Vérifier l’ordre de grandeur : $1\ \mathrm{C}$ correspond à $n = 1/(1{,}6 \times 10^{-19}) \approx 6{,}25 \times 10^{18}$ électrons — une charge de quelques coulombs est **énorme** au niveau microscopique.
:::

:::exemple Un corps chargé négativement
Un objet a reçu $n = 10^{12}$ électrons supplémentaires :

$$
Q = -n \cdot e = -10^{12} \times 1{,}6 \times 10^{-19} = -1{,}6 \times 10^{-7}\ \mathrm{C} = -0{,}16\ \mathrm{\mu C}
$$

Le signe $-$ traduit l’excès d’électrons.
:::

:::piege Le signe de Q
Un **excès** d’électrons donne $Q < 0$ ; un **déficit** donne $Q > 0$. Oublier le signe fait perdre la moitié des points d’un calcul. En phrase : « l’objet est chargé négativement car il a **gagné** des électrons ».
:::

## Conducteurs et isolants

:::formule Comparaison
| | Conducteur | Isolant (diélectrique) |
| --- | --- | --- |
| Électrons | **libres** de se déplacer | **liés**, quasi immobiles |
| Conduction du courant | oui | non |
| Exemples | métaux (cuivre, aluminium, or), humideur de la peau | verre, plastique, caoutchouc, bois sec, air |
| Électrisation | les charges se répartissent à la surface ; le corps se **décharge** au contact d’un conducteur relié à la terre | les charges **restent** localisées où on les a déposées |
:::

:::remarque Pourquoi l’air est-il un isolant… sauf si ?
L’air est un isolant : il bloque le passage des charges. Mais sous une **forte tension**, il peut être « percé » : l’air s’ionise et devient conducteur — c’est l’**arc électrique** (étincelle, éclair). Dans l’air sec, il faut environ $3\,000\ \mathrm{V}$ pour une étincelle de $1\ \mathrm{mm}$. La tension du secteur ne fait pas jaillir d’étincelle à distance, mais le contact avec un fil sous tension est mortel : le corps humain conduit le courant.
:::

:::exemple Décharge par conduction
Une personne électrisée par frottement touche un conducteur relié à la terre (robinet métallique) : ses charges s’écoulent vers le sol et elle n’est plus chargée. C’est la **mise à la terre** qui décharge un corps conducteur ; un objet en plastique chargé, lui, garde ses charges (isolant).
:::

:::erreur Les erreurs qui coûtent des points
1. Classer le bois **humide** comme isolant : l’eau le rend conducteur — seul le bois **sec** isole.
2. Dire qu’un isolant « empêche les charges d’exister » : il empêche seulement leur **circulation**.
3. Oublier que l’**humidité** et la peau humaine conduisent : c’est pour cela qu’un choc électrique est dangereux.
:::

## Ce qu’il faut retenir

- **Trois modes d’électrisation** : frottement (échange), contact (partage), influence (**sans contact** + mise à la terre).
- Un corps neutre a autant de charges $+$ que $-$ ; électrisé = excès ou déficit d’**électrons**.
- Deux espèces : proton ($+e$) et électron ($-e$) ; **même espèce → répulsion, différentes → attraction**.
- $Q = n \cdot e$ avec $e = 1{,}6 \times 10^{-19}\ \mathrm{C}$ ; excès d’électrons → $Q < 0$.
- **Conducteurs** (électrons libres, métaux) vs **isolants** (électrons liés, verre, plastique) ; l’air isole sauf forte tension (arc électrique).
- Seuls les **électrons** se déplacent ; la terre décharge un conducteur.
