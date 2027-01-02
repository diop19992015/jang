---
titre: Lois statistiques de la transmission des caractères héréditaires
accroche: Monohybridisme · Dihybridisme · Interprétation chromosomique · Cartes factorielles
series: S2, S4, S5, S1, S3
ordre: 28
duree: 80
demo: false
objectifs:
  - Monohybridisme
  - Dihybridisme
  - Interprétation chromosomique
  - Cartes factorielles
---

:::remarque Objectif du chapitre
Les lois de Mendel sont le socle de toute la génétique : croisements, arbres généalogiques, groupes sanguins, drépanocytose. Il faut savoir **réaliser un croisement**, **prédire les proportions** (3:1, 9:3:3:1, 1:1, 1:1:1:1), **expliquer ces lois par la méiose** et **établir une carte factorielle** à partir de pourcentages de recombinés.
:::

## Rappels : le vocabulaire du croisement

:::definition Les mots-clés
- **Gène** : segment d’ADN qui code un caractère (ex. : gène de la couleur des graines).
- **Allèles** : formes différentes d’un même gène ($A$ et $a$).
- **Génotype** : ensemble des allèles d’un individu ($AA$, $Aa$, $aa$).
- **Phénotype** : expression du caractère (graines rondes, ridées).
- **Homozygote** : allèles identiques ($AA$ ou $aa$) ; **hétérozygote** : allèles différents ($Aa$).
- **Gènes indépendants** : portés par des paires de chromosomes différentes (ou très éloignés sur le même chromosome), ils se transmettent indépendamment l’un de l’autre.
:::

:::formule Le tableau de croisement (échiquier de Punnett)
Pour un croisement $Aa \times Aa$ :

| | $A$ | $a$ |
| --- | --- | --- |
| $A$ | $AA$ | $Aa$ |
| $a$ | $Aa$ | $aa$ |

D’où le rapport génotypique $1\,AA : 2\,Aa : 1\,aa$ et le rapport phénotypique $3\,\text{dominant} : 1\,\text{récessif}$.
:::

## Le monohybridisme

### L’expérience de Mendel sur un seul caractère

:::formule Le protocole (pois, 1866)
1. **Génération P** : croisement de lignées pures $AA$ (graines rondes) $\times$ $aa$ (graines ridées).
2. **Génération F1** : tous les hybrides $Aa$ — un seul phénotype (**rond**), le caractère ridé a **disparu**.
3. **Auto-fécondation de la F1** → **Génération F2** : les trois quarts sont ronds, un quart est ridé.
:::

:::formule Les lois de Mendel (monohybridisme)
- **Première loi, uniformité des hybrides** : le croisement de deux lignées pures donne une F1 homogène, tous hétérozygotes $Aa$.
- **Dominance** : dans un hétérozygote, un allèle (**dominant**, $A$) masque l’autre (**récessif**, $a$). Le phénotype récessif ne réapparaît que chez les homozygotes $aa$.
- **Deuxième loi, disjonction des allèles** (pureté des gamètes) : au moment de la **méiose**, les deux allèles d’un gène se **séparent** ; chaque gamète ne reçoit qu’**un seul allèle** de chaque gène, $A$ ou $a$, avec la même probabilité ($1/2$).
:::

:::remarque D’où vient le rapport 3:1 ?
$$
\underbrace{1/4\,AA}_{\text{rond}} + \underbrace{2/4\,Aa}_{\text{rond}} + \underbrace{1/4\,aa}_{\text{ridé}} = 3\,\text{rond} : 1\,\text{ridé}
$$
Les $AA$ et $Aa$ sont phénotypiquement identiques (dominance) : les $3/4$ de la F2 sont ronds. Le rapport **3:1** est donc le signe visible d’une **ségrégation mendélienne** d’un gène à deux allèles, avec dominance complète.
:::

### Le test-cross (croisement-test)

:::formule Pourquoi faire un test-cross ?
On croise un individu de phénotype dominant **de génotype inconnu** avec un homozygote récessif $aa$ :

