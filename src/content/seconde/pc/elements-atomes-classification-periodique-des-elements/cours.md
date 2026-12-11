---
titre: C2. Éléments, atomes, classification périodique des éléments
accroche: Structure de l’atome, isotopes · Structure électronique · Classification périodique et ions
series: S1, S2, S3, S4, S5, STIDD
ordre: 27
duree: 50
demo: false
objectifs:
  - Structure de l’atome, isotopes
  - Structure électronique
  - Classification périodique et ions
---

:::remarque À quoi ça sert au BAC ?
La structure de l’atome est la clef de voûte de toute la chimie du BAC S : déterminer $Z$, $N$ et le nombre d’électrons, écrire une configuration électronique, reconnaître les isotopes, utiliser la classification périodique, déduire la charge d’un ion… Ces acquis sont réutilisés dans les questions de liaisons, de réactions et d’ions — souvent pour des points faciles en début de sujet.
:::

## Structure de l’atome

:::definition Atome
Un **atome** est constitué d’un **noyau**, compact et chargé positivement, entouré d’un nuage d’**électrons** chargés négativement. Le noyau contient des **protons** (charge $+$) et des **neutrons** (neutres).
:::

:::formule Composition du noyau et symbole de l’élément
- **Numéro atomique** $Z$ : nombre de **protons** (il identifie l’élément !).
- **Masse atomique** $A$ : nombre de **protons + neutrons**.
- **Nombre de neutrons** : $N = A - Z$.

$$
^{A}_{Z}\mathrm{X} \qquad \text{ex. :} \quad ^{23}_{11}\mathrm{Na} \Rightarrow Z = 11,\ A = 23,\ N = 12
$$

Atome **neutre** : nombre d’électrons $= Z$.
:::

:::formule Ordres de grandeur
| Espèce | Rayon approximatif |
| --- | --- |
| Atome | $\approx 10^{-10}\ \mathrm{m}$ ($0{,}1\ \mathrm{nm}$) |
| Noyau | $\approx 10^{-15}\ \mathrm{m}$ (100 000 fois plus petit) |
| Électron | considéré comme ponctuel ($< 10^{-18}\ \mathrm{m}$) |

Le noyau contient **presque toute la masse** mais occupe un volume dérisoire.
:::

:::exemple Trois figures de l’atome de carbone
$$
^{12}_{\ 6}\mathrm{C} : Z = 6,\ N = 6,\ \text{électrons} = 6 \qquad
^{14}_{\ 6}\mathrm{C} : Z = 6,\ N = 8,\ \text{électrons} = 6
$$

Même $Z$ (même élément, carbone) mais $N$ différent : ce sont deux **isotopes**.
:::

:::erreur Les erreurs qui coûtent des points
1. Confondre $Z$ et $A$ : le **$Z$** (protons) définit l’élément, pas la masse.
2. Oublier que dans un atome neutre, les électrons valent $Z$ — mais dans un **ion**, ils en diffèrent.
3. Écrire « l’atome est plein » : il est **essentiellement vide** (noyau minuscule face au nuage électronique).
:::

## Les isotopes

:::definition Isotopes
Les **isotopes** d’un même élément sont des atomes de **même numéro atomique $Z$** (même nombre de protons, donc même élément) mais de **nombre de neutrons $N$ différents** : ils ont donc des masses atomiques $A$ différentes.
:::

:::formule Exemples d’isotopes
| Éléments | $Z$ | $N$ | $A$ | Remarque |
| --- | --- | --- | --- | --- |
| $^{1}_{1}\mathrm{H}$, $^{2}_{1}\mathrm{H}$ (deutérium), $^{3}_{1}\mathrm{H}$ (tritium) | 1 | 0, 1, 2 | 1, 2, 3 | 3 isotopes de l’hydrogène |
| $^{12}_{\ 6}\mathrm{C}$, $^{13}_{\ 6}\mathrm{C}$, $^{14}_{\ 6}\mathrm{C}$ | 6 | 6, 7, 8 | 12, 13, 14 | le $^{14}\mathrm{C}$ est radioactif (datation) |
| $^{35}_{17}\mathrm{Cl}$, $^{37}_{17}\mathrm{Cl}$ | 17 | 18, 20 | 35, 37 | mélange naturel $\approx 75\,\%$ / $25\,\%$ |
:::

:::remarque Propriétés des isotopes
Les isotopes d’un même élément ont la **même structure électronique** (même $Z$ → même nombre d’électrons) : ils ont donc des **propriétés chimiques identiques**. Seules leurs propriétés **nucléaires** (masse, radioactivité) diffèrent — c’est ce qui permet la datation au carbone 14.
:::

