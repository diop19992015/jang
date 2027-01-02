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

## L’essentiel du chapitre

:::formule Lire une courbe
Un point de la courbe donne un couple $(x\,;y)$ : l’abscisse se lit en bas, l’ordonnée à gauche, **avec l’unité**.
:::

:::formule Taux de variation entre deux points
$$
t=\frac{y_2-y_1}{y_1}\times100
$$
:::

:::formule Interpolation linéaire
Entre les points $(x_1\,;y_1)$ et $(x_2\,;y_2)$, pour $x\in[x_1\,;x_2]$ :

$$
y=y_1+\frac{y_2-y_1}{x_2-x_1}(x-x_1)
$$

avec $\dfrac{y_2-y_1}{x_2-x_1}$ le taux d’accroissement constant.
:::

:::formule Résolution graphique
- $f(x)=k$ → abscisse du point d’intersection avec $y=k$.
- $f(x)>k$ → $x$ tels que la courbe est **au-dessus** de l’horizontale.
:::

## Méthode express

1. Lire le titre, les axes et les unités avant toute chose.
2. Repérer la tendance : croissante, décroissante, stable.
3. Lire les coordonnées exactes des points demandés.
4. Calculer un taux de variation si besoin : $(y_2-y_1)/y_1\times100$.
5. Pour interpoler : identifier l’intervalle, appliquer la formule, dire « environ ».
6. Pour résoudre $f(x)=k$ : tracer $y=k$, lire l’abscisse du croisement.

:::erreur Les erreurs qui coûtent des points
1. Oublier l’unité dans la réponse (km, millions, FCFA…).
2. Lire l’axe dans le mauvais sens ou confondre abscisse et ordonnée.
3. Interpoler entre deux points qui ne sont pas consécutifs.
4. Extrapoler bien au-delà des données en présentant l’estimation comme exacte.
5. Donner une solution d’inéquation sans préciser l’intervalle.
:::

## Vocabulaire

- **Axe des abscisses** : horizontal (variable indépendante).
- **Axe des ordonnées** : vertical (variable étudiée).
- **Histogramme** : rectangles proportionnels aux fréquences.
- **Courbe lissée** : évolution continue entre points mesurés.
- **Interpolation** : estimation à l’intérieur du jeu de données.
- **Extrapolation** : estimation hors des données (peu fiable).
- **Point d’intersection** : solution de $f(x)=k$.