| Génotype testé | Descendance attendue | Lecture |
| --- | --- | --- |
| $AA \times aa$ | $100\,\%$ $Aa$ (tous dominant) | lignée pure |
| $Aa \times aa$ | $50\,\%$ $Aa$ : $50\,\%$ $aa$ | hétérozygote |
:::

Un seul individu récessif dans la descendance prouve que le parent était $Aa$. C’est la méthode classique pour **révéler un génotype caché**.

:::exemple Chez l’homme : l’albinisme
L’albinisme est récessif ($a$). Un couple de phénotype normal qui a un enfant albinos est forcément $Aa \times Aa$ : comme en F2, le caractère récessif réapparaît chez un descendant. Chaque enfant a alors $1/4$ de chances d’être albinos, $1/2$ d’être porteur sain $Aa$, $1/4$ d’être homozygote normal $AA$.
:::

## Le dihybridisme : deux caractères à la fois

:::formule L’expérience de Mendel (deux caractères)
- P : $AABB$ (rond, jaune) $\times$ $aabb$ (ridé, vert)
- F1 : $AaBb$ (tous ronds, jaunes)
- F2 : auto-fécondation de la F1 → **9:3:3:1**

$$
9\,A\_B\_ : 3\,A\_bb : 3\,aaB\_ : 1\,aabb
$$
(avec $A$ = rond, $B$ = jaune ; en F2 apparaissent deux phénotypes **recombinés**, rond-vert et ridé-jaune, absents chez les parents)
:::

:::formule Troisième loi de Mendel — ségrégation indépendante des couples d’allèles
Lors de la **méiose**, les paires d’allèles de gènes **différents** se séparent **indépendamment** les unes des autres (si les gènes sont sur des chromosomes différents).
$$
AaBb \xrightarrow{\text{méiose}} AB : Ab : aB : ab \quad (\text{au } 1/4 \text{ chacun})
$$
Le croisement $AaBb \times AaBb$ donne $16$ combinaisons équiprobables, d’où les $9:3:3:1$.
:::

:::erreur Attention
Le rapport **9:3:3:1** n’est valable que si les gènes sont **indépendants** et si les deux couples d’allèles présentent une **dominance complète**. Sinon, on observe des rapports déviés : dominance incomplète ou codominance ($1:2:1$ pour un gène), allèle létal ($2:1$), gènes liés (classes parentales majoritaires), interactions entre gènes.
:::

:::exemple Un croisement dihybride utile
Croisement $AaBb \times aabb$ (test-cross dihybride) : $AaBb$ donne 4 gamètes équiprobables, donc la descendance se répartit en **1:1:1:1** — la preuve expérimentale de l’indépendance des gènes, plus rapide à lire que le 9:3:3:1.
:::

## L’interprétation chromosomique

:::formule Les lois de Mendel expliquées par la méiose
| Loi de Mendel | Événement de la méiose |
| --- | --- |
| **Ségrégation** | en **anaphase I**, les deux chromosomes homologues (portant $A$ et $a$) partent vers les pôles opposés : chaque gamète reçoit **un seul allèle** |
| **Indépendance** | en **métaphase I**, l’orientation de chaque paire est **aléatoire** : la paire $A/a$ se place indépendamment de la paire $B/b$, puis les homologues se séparent en anaphase I → 4 types de gamètes en parts égales |
:::

:::formule Le brassage interchromosomique
$$
\underbrace{AaBb}_{\text{2 paires}} \xrightarrow{\text{orientations indépendantes}} 2^2 = 4\ \text{types de gamètes} \xrightarrow{\text{F1} \times \text{F1}} 9:3:3:1
$$
Pour $n$ couples de gènes indépendants : $2^n$ types de gamètes, $2^n$ phénotypes et $3^n$ génotypes dans la F2 (dominance complète). Le brassage interchromosomique crée de **nouvelles combinaisons d’allèles** — source de la diversité des gamètes.
:::

