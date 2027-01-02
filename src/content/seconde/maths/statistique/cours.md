---
titre: Statistique
accroche: "Position : mode, médiane, quartiles, moyenne · Dispersion : variance, écart-type"
series: L1a, L1b, L'1, L2, LA, S1, S2, S3, S4, S5, STEG, STIDD
ordre: 5
duree: 45
demo: false
statut: publie
objectifs:
  - "Position : mode, médiane, quartiles, moyenne"
  - "Dispersion : variance, écart-type"
partie: Les huit chapitres du programme
source: https://samacours.com/programmes/seconde/mathematiques
---

:::remarque À quoi ça sert au BAC ?
Les statistiques figurent presque chaque année au BAC, sous forme de tableau à compléter ou de courbe à commenter : notes d’élèves, rendements agricoles, prix des vivres à Dakar. Savoir calculer moyenne, médiane, variance et écart-type, puis interpréter, apporte des points sûrs dans toutes les séries.
:::

## Population, échantillon, effectif

:::definition Vocabulaire de base
- **Individu** : ce sur quoi porte la mesure (un élève, un ménage…).
- **Caractère** : ce que l’on mesure (âge, note, revenu…).
- **Effectif** $n_i$ : nombre d’individus ayant la même valeur.
- **Effectif total** $N=\sum n_i$.
- **Fréquence** : $f_i=\dfrac{n_i}{N}$, rapport compris entre 0 et 1.
- **Population** : l’ensemble étudié ; **échantillon** : partie représentative de la population.
:::

:::exemple Effectifs et fréquences
Sur 40 élèves, 12 ont une note de 12 : $f=12/40=0{,}3$, soit 30 %.
:::

:::erreur Attention
La somme des fréquences doit toujours valoir 1 (soit 100 %). Si elle vaut 0,98, il y a une erreur de calcul ou une valeur oubliée dans le tableau.
:::

## Mesures de position

:::definition Mode, médiane, moyenne
- **Mode** : la valeur qui a le plus grand effectif (il peut y en avoir plusieurs).
- **Moyenne** : $\bar{x}=\dfrac{\sum n_i x_i}{N}$, somme des valeurs pondérées par les effectifs divisée par $N$.
- **Médiane** : valeur qui partage la série ordonnée en deux moitiés égales. Si $N$ est pair, elle est la moyenne des deux valeurs centrales.
:::

:::methode Calculer la médiane
1. Ranger les valeurs dans l’ordre croissant.
2. Calculer la position $\dfrac{N+1}{2}$.
3. Si le rang est entier, prendre la valeur correspondante ; sinon, faire la moyenne des deux valeurs encadrantes.
:::

:::exemple Notes de 8 élèves
Notes : 8, 10, 12, 12, 14, 14, 15, 18 (déjà ordonnées, $N=8$).

- Mode : 12 et 14 (effectif 2 chacune) ;
- Médiane : position $(8+1)/2=4{,}5$ → $\dfrac{12+14}{2}=13$ ;
- Moyenne : $\dfrac{8+10+12+12+14+14+15+18}{8}=\dfrac{103}{8}=12{,}875$.
:::

:::formule Quartiles et étendue
- **Premier quartile $Q_1$** : sépare les 25 % plus petites valeurs ;
- **Troisième quartile $Q_3$** : sépare les 25 % plus grandes valeurs ;
- **Écart interquartile** : $I=Q_3-Q_1$ ;
- **Étendue** : $R=x_{\max}-x_{\min}$.
:::

:::remarque Lecture des quartiles
Dans ce chapitre, $Q_1$ est la valeur de rang $\dfrac{N+1}{4}$ et $Q_3$ la valeur de rang $\dfrac{3(N+1)}{4}$ dans la série ordonnée, avec la même règle que pour la médiane : si le rang n’est pas entier, on prend la moyenne des deux valeurs qui l’encadrent. (D’autres conventions existent ; on indique toujours celle que l’on utilise.)
:::

## Mesures de dispersion

:::definition Variance et écart-type
La **variance** est la moyenne des carrés des écarts à la moyenne :

$$
V=\frac{\sum n_i(x_i-\bar{x})^2}{N}
$$

L’**écart-type** est la racine carrée de la variance :

$$
\sigma=\sqrt{V}
$$
:::

:::methode Calculer variance et écart-type
1. Calculer la moyenne $\bar{x}$.
2. Calculer les écarts $x_i-\bar{x}$.
3. Les élever au carré (pour rendre tout positif) et les pondérer par les effectifs.
4. Diviser par $N$ : c’est la variance.
5. Prendre la racine carrée : c’est l’écart-type, même unité que les données.
:::

:::exemple Calcul détaillé
Notes : 10 (effectif 2), 14 (effectif 2), 16 (effectif 1). $N=5$.

$$
\bar{x}=\frac{2\times10+2\times14+1\times16}{5}=\frac{64}{5}=12{,}8.
$$

$$
V=\frac{2(10-12{,}8)^2+2(14-12{,}8)^2+(16-12{,}8)^2}{5}=\frac{2\times7{,}84+2\times1{,}44+10{,}24}{5}=\frac{28{,}8}{5}=5{,}76.
$$

$$
\sigma=\sqrt{5{,}76}=2{,}4.
$$
:::

:::piege Le piège de la variance
Ne jamais diviser par $N-1$ au programme de Seconde : on divise par $N$. De plus, l’écart-type porte la **même unité** que les données (cm, FCFA…), pas l’unité au carré.
:::

:::remarque Interprétation
- Un écart-type faible : les valeurs sont resserrées autour de la moyenne.
- Un écart-type élevé : la série est dispersée.
- Deux séries peuvent avoir la même moyenne mais des écarts-types très différents.
:::

## Représentations et commentaire

:::methode Décrire une distribution
1. **Position** : donner mode, médiane, moyenne (et quartiles si demandés).
2. **Dispersion** : donner l’étendue et l’écart-type.
3. **Forme** : symétrique ou asymétrique (queue à gauche ou à droite).
4. **Lien avec le contexte** : expliquer en phrases simples ce que signifient les chiffres (« la moitié des élèves est en dessous de 13 »).
:::

:::exemple Commentaire court
« La moyenne des prix du mil à Thiès est de 320 FCFA/kg avec un écart-type de 25 FCFA : les prix sont donc resserrés autour de 320, la variation d’un marché à l’autre est faible. »
:::

## Vocabulaire du chapitre

- **Effectif** : nombre d’individus pour chaque valeur.
- **Fréquence** : effectif rapporté à l’effectif total.
- **Mode** : valeur la plus fréquente.
- **Médiane** : valeur centrale de la série ordonnée.
- **Moyenne** : somme divisée par le nombre de valeurs.
- **Variance** : moyenne des carrés des écarts.
- **Écart-type** : racine carrée de la variance.
- **Étendue** : différence entre valeur max et min.

## Ce qu’il faut retenir

- Ranger les valeurs avant de chercher la médiane ou les quartiles.
- Mode = plus grand effectif ; médiane = rang $(N+1)/2$ ; moyenne = somme/$N$.
- Variance = moyenne des écarts au carré ; écart-type = $\sqrt{V}$, même unité que les données.
- L’écart-type mesure la dispersion : plus il est grand, plus la série est étalée.
- Toujours interpréter les chiffres dans le contexte, avec l’unité.
