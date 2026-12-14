## Le vocabulaire du croisement

:::formule Tableau de référence — les mots de la génétique
| Terme | Définition | Exemple |
| --- | --- | --- |
| **Gène** | segment d’ADN codant un caractère | gène $A$ de la couleur des graines |
| **Allèles** | formes alternatives d’un même gène | $A$ (rond) et $a$ (ridé) |
| **Génotype** | ensemble des allèles | $AA$, $Aa$, $aa$ |
| **Phénotype** | expression observée du caractère | graines rondes / ridées |
| **Homozygote** | allèles identiques | $AA$ ou $aa$ (lignée pure) |
| **Hétérozygote** | allèles différents | $Aa$ |
| **Dominant / récessif** | s’exprime en hétérozygote / masqué | $A$ / $a$ |
| **Lignée pure** | homozygote pour les gènes étudiés | $AA \times aa$ |
:::

## Monohybridisme

:::formule Tableau — le croisement de Mendel
| Génération | Croisement | Génotypes | Phénotypes |
| --- | --- | --- | --- |
| **P** | $AA \times aa$ | lignées pures | 1 rond, 1 ridé |
| **F1** | $Aa$ (auto-fécondation) | $100\,\% Aa$ | $100\,\%$ rond |
| **F2** | $Aa \times Aa$ | $1\,AA : 2\,Aa : 1\,aa$ | **3 rond : 1 ridé** |
:::

:::formule Tableau — les trois rapports à connaître
| Croisement | Rapport génotypique | Rapport phénotypique |
| --- | --- | --- |
| $Aa \times Aa$ | $1:2:1$ | **3:1** |
| $Aa \times aa$ (test-cross) | $1:1$ | **1:1** |
| $AA \times aa$ | $100\,\% Aa$ | $100\,\%$ dominant |
:::

:::formule Schéma légendé — le test-cross
1. Un individu de **phénotype dominant**, génotype **inconnu** ($A\_$).
2. Croisement avec un **homozygote récessif** $aa$ : celui-ci ne fournit que des gamètes $a$.
3. Lecture : si **tous** les descendants sont dominant → le parent était $AA$ ; s’il y a **un récessif sur deux** → le parent était $Aa$.
4. Le récessif **révèle** le génotype caché : c’est la force du test-cross.
:::

## Dihybridisme

:::formule Tableau — dihybridisme et dominance complète
| Croisement | Gamètes | Rapport phénotypique F2 |
| --- | --- | --- |
| $AaBb \times AaBb$ | $AB, Ab, aB, ab$ (1/4) | **9:3:3:1** |
| $AaBb \times aabb$ (test-cross) | $AB, Ab, aB, ab$ × $ab$ | **1:1:1:1** |
| $AABb \times aaBb$ | $AB, Ab$ × $aB, ab$ | **3:1** (seul le gène B ségrège) |
:::

:::formule Tableau — décomposition du 9:3:3:1
| Classe | Génotypes | Proportion | Phénotype (A = rond, B = jaune) |
| --- | --- | --- | --- |
| Double dominant | $A\_B\_$ | $9/16$ | rond, jaune |
| Simple dominant | $A\_bb$ | $3/16$ | rond, vert |
| Simple dominant | $aaB\_$ | $3/16$ | ridé, jaune |
| Double récessif | $aabb$ | $1/16$ | ridé, vert |
:::

:::remarque Généralisation
Pour $n$ couples de gènes **indépendants** et à dominance complète :
$$
\text{gamètes} = 2^n \qquad \text{phénotypes F2} = 2^n \qquad \text{génotypes F2} = 3^n \qquad \text{combinaisons de gamètes} = 4^n
$$
$n = 2$ : $4$ gamètes, $2^2 = 4$ phénotypes ($9:3:3:1$), $3^2 = 9$ génotypes, $4^2 = 16$ combinaisons de gamètes.
:::

## Interprétation chromosomique des lois

:::formule Tableau de référence — méiose et lois de Mendel
| Observation mendélienne | Événement de la méiose | Moment |
| --- | --- | --- |
| Ségrégation des allèles | séparation des **chromosomes homologues** ($A$ face à $a$) | **anaphase I** |
| Un allèle par gamète | réduction chromatique : $2n \to n$ | fin de la méiose |
| Indépendance des gènes | **orientation aléatoire** de chaque paire sur la plaque | métaphase I |
| Diversité des gamètes | $2^n$ combinaisons possibles | anaphase I |
| Gènes liés dissociés | **crossing-over** entre chromatides homologues | **prophase I** |
:::

:::formule Schéma légendé — orientation aléatoire (dihybridisme $AaBb$)
1. **Métaphase I** : les deux paires de chromosomes homologues s’alignent au hasard.
2. Orientation 1 : paire $(A, a)$ et paire $(B, b)$ orientées « A vers la gauche » → gamètes $AB$ et $ab$.
3. Orientation 2 : paire $(B, b)$ inversée → gamètes $Ab$ et $aB$.
4. Les deux orientations sont **équiprobables** : les 4 gamètes sortent en parts égales → d’où le 9:3:3:1.
:::

:::formule Tableau — brassages
| Type | Ce qui se brasse | Source | Résultat |
| --- | --- | --- | --- |
| **Interchromosomique** | paires de chromosomes différentes | orientation aléatoire anaphase I | $2^n$ gamètes, 9:3:3:1 |
| **Intrachromosomique** | gènes d’un même chromosome | **crossing-over** prophase I | recombinants, cartes factorielles |
:::

## Cartes factorielles

:::formule Tableau de référence — lire et calculer
| Opération | Formule / règle | Exemple |
| --- | --- | --- |
| Distance entre gènes voisins | $d = \dfrac{\text{recombinés}}{\text{total}} \times 100$ | $60/720 = 8{,}3$ cM |
| Distance entre gènes non adjacents | **somme** des intervalles | $A{-}8{,}3{-}B{-}12{-}C \Rightarrow d(A,C)=20{,}3$ cM |
| Unité | $1\ \text{cM} = 1\,\%$ de recombinaison | — |
| Maximum mesurable | $\approx 50$ cM (50 % de recombinés) | au-delà : apparente indépendance |
| Ordre des gènes | déduit des distances croisées | $A - B - C$ le long du chromosome |
:::

:::formule Schéma légendé — une carte factorielle
1. Ligne horizontale = chromosome, marqueurs positionnés selon les distances.
2. Intervalles : $A \overset{8{,}3}{-\!-\!-} B \overset{12}{-\!-\!-} C$ (en cM).
3. Gènes proches ($< 5$ cM) : rarement séparés, presque toujours transmis ensemble.
4. Gènes éloignés ($> 50$ cM) : se comportent comme indépendants, inutilisables pour la carte.
:::

:::remarque Applications
- **Médecine** : localiser les gènes de maladies liées au sexe (hémophilie, daltonisme sur le chromosome X) et proposer un conseil génétique.
- **Agriculture au Sénégal** : suivre les gènes de résistance du **mil** et de l’**arachide** aux sécheresses et aux maladies pour accélérer la sélection variétale (ISRA, stations de Bambey).
- **Élevage** : associer dans une même lignée les gènes de qualité de la viande et de résistance aux maladies du bétail.
:::