:::remarque Et le brassage intrachromosomique ?
Les gènes situés sur le **même** chromosome tendent à être transmis ensemble (gènes **liés**) : le 9:3:3:1 disparaît. Mais les **crossing-over** de la **prophase I** échangent des segments entre chromatides de chromosomes homologues et **dissocient** partiellement les gènes liés : c’est le brassage intrachromosomique, qui produit des gamètes **recombinés** minoritaires et rend possible l’établissement des cartes factorielles.
:::

## Les cartes factorielles

:::definition Carte factorielle (carte génétique)
Carte qui indique l’**ordre** des gènes sur un chromosome et leurs **distances** relatives, exprimées en **centimorgans (cM)** : $1\ \text{cM} = 1\,\%$ de recombinaison.
:::

:::formule Calculer une distance
$$
d(\text{cM}) = \frac{\text{nombre de recombinés}}{\text{nombre total de descendants}} \times 100
$$
Descendance : $720$ individus, dont $60$ recombinés :
$$
d = \frac{60}{720} \times 100 \approx 8{,}3\ \text{cM}
$$
Les gènes $A$ et $B$ sont donc voisins (écart faible) : ils sont **liés**, mais le crossing-over les sépare encore chez $8\,\%$ des gamètes.
:::

:::methode Lire une carte factorielle
1. Lire l’**ordre** des gènes le long du chromosome ($A - 8{,}3 - B - 12 - C$).
2. Additionner les distances pour les gènes non adjacents : $d(A,C) = 8{,}3 + 12 = 20{,}3$ cM.
3. Retrouver l’écart de recombinaison : plus les gènes sont éloignés, plus il y a de recombinés (jamais plus de **50 %**, valeur qui correspond à un comportement d’indépendance).
4. Pour placer trois gènes, comparer les trois distances : le gène du milieu est celui pour lequel la somme des deux petites distances donne la grande.
:::

:::remarque Pourquoi 50 % au maximum ?
Pour des gènes très éloignés, un ou plusieurs crossing-over se produisent presque toujours entre eux, mais un crossing-over ne concerne que deux des quatre chromatides : la fréquence de recombinaison mesurée **ne dépasse jamais 50 %**. Ces gènes se comportent **comme s’ils étaient indépendants**, même s’ils sont sur le même chromosome. Une distance se mesure donc bien entre gènes **voisins** ; les grandes distances d’une carte s’obtiennent en additionnant les intervalles.
:::

:::exemple Applications
Chez l’homme, les gènes de l’**hémophilie** et du **daltonisme** sont tous deux situés sur le chromosome X : ce sont des gènes liés, placés sur la carte de ce chromosome (l’albinisme, lui, est dû à un gène autosomique). Dans l’**élevage** et la **sélection du mil et de l’arachide**, les cartes génétiques aident les sélectionneurs à suivre les gènes de résistance à la sécheresse ou aux maladies, et à associer plusieurs qualités dans une même variété.
:::

## Ce qu’il faut retenir

- **Monohybridisme** : $F1$ uniforme (1re loi), $F2$ en **3:1** ; **dominance** et **disjonction des allèles** (2e loi : un allèle par gamète).
- **Test-cross** : $Aa \times aa$ → 1:1 ; $AA \times aa$ → 100 % dominant : on en déduit le génotype.
- **Dihybridisme** : gènes indépendants, $F2$ en **9:3:3:1**, $F1$ × test-cross en 1:1:1:1.
- **Troisième loi** : ségrégation indépendante des couples d’allèles (orientation aléatoire en métaphase I, séparation en **anaphase I**) = brassage **interchromosomique** ($2^n$ gamètes).
- Les lois de Mendel ont une explication **chromosomique** : ségrégation et orientation aléatoire des homologues pendant la **méiose**.
- Gènes **liés** : crossing-over → **brassage intrachromosomique** → **cartes factorielles** en **cM** ($1\ \text{cM} = 1\,\%$ de recombinaison) ; les recombinés ne dépassent jamais 50 % : à 50 %, les gènes semblent indépendants.
