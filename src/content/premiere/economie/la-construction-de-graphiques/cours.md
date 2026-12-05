---
titre: La construction de graphiques
accroche: Courbe · Diagrammes à barres, circulaire et à bâtons · Histogramme
series: L, S1, S2, S3, S4, S5
ordre: 16
duree: 60
demo: false
statut: publie
objectifs:
  - Courbe
  - Diagrammes à barres, circulaire et à bâtons
  - Histogramme
partie: Méthodologie 2 — Techniques de calcul et de construction de graphiques
source: https://samacours.com/programmes/premiere/economie
---

:::remarque À quoi ça sert au BAC ?
Au BAC d’économie, un **document graphique** accompagne presque toujours la question d’analyse : savoir le **lire** (titre, unités, échelle, tendance) et le **construire** correctement vous fait gagner des points faciles et appuie toutes vos réponses. Ce chapitre vous donne les règles de choix, de tracé et d’interprétation des quatre figures exigées au programme : la courbe, le diagramme à barres, le diagramme circulaire et l’histogramme.
:::

## Choisir la bonne figure

:::formule Tableau de choix selon la donnée
| Donnée à représenter | Figure adaptée | Exemple |
| --- | --- | --- |
| Évolution **dans le temps** | **Courbe** | PIB 2015-2025 |
| Comparaison entre **categories** (effectifs, montants) | **Diagramme à barres** | exports par produit |
| **Répartition** d’un ensemble (parts = 100 %) | **Diagramme circulaire** | structure du PIB |
| **Fréquences** d’une série classée | **Histogramme** | distribution des âges |
| Comparaison de **deux séries** | **Diagramme à bâtons groupés** | imports/exports par année |
:::

:::remarque Courbe vs histogramme
- La **courbe** relie des points : elle montre une **tendance** (mouvement continu).
- L’**histogramme** empile des **aires** : il montre une **distribution** (effectifs répartis en classes).
Ne jamais tracer une courbe pour des catégories discontinues, ni des barres pour une série temporelle continue.
:::

## La courbe

:::definition Courbe
Une **courbe** représente l’évolution d’une variable en fonction d’une autre (le plus souvent du **temps**) : les points relevés sont reliés par un segment.
:::

:::methode Tracer une courbe correctement
1. **Titre** clair : « Évolution du PIB du Sénégal, 2015-2025 ».
2. **Axe horizontal (abscisses)** : temps, gradué régulièrement, avec l’unité (années).
3. **Axe vertical (ordonnées)** : la variable, graduée à partir d’une **origine honnête** (ne pas tronquer l’axe pour exagérer une variation).
4. **Points** marqués puis **reliés** ; unités indiquées (milliards FCFA, %…).
5. **Légende** si plusieurs courbes.
:::

:::exemple Lecture d’une courbe
La courbe du PIB monte de 14 000 à 18 000 milliards en 5 ans : on lit une **tendance à la hausse**, et on calcule le **taux de croissance** avec la formule du chapitre précédent. La **pente** indique la vitesse : une courbe raide = évolution rapide.
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier le **titre** ou l’**unité** de l’axe.
2. Axe des ordonnées qui **ne commence pas à zéro** pour des montants (faux effet visuel).
3. Des points **non reliés** alors qu’il s’agit d’une série continue.
4. Lire la courbe « à l’œil » sans **chiffrer** la variation.
:::

## Le diagramme à barres

:::definition Diagramme à barres
Le **diagramme à barres** compare des **grandeurs** entre catégories : la longueur (ou hauteur) de chaque barre est proportionnelle à la valeur.
:::

:::methode Règles de construction
1. Barres de **largeur égale** et d’**écartement régulier**.
2. Longueur **proportionnelle** à la valeur (même échelle pour toutes).
3. Valeurs **indiquées** au-dessus ou à côté des barres.
4. Categories **nommées** sous l’axe.
:::

:::exemple Exports du Sénégal par produit (schéma)
```
Poisson    |██████████████  40 %
Phosphates |██████        20 %
Arachide   |████          12 %
Autres     |████████████  28 %
```
Les barres se comparent **d’un coup d’œil** : le poisson domine l’exportation.
:::

:::remarque Barres horizontales ou verticales ?
Les deux sont valables. On préfère les **barres verticales** pour des catégories peu nombreuses avec des libellés courts, et les **barres horizontales** quand les libellés sont longs (noms de produits, de régions).
:::

## Le diagramme circulaire

