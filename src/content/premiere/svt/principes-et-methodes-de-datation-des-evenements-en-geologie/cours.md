---
titre: Principes et méthodes de datation des événements en géologie
accroche: Datation relative · Datation absolue · Échelle stratigraphique
series: S2, S4, S5
ordre: 43
duree: 20
demo: false
statut: publie
objectifs:
  - Datation relative
  - Datation absolue
  - Échelle stratigraphique
partie: Géologie — Histoire géologique
source: https://samacours.com/programmes/premiere/svt
---

:::remarque À quoi ça sert au BAC ?
En géologie, on ne peut pas interroger une roche : il faut la dater. Le BAC alterne les deux approches : interpréter un principe de datation relative (superposition, recoupement) sur une coupe, ou calculer un âge avec la décroissance radioactive (exercice de calcul classique). Les deux méthodes sont complémentaires : relative pour l’ordre, absolue pour le nombre d’années.
:::

## La datation relative

:::definition Datation relative
La **datation relative** détermine l’**ordre de succession** des événements géologiques sans donner leur âge en années. Elle repose sur les **principes de la sédimentation** et de la tectonique.
:::

:::formule Les principes de la datation relative
| Principe | Énoncé | Application |
| --- | --- | --- |
| **Superposition** | dans une série non perturbée, la couche la plus basse est la **plus ancienne** | dater une coupe sédimentaire |
| **Continuité latérale** | un lit s’étend latéralement jusqu’à ses limites | corréler deux affleurements |
| **Inclusion** | une roche qui **inclus** un fragment est **plus récente** que celui-ci | blocs dans une brèche, fossiles dans une roche |
| **Recoupement** (tranche) | toute intrusion ou faille qui **tranche** des couches est **plus récente** qu’elles | un granite traverse les couches → granite plus jeune |
:::

:::methode Dater une coupe en quatre questions
1. Les couches sont-elles **superposées** ? → celle du bas est la plus ancienne.
2. Y a-t-il une **intrusion** ? → elle est plus jeune que les couches traversées.
3. Y a-t-il des **failles** ou des plis ? → ils sont postérieurs aux couches plissées.
4. Y a-t-il de l’**érosion** entre deux séries ? → une surface d’érosion marque une **lacune** (hiatus).
:::

:::exemple Lire une coupe
Un granite perce les couches 1, 2 et 3 ; au-dessus, la couche 4 repose à plat sur le granite érodé. Ordre : 1 → 2 → 3 (superposition), granite (recoupement), érosion du granite, puis 4 (la plus récente). La datation relative donne l’**ordre**, pas le nombre d’années.
:::

:::erreur Attention
La datation relative ne donne **jamais un âge en années** : dire « cette couche a 100 millions d’années » avec un principe de superposition est faux. Ce sont les **méthodes absolues** (radioactivité) qui fournissent les nombres d’années.
:::

## La datation absolue

:::definition Datation absolue (radiométrique)
La **datation absolue** mesure l’**âge d’une roche en années** grâce à la **décroissance radioactive** d’un isotope instable (le **radioisotope**) vers son isotope stable (le **produit de désintégration**).
:::

:::formule Le principe de la radioactivité
$$
\text{noyau instable (parent)} \xrightarrow{\text{désintégration}} \text{noyau stable (fils)} + \text{rayonnement} \quad \text{à un rythme constant}
$$

| Isotope (parent) | Produit (fils) | Demi-vie | Utilisé pour |
| --- | --- | --- | --- |
| **Uranium 238** | **Plomb 206** | **4,47 Ga** | roches très anciennes (> 1 Ma) |
| **Potassium 40** | **Argon 40** | 1,25 Ga | roches volcaniques |
| **Rubidium 87** | **Strontium 87** | 48,8 Ga | roches cristallines |
| **Carbone 14** | **Azote 14** | 5730 ans | organismes récents (< 50 000 ans) |
:::

:::definition Demi-vie
La **demi-vie** ($T_{1/2}$) est le temps nécessaire pour que **la moitié** du noyau instable se transforme en produit stable. Elle est **constante** : elle ne dépend ni de la température, ni de la pression, ni du milieu.
:::

