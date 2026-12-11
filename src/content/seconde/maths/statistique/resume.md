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

## L’essentiel du chapitre

:::formule Effectifs et fréquences
$$
N=\sum n_i, \qquad f_i=\frac{n_i}{N}, \qquad \sum f_i=1
$$
:::

:::formule Mesures de position
- Mode : valeur du plus grand effectif.
- Médiane : valeur au rang $\dfrac{N+1}{2}$ (moyenne des deux centrales si $N$ pair).
- Moyenne : $\bar{x}=\dfrac{\sum n_i x_i}{N}$
- Quartiles : rangs $\dfrac{N+1}{4}$ et $\dfrac{3(N+1)}{4}$.
- Étendue : $R=x_{\max}-x_{\min}$
:::

:::formule Dispersion
$$
V=\frac{\sum n_i(x_i-\bar{x})^2}{N}, \qquad \sigma=\sqrt{V}
$$
:::

:::formule Formule pratique de la variance
$$
V=\frac{\sum n_i x_i^2}{N}-\bar{x}^2
$$
:::

## Méthode express

1. Ranger les valeurs dans l’ordre croissant.
2. Compter $N$ puis les fréquences (vérifier que leur somme vaut 1).
3. Trouver le mode (plus grand effectif).
4. Trouver la médiane au rang $(N+1)/2$.
5. Calculer la moyenne : somme pondérée ÷ $N$.
6. Calculer les écarts à la moyenne, les élever au carré, pondérer, diviser par $N$.
7. Écart-type = racine carrée de la variance.
8. Interpréter avec l’unité.

:::erreur Les erreurs qui coûtent des points
1. Chercher la médiane sans avoir rangé les valeurs.
2. Oublier de pondérer par les effectifs quand les valeurs sont groupées.
3. Diviser la variance par $N-1$ (ce n’est pas le programme de Seconde).
4. Donner l’écart-type en unité carrée ou oublier la racine carrée.
5. Confondre médiane et moyenne : la médiane est insensible aux valeurs extrêmes.
:::

## Vocabulaire

- **Individu** / **caractère** : sujet de la mesure / ce qui est mesuré.
- **Effectif** : nombre d’individus pour une valeur.
- **Fréquence** : part de l’effectif total, entre 0 et 1.
- **Mode** : valeur la plus fréquente.
- **Médiane** : sépare la série en deux moitiés.
- **Moyenne** : centre de gravité de la série.
- **Variance** : moyenne des carrés des écarts.
- **Écart-type** : dispersion, même unité que les données.