## La structure électronique

:::definition Couches électroniques
Les électrons occupent des **couches** notées K, L, M, N… (de l’intérieur vers l’extérieur). La couche $n$ contient au maximum $2n^{2}$ électrons :

| Couche | $n$ | Capacité maximale $2n^{2}$ |
| --- | --- | --- |
| K | 1 | $2$ |
| L | 2 | $8$ |
| M | 3 | $18$ (8 pour les éléments courants) |
| N | 4 | $32$ |
:::

:::formule Règles de remplissage (20 premiers éléments)
1. Les électrons remplissent les couches **de l’intérieur vers l’extérieur**.
2. La **couche externe** ne contient jamais plus de **8 électrons** (octet).
3. La couche externe (niveau de valence) a au maximum $8\ \mathrm{e^-}$ pour $Z \le 20$.

Séquence des structures externes : **2 · 8 · 8 · 2** (K→Ca).
:::

:::formule Configurations types
| Élément | $Z$ | Structure électronique | Couches |
| --- | --- | --- | --- |
| Hydrogène $\mathrm{H}$ | 1 | $1$ | K : 1 |
| Carbone $\mathrm{C}$ | 6 | $2, 4$ | K : 2, L : 4 |
| Sodium $\mathrm{Na}$ | 11 | $2, 8, 1$ | K : 2, L : 8, M : 1 |
| Chlore $\mathrm{Cl}$ | 17 | $2, 8, 7$ | K : 2, L : 8, M : 7 |
| Argon $\mathrm{Ar}$ | 18 | $2, 8, 8$ | octet complet |
| Calcium $\mathrm{Ca}$ | 20 | $2, 8, 8, 2$ | K : 2, L : 8, M : 8, N : 2 |
:::

:::methode Écrire une structure électronique
1. Repérer $Z$ (numéro dans la classification).
2. Répartir les $Z$ électrons : K (max 2) → L (max 8) → M (max 8 jusqu’à $Z = 20$) → N (max 2).
3. Vérifier : somme des électrons $= Z$ (atome neutre) et dernière couche $\le 8$.
4. Identifier le **nombre d’électrons de valence** : ce sont ceux de la **couche externe**.
:::

:::exemple Configuration du fer ($Z = 26$) — hors des 20 premiers
Pour $Z = 26$ : $2, 8, 14, 2$ (la couche M se remplit au-delà de 8). Dans ce programme ($Z \le 20$), on reste sur la règle 2-8-8-2.
:::

:::piege La règle « 8 » au-delà de 20 éléments
Pour $Z \le 20$, on écrit la troisième couche à 8 puis on passe à la quatrième ($2, 8, 8, 2$) : c’est la **règle du cours de Seconde**. Un tableau donnant $2, 8, 18, 2$ pour le calcium est « vrai » au sens des sous-couches mais **non conforme** à la règle enseignée (2-8-8-2) : respecter la convention du programme.
:::

## La classification périodique

:::definition Classification périodique
La **classification périodique** range les éléments par **ordre croissant de numéro atomique $Z$**, en alignant ceux qui ont le **même nombre d’électrons de valence** dans une même **colonne (groupe)**. Les éléments d’une même **ligne (période)** ouvrent une nouvelle couche.
:::

:::formule Repères de lecture
| Notion | Ce qu’elle indique |
| --- | --- |
| **Période** (ligne) | numéro de la **couche la plus externe** (ex. : $\mathrm{Na}$ en période 3 → couche M) |
| **Groupe** (colonne) | même nombre d’**électrons de valence** (groupe 1 : 1 $\mathrm{e^-}$ ; groupe 17 : 7 $\mathrm{e^-}$ ; groupe 18 : 8 $\mathrm{e^-}$) |
| **Métaux** (gauche et centre) | perdent leurs électrons de valence (bonne conductibilité, brillants) |
| **Non-métaux** (droite) | gagnent ou partagent des électrons |
| **Gaz nobles** (groupe 18) | octet complet : très peu réactifs |
:::

:::formule Les familles à connaître
| Famille | Groupe | Exemple | Électrons de valence |
| --- | --- | --- | --- |
| Métaux alcalins | 1 | $\mathrm{Na}$, $\mathrm{K}$ | 1 |
| Alcalino-terreux | 2 | $\mathrm{Ca}$, $\mathrm{Mg}$ | 2 |
| Halogènes | 17 | $\mathrm{F}$, $\mathrm{Cl}$, $\mathrm{Br}$ | 7 |
| Gaz nobles | 18 | $\mathrm{He}$, $\mathrm{Ne}$, $\mathrm{Ar}$ | 8 (2 pour He) |
:::

