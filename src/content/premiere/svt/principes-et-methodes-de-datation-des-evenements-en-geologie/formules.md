## La datation relative

:::formule Les quatre principes
| Principe | Énoncé | Ce qu’il permet de dire |
| --- | --- | --- |
| **Superposition** | dans une série non perturbée, le lit inférieur est le **plus ancien** | ordre des couches |
| **Continuité latérale** | un lit se poursuit latéralement jusqu’à ses limites | corréler deux coupes |
| **Inclusion** | la roche qui **contient** un fragment est **plus récente** | dater brèches et blocs |
| **Recoupement** | ce qui **tranche** (intrusion, faille) est **plus régent** | dater les phases tectoniques |
:::

:::methode Analyser une coupe en 4 gestes
1. Lire les couches de bas en haut (superposition).
2. Repérer les **intrusions** : elles coupent les couches → postérieures.
3. Repérer **failles et plis** : postérieurs aux couches déformées.
4. Repérer les **surfaces d’érosion** : elles marquent une **lacune** de temps.
:::

:::remarque Un exemple type
Un granite traverse les couches A, B, C ; une couche D repose à plat sur le granite érodé. Ordre : A → B → C → granite → érosion → D. Le granite est donc **plus jeune que C** mais **plus ancien que D** : c’est le principe du **recoupement** combiné à la **superposition**.
:::

## La datation absolue

:::formule Les couples isotopiques
| Parent (instable) | Fils (stable) | Demi-vie | Plage d’utilisation |
| --- | --- | --- | --- |
| **Uranium 238** | Plomb 206 | **4,47 Ga** | > 1 Ma (roches anciennes) |
| Uranium 235 | Plomb 207 | 0,7 Ga | > 1 Ma |
| **Potassium 40** | Argon 40 | **1,25 Ga** | roches volcaniques |
| Rubidium 87 | Strontium 87 | 48,8 Ga | roches cristallines |
| **Carbone 14** | Azote 14 | **5730 ans** | < 50 000 ans (os, bois) |
:::

:::formule La formule de datation
$$
N = N_0 \times \left(\frac{1}{2}\right)^{t / T_{1/2}} \qquad \Leftrightarrow \qquad t = T_{1/2} \times \log_2\left(\frac{N_0}{N}\right)
$$
:::

:::formule Le tableau des demi-vies
| Fraction du parent restante | Nombre de demi-vies $k$ | Âge |
| --- | --- | --- |
| 1/2 | 1 | $1 \times T_{1/2}$ |
| 1/4 | 2 | $2 \times T_{1/2}$ |
| 1/8 | 3 | $3 \times T_{1/2}$ |
| 1/16 | 4 | $4 \times T_{1/2}$ |
:::

:::methode Calculer un âge en 3 lignes
1. Écrire la fraction restante : $\dfrac{N}{N_0}$.
2. Trouver $k$ tel que $\dfrac{1}{2^k} = \dfrac{N}{N_0}$ (1/2 → 1, 1/4 → 2, 1/8 → 3…).
3. $t = k \times T_{1/2}$ et donner l’unité.
:::

:::exemple Deux calculs types
- Il reste **1/4** de K-40 : $k = 2$ → $t = 2 \times 1{,}25 = 2{,}5$ Ga.
- Il reste **1/8** de C-14 : $k = 3$ → $t = 3 \times 5730 = 17\,190$ ans.
:::

:::remarque Pourquoi la demi-vie est-elle un « chronomètre » ?
La décroissance est **exponentielle** et le rythme est **invariable** (indépendant de T, P et du milieu). Connaissant la quantité restante et le rythme, on remonte le temps : c’est une horloge intégrée dans la roche.
:::

:::erreur Attention à la plage d’utilisation
Le **carbone 14** (5730 ans) ne peut dater que des matériaux organiques **récents** : après ~50 000 ans, il ne reste plus assez de C-14 pour mesurer. Pour les roches de millions d’années, on utilise l’**uranium** ou le **potassium**.
:::

## L’échelle stratigraphique

:::formule Les ères et leurs repères
| Ère | Période | Âge de début | Repère |
| --- | --- | --- | --- |
| **Précambrienne** | — | 4,6 Ga → 541 Ma | première vie (≈ 3,5 Ga) |
| **Paléozoïque** | Cambrien → Permien | 541 Ma | explosion animale, premiers vertébrés |
| **Mésozoïque** | Trias → Crétacé | 252 Ma | dinosaures ; ouverture de l’Atlantique |
| **Cénozoïque** | Paléogène → Quaternaire | 66 Ma | mammifères ; **phosphates** (Éocène) ; hominiens |
:::

:::remarque Se repérer en un clin d’œil
$$
4{,}6 \text{ Ga} = \text{Terre} \qquad 541 \text{ Ma} = \text{Cambrien} \qquad 66 \text{ Ma} = \text{fin des dinosaures} \qquad 2 \text{ Ma} = \text{premiers hominiens}
$$
Tout le Paléozoïque + Mésozoïque tiennent dans les 500 derniers millions d’années : l’histoire de la Terre est surtout **précambrienne**.
:::

:::formule Relier les deux datations
$$
\text{datation relative (ordre)} + \text{datation absolue (années)} \to \text{échelle stratigraphique calibrée}
$$
:::