:::formule La formule de datation
$$
N = N_0 \times \left(\frac{1}{2}\right)^{t / T_{1/2}}
$$
- $N_0$ : quantité initiale de noyaux parents ; $N$ : quantité restante ; $t$ : temps écoulé.
- Autre forme utile : $t = T_{1/2} \times \log_2\left(\dfrac{N_0}{N}\right)$

**Règle pratique** : si la moitié du parent a disparu → **1 demi-vie** ; si un quart reste → **2 demi-vies** ; si un huitième reste → **3 demi-vies**.
:::

:::methode Calculer un âge en trois étapes
1. Identifier le **rapport parent/fils** : combien de demi-vies sont écoulées ?
2. Compter les **demi-vies** : $\dfrac{N_0}{N} = 2^k$ donne $k$ demi-vies.
3. Multiplier : $t = k \times T_{1/2}$ (attention à l’unité : ka, Ma, Ga).
:::

:::exemple Un calcul type
Un échantillon ne contient plus que **1/8** de son uranium 238 initial :

$$
\frac{1}{8} = \left(\frac{1}{2}\right)^3 \Rightarrow k = 3 \text{ demi-vies} \Rightarrow t = 3 \times 4{,}47 = 13{,}41 \text{ Ga}
$$
:::

:::erreur Les erreurs qui coûtent des points
1. Confondre **demi-vie** et durée totale : la demi-vie n’est qu’une **moitié**.
2. Utiliser le **carbone 14** pour dater des roches de centaines de millions d’années (sa demi-vie est trop courte).
3. Oublier l’**unité** (Ma = millions d’années, Ga = milliards).
4. Donner un âge avec la datation **relative** : elle ne donne que l’**ordre**.
5. Inverser parent et fils dans le calcul.
:::

## L’échelle stratigraphique

:::definition Échelle stratigraphique
L’**échelle stratigraphique** est l’échelle de temps géologique, divisée en ères, périodes et étages, fondée sur l’**ordre des roches** (datation relative) et calibrée par les **âges absolus**.
:::

:::formule Les grandes divisions du temps géologique
| Ère | Périodes | Âge (approximatif) | Événements marquants |
| --- | --- | --- | --- |
| **Précambrienne** | — | 4,6 Ga → 541 Ma | vie simple, formation des continents |
| **Paléozoïque** | Cambrien → Permien | 541 → 252 Ma | mer des schistes, premiers vertébrés |
| **Mésozoïque** | Trias → Crétacé | 252 → 66 Ma | dinosaures, ouverture de l’Atlantique |
| **Cénozoïque** | Paléogène → Quaternaire | 66 Ma → aujourd’hui | mammifères, **phosphates** de l’Éocène au Sénégal, hominiens, glaciations |
:::

:::remarque Repères utiles
- Apparition de la **vie cellulaire** : ≈ 3,5 Ga.
- **Cambrien** (explosion animale) : ≈ 541 Ma.
- Fin des **dinosaures** (Crétacé) : ≈ 66 Ma.
- Début de l’**humanité** : ≈ 2 à 3 Ma.
Ces repères servent à situer rapidement un âge dans l’échelle.
:::

## Ce qu’il faut retenir

- **Datation relative** : l’**ordre** des événements — principes de **superposition**, **continuité**, **inclusion**, **recoupement**.
- **Datation absolue** : l’**âge en années** — décroissance **radioactive**, demi-vie constante, $t = k \times T_{1/2}$.
- Isotypes clés : **U-238 → Pb-206** (4,47 Ga), **K-40 → Ar-40** (1,25 Ga), **C-14 → N-14** (5730 ans, organismes récents).
- L’**échelle stratigraphique** divise les 4,6 milliards d’années en ères : Précambrien, Paléozoïque, Mésozoïque, Cénozoïque.
- Les deux méthodes sont **complémentaires** : relative pour l’ordre, absolue pour les nombres.