:::formule Tendances (périodicité)
- **Rayon atomique** : diminue **le long d’une période** ($Z$ augmente, le noyau attire plus fortement) et augmente **dans un groupe** (couche supplémentaire).
- **Caractère métallique** : augmente vers la **gauche et vers le bas**.
- **Caractère non métallique** : augmente vers la **droite et vers le haut**.
- Les éléments d’un même **groupe** ont le même nombre d’électrons de valence → **propriétés chimiques analogues** (ex. : $\mathrm{Na}$ et $\mathrm{K}$ réagissent tous deux avec l’eau).
:::

:::exemple Lire la classification
Le chlore $\mathrm{Cl}$ ($Z = 17$) : période 3 (3 couches), groupe 17 (7 électrons de valence) : c’est un **non-métal halogène**, voisin du fluor (même famille → mêmes propriétés : forme $\mathrm{X^-}$ et réagit avec les métaux).
:::

## Les ions

:::definition Ion
Un **ion** est un atome (ou groupement d’atomes) ayant **gagné ou perdu un ou plusieurs électrons**, donc chargé électriquement :
- **cation** (charge $+$) : l’atome a **perdu** des électrons de valence ;
- **anion** (charge $-$) : l’atome a **gagné** des électrons.
:::

:::formule Calcul de la charge ionique
$$
\text{Charge} = Z - (\text{nombre d’électrons de l’ion})
$$

| Élément | Structure | Ion formé | Électrons de l’ion | Charge |
| --- | --- | --- | --- | --- |
| $\mathrm{Na}$ | $2, 8, 1$ | $\mathrm{Na^+}$ | 10 | $11 - 10 = +1$ |
| $\mathrm{Mg}$ | $2, 8, 2$ | $\mathrm{Mg^{2+}}$ | 10 | $12 - 10 = +2$ |
| $\mathrm{Cl}$ | $2, 8, 7$ | $\mathrm{Cl^-}$ | 18 | $17 - 18 = -1$ |
| $\mathrm{O}$ | $2, 6$ | $\mathrm{O^{2-}}$ | 10 | $8 - 10 = -2$ |
:::

:::formule Règle de l’octet
Les atomes **gagnent, perdent ou partagent** des électrons pour atteindre la structure d’un **gaz noble** : un nombre de **8** électrons sur la couche externe (2 pour l’hélium). C’est cette recherche d’octet qui **pousse à la formation des ions et des liaisons**.
:::

:::exemple Formation du chlorure de sodium
$\mathrm{Na}$ ($2,8,1$) **perd** 1 $\mathrm{e^-}$ → $\mathrm{Na^+}$ ($2,8$, structure de $\mathrm{Ne}$) ;
$\mathrm{Cl}$ ($2,8,7$) **gagne** 1 $\mathrm{e^-}$ → $\mathrm{Cl^-}$ ($2,8,8$, structure de $\mathrm{Ar}$).

L’échange d’électron donne deux ions de signes opposés qui s’attirent : c’est l’origine de la **liaison ionique**.
:::

:::erreur Les erreurs qui coûtent des points
1. Dire que le sodium « gagne » 7 électrons pour compléter sa couche : un métal **perd** ses électrons de valence (il n’atteint pas 8, il descend à 8 de la couche précédente).
2. Calculer la charge sans vérifier $Z$ (ex. : $\mathrm{O^{2-}}$ a bien 10 électrons, pas 8).
3. Écrire $\mathrm{Na^+}$ avec une couche M encore peuplée : $\mathrm{Na^+}$ a la structure $2, 8$ (la couche M est **vidée**).
:::

## Ce qu’il faut retenir

- **Atome** : noyau ($Z$ protons + $N$ neutrons) + $Z$ électrons (atome neutre) ; $A = Z + N$ ; symbole $^{A}_{Z}\mathrm{X}$.
- **Isotopes** : même $Z$, $N$ différents → mêmes propriétés chimiques, masses différentes.
- **Structures électroniques** : couches K, L, M… ; max $2n^{2}$ ; règle du programme : **2, 8, 8, 2** ($Z \le 20$) ; valence = couche externe.
- **Classification** : périodes = couches, groupes = même valence ; tendances (rayon, caractère métallique) ; familles : alcalins (1), alcalino-terreux (2), halogènes (17), gaz nobles (18).
- **Ions** : cation = perte d’électrons ($+$), anion = gain ($-$) ; charge $= Z - \text{électrons}$ ; recherche d’**octet**.
- Vérifier toujours : somme des électrons $= Z$ (neutre), dernière couche $\le 8$, charge cohérente avec $Z$.
