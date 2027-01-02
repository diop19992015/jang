---
titre: Statistiques
accroche: Programme officiel — Activités numériques.
ordre: 6
duree: 80
demo: false
objectifs:
  - Construire un tableau et un diagramme à partir d’une série statistique
  - Calculer effectifs, fréquences, moyenne et médiane
  - Interpréter et comparer des représentations graphiques
---

## L’essentiel du chapitre

:::formule Effectif et effectif total
$$
n = n_1 + n_2 + \dots + n_k
$$
L’effectif $n_i$ compte les individus de la modalité $i$ ; leur somme doit valoir $n$.
:::

:::formule Fréquence
$$
f_i = \frac{n_i}{n} \qquad \text{et} \qquad \text{fréquence en \%} = \frac{n_i}{n} \times 100
$$
Somme des fréquences : $1$ (soit $100\,\%$).
:::

:::formule Moyenne
$$
\bar{x} = \frac{\sum n_i \times x_i}{n}
$$
Multiplie chaque modalité par son effectif, additionne, puis divise par $n$.
:::

:::formule Médiane
- $n$ impair : valeur d’ordre $\dfrac{n+1}{2}$.
- $n$ pair : moyenne des valeurs d’ordre $\dfrac{n}{2}$ et $\dfrac{n}{2}+1$.

On la lit grâce à l’**effectif cumulé**.
:::

:::formule Mode, étendue, effectifs cumulés
- **Mode** : modalité de plus grand effectif. **Étendue** : $x_{\max} - x_{\min}$.
- **ECC** : individus ayant **au plus** la valeur ; **ECD** : individus ayant **au moins** la valeur.
:::

:::formule Séries en classes
Classe $[a\,;\,b[$ : centre $\dfrac{a+b}{2}$, amplitude $b - a$. Moyenne calculée avec les centres ; **classe modale** = classe de plus grand effectif ; représentation par un **histogramme**.
:::

:::formule Angle d’un secteur (diagramme circulaire)
$$
\alpha_i = 360° \times \frac{n_i}{n}
$$
Les angles totalisent toujours $360°$. Pour un diagramme **semi-circulaire** : $\alpha_i = 180° \times \dfrac{n_i}{n}$.
:::

## Méthode express

1. Construire le tableau : modalités, effectifs, somme = $n$.
2. Fréquences : $n_i / n$ (et $\times 100$ pour les pourcentages) ; vérifier que la somme vaut $1$.
3. Moyenne : somme des (effectif × modalité) divisée par $n$.
4. Médiane : effectif cumulé → rang central selon $n$ pair ou impair.
5. Diagramme : bâtons (hauteur = effectif) ou circulaire (angle = $360° \times$ fréquence).
6. Comparaison : calculer les deux moyennes, soustraire, conclure par une phrase chiffrée.

:::erreur Les erreurs qui coûtent des points
1. Diviser par le nombre de modalités au lieu de $n$ pour la moyenne.
2. Oublier le $\times 100$ (ou le signe $°$ pour un angle).
3. Oublier la somme de contrôle : effectifs = $n$, fréquences = $1$, angles = $360°$.
4. Médiane prise « au milieu du tableau » sans calculer l’effectif cumulé.
5. Conclure sans chiffre : « les filles sont meilleures » ne suffit pas, écris « de $2$ points ».
:::

## Vocabulaire

- **Population** : ensemble des individus étudiés.
- **Variable** : caractéristique étudiée (note, âge, transport…).
- **Modalité** : valeur prise par la variable.
- **Effectif** : nombre d’individus d’une modalité ; **effectif total** $n$ = somme des effectifs.
- **Fréquence** : part des individus d’une modalité ($n_i/n$), en % si multipliée par $100$.
- **Fréquence cumulée** : somme des fréquences jusqu’à la modalité considérée.
- **Moyenne** : moyenne pondérée des modalités par les effectifs.
- **Médiane** : valeur qui sépare la série en deux moitiés de même effectif.
- **Mode** : modalité qui a le plus grand effectif.
- **Étendue** : écart entre la plus grande et la plus petite valeur.
- **Classe** : intervalle $[a\,;\,b[$ qui regroupe des valeurs ; **centre** $\dfrac{a+b}{2}$.
- **Histogramme** : rectangles accolés représentant une série en classes.
- **Diagramme en bâtons** : représentation par des barres proportionnelles aux effectifs.
- **Diagramme circulaire** : cercle partagé en secteurs angulaires proportionnels aux fréquences.
