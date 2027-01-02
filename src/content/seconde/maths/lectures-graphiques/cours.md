---
titre: Lectures graphiques
accroche: Représenter des données par un graphique · Interpréter une courbe · Interpolation linéaire
series: L1a, L1b, L'1, L2, LA, STEG
ordre: 4
duree: 45
demo: false
statut: publie
objectifs:
  - Représenter des données par un graphique
  - Interpréter une courbe
  - Interpolation linéaire
partie: Les huit chapitres du programme
source: https://samacours.com/programmes/seconde/mathematiques
---

:::remarque À quoi ça sert au BAC ?
Le BAC de la série L propose régulièrement des exercices de lecture de courbes : évolution de la population du Sénégal, prix d’un produit, courbes de température. Savoir lire un graphique, en tirer une valeur et interpoler donne des points rapides, à condition de toujours préciser l’unité et de lire les axes avec soin.
:::

## Représenter des données par un graphique

:::definition Les représentations usuelles
- **Histogramme** : rectangles dont les surfaces (ou les hauteurs) sont proportionnelles aux fréquences.
- **Diagramme en bâtons** : valeurs discrètes (années, effectifs).
- **Courbe** : évolution continue d’une grandeur en fonction d’une autre.
- **Diagramme circulaire** : parts de l’ensemble, en pourcentages.
:::

:::methode Construire un graphique correct
1. Donner un **titre** à la représentation.
2. Légender les axes avec les **unités**.
3. Choisir une échelle régulière et lisible (une graduation = 0, 5, 10…).
4. Tracer les points avec précision, puis relier s’il s’agit d’une courbe.
5. Vérifier que la lecture est possible sans ambiguïté.
:::

:::erreur Attention
Ne jamais tromper sur l’échelle : un axe des ordonnées qui ne commence pas à $0$ grossit les écarts. Si l’axe est tronqué (origine différente de $0$), il faut le signaler clairement, sinon le graphique induit en erreur.
:::

:::exemple Population du Sénégal
| Année | 2013 | 2018 | 2023 |
| --- | --- | --- | --- |
| Population (millions) | 13,5 | 15,7 | 18,0 |

*Valeurs arrondies : recensements de 2013 et de 2023 ; 2018 est une estimation de l’ANSD.*

Le diagramme en bâtons place les années en abscisse et la population en ordonnée (en millions). On lit une hausse d’environ 2,2 millions tous les cinq ans.
:::

## Interpréter une courbe

:::methode Lire une courbe en cinq temps
1. **Titre et axes** : quelle grandeur, quelle unité, sur quelle période ?
2. **Points** : lire précisément des coordonnées $(x\,;y)$.
3. **Tendance** : la courbe monte (croissance), descend (décroissance) ou est plate (stabilité) ?
4. **Points remarquables** : maximum, minimum, croisements, changements de pente.
5. **Taux d’évolution** : $\dfrac{y_2-y_1}{y_1}\times100$ pour un taux de variation.
:::

:::exemple Interpréter la courbe des prix
La courbe du prix du carburant passe de 950 FCFA/l en 2022 à 1 250 FCFA/l en 2023.

- Hausse : $\dfrac{1250-950}{950}\times100\approx31{,}6\,\%$ ;
- l’évolution est continue si la courbe est croissante sur tout l’intervalle.
:::

:::piege Lire entre les graduations
Si un point se trouve au milieu de deux graduations, il faut estimer la valeur intermédiaire : entre 14 et 16, la lecture donne 15. Ne pas se contenter de la graduation la plus proche quand l’incertitude compte.
:::

:::remarque Courbes multiples
Quand plusieurs courbes figurent sur le même graphique, identifier la légende avant tout. Comparer deux courbes revient à comparer leurs ordonnées à abscisse fixée, ou leurs abscisses à ordonnée fixée.
:::

## Interpolation linéaire

:::definition Interpolation
L’**interpolation linéaire** consiste à estimer une valeur à l’intérieur d’un intervalle en supposant que la courbe y est une droite (variation régulière). Hors de cet intervalle, on parle d’**extrapolation**, beaucoup moins fiable.
:::

:::formule Formule d’interpolation
Pour estimer $y$ en $x$ avec $x_1\leq x\leq x_2$, où la courbe est assimilée à la droite passant par $(x_1\,;y_1)$ et $(x_2\,;y_2)$ :

$$
y=y_1+\frac{y_2-y_1}{x_2-x_1}\,(x-x_1)
$$
:::

:::methode Interpoler pas à pas
1. Repérer l’intervalle $[x_1\,;x_2]$ qui contient $x$.
2. Lire $y_1$ et $y_2$ sur la courbe.
3. Appliquer la formule (ou utiliser le taux d’accroissement $a=\dfrac{y_2-y_1}{x_2-x_1}$).
4. Rédiger la conclusion en rappelant que la valeur est **estimée**.
:::

:::exemple Interpolation
La température est de 24 °C à 12 h et de 30 °C à 14 h. Estimer la température à 13 h :

$$
a=\frac{30-24}{14-12}=3 \text{ °C/h},
$$

donc $y=24+3\times1=27$ °C à 13 h.
:::

:::erreur Attention
L’interpolation suppose une variation régulière : si la courbe est nettement courbe dans l’intervalle, l’estimation reste approximative. Toujours dire « environ » et ne pas extrapoler au-delà des données fournies.
:::

## Résolution graphique

:::methode Résoudre graphiquement $f(x)=k$ et $f(x)>k$
1. Tracer l’horizontale $y=k$.
2. Lire l’abscisse du ou des points d’intersection : ce sont les solutions de $f(x)=k$.
3. Pour $f(x)>k$ : prendre les abscisses pour lesquelles la courbe est **au-dessus** de l’horizontale.
4. Pour $f(x)<k$ : celles où elle est **en dessous**.
:::

:::exemple Résolution graphique
La courbe d’un coût coupe l’horizontale $y=20000$ en $x=60$. Alors $C(x)=20000$ a pour solution $x=60$, $C(x)>20000$ pour $x>60$ (si $C$ est croissante).
:::

## Vocabulaire du chapitre

- **Axe des abscisses** : axe horizontal, variable indépendante.
- **Axe des ordonnées** : axe vertical, variable étudiée.
- **Échelle** : valeur d’une graduation.
- **Histogramme** : représentation en rectangles proportionnels.
- **Interpolation** : estimation à l’intérieur des données.
- **Extrapolation** : estimation au-delà des données (hasardeuse).

## Ce qu’il faut retenir

- Tout graphique a un titre, des axes légendés et des unités.
- Lire une courbe : tendance, points remarquables, valeurs précises.
- Le taux de variation se calcule par rapport à la valeur de départ.
- L’interpolation linéaire utilise $y=y_1+\dfrac{y_2-y_1}{x_2-x_1}(x-x_1)$.
- Résoudre $f(x)=k$ graphiquement : lire l’abscisse du point d’intersection.