:::definition Diagramme circulaire
Le **diagramme circulaire** (en camembert) montre la **répartition** d’un ensemble : chaque part est représentée par une part d’angle proportionnelle à sa part relative.
:::

:::formule Passage de la part à l’angle
$$
\text{Angle}_i = \frac{PR_i}{100} \times 360°
$$

Exemple : 40 % → $0{,}40 \times 360° = \mathbf{144°}$ ; 25 % → 90° ; 10 % → 36°.
:::

:::methode Règles de construction
1. La totalité doit faire **100 %** et le cercle **360°** (contrôle).
2. Une seule série, des parts **distinctes** (éviter moins de 5 % : regrouper en « Autres »).
3. Libellés + **pourcentages** sur chaque part.
4. Éviter la 3D (elle déforme les angles et fausse la lecture).
:::

:::exemple Structure du PIB du Sénégal (schéma)
- Services ≈ 55 % → 198°
- Industrie ≈ 25 % → 90°
- Agriculture ≈ 20 % → 72°
- Total : 100 % → 360° ✓

Les services représentent plus de la **moitié** du PIB : c’est une économie où la sphère tertiaire domine.
:::

:::piege Le piège classique
Comparer deux camemberts **superficiels** : un camembert trop petit fait paraître une part plus grande. Toujours comparer les **pourcentages**, jamais les tailles de cercles.
:::

## L’histogramme

:::definition Histogramme
L’**histogramme** représente la **distribution** d’une série quantitative : les effectifs de chaque **classe** sont en aires, en rectifiangles contigus.
:::

:::formule Conditions de construction
$$
\text{Largeur des classes égale} \qquad ; \qquad \text{Hauteur} = \frac{\text{Effectif de la classe}}{\text{Amplitude de la classe}}
$$

- Si les **amplitudes sont égales** : hauteur = effectif (simple).
- Si les **amplitudes sont inégales** : hauteur = **effectif / amplitude** (densité) — sinon le graphique est **faussé**.
:::

:::methode Étapes
1. **Classer** la série (classes d’effectifs ou d’amplitudes égales).
2. Construire un **tableau de fréquences** (effectifs, fréquences relatives).
3. Tracer des rectangles **contigus** (sans espace : c’est ce qui distingue l’histogramme du diagramme à barres).
4. Titre, axe des $x$ (variable mesurée), axe des $y$ (effectifs ou densité).
:::

:::exemple Âges des habitants d’un village (schéma)
```
0-10 ans   |████████  120
10-20      |██████████ 180
20-30      |██████    100
30-40      |████       70
40-50      |███        50
```
La classe la plus fournie (classe **modale**) est 10-20 ans : le village est **jeune** — typique de la pyramide des âges sénégalaise.
:::

:::erreur Attention
1. Des **barres séparées** : ce n’est plus un histogramme (c’est un diagramme à barres).
2. Oublier de diviser par l’**amplitude** quand les classes n’ont pas la même largeur.
3. Classes qui se **chevauchent** ou oublient une classe.
:::

## Lire et commenter un graphique (méthode BAC)

:::methode Les 5 réflexes du commentaire
1. **Titre + source + unités** : de quoi parle le graphique, quelles données, quelle période ?
2. **Tendance générale** : hausse, baisse, stabilité, oscillations.
3. **Chiffrer** : valeur de départ, valeur d’évolution, amplitude, taux de croissance.
4. **Phases** : couper la période en sous-périodes (avant/après crise, avant/après réforme).
5. **Expliquer** : relier la courbe aux notions du cours (politique économique, saison, crise…).
:::

:::exemple Modèle de phrase
« Le graphique montre l’évolution des exportations sénégalaises entre 2015 et 2025 (en milliards FCFA). On observe une **tendance générale à la hausse**, avec une accélération après 2020 : les exports passent de X à Y, soit un taux de croissance de Z %. Cette progression traduit la diversification des produits exportés (gisement de Sangomar, phosphates, produits halieutiques). »
:::

## Ce qu’il faut retenir

- Choisir la figure selon la donnée : temps → **courbe** ; catégories → **barres** ; répartition 100 % → **circulaire** ; distribution → **histogramme**.
- Tout graphique exige : **titre, unités, échelle, source**.
- Circulaire : $\text{angle} = PR/100 \times 360°$ ; total = 100 % = 360°.
- Histogramme : rectangles **contigus** ; hauteur = effectif/amplitude si classes inégales.
- Au BAC : **lire** (tendance + chiffres) puis **expliquer** (notions du cours).
