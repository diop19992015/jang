---
titre: Statistique
accroche: "Série à une variable · Série à deux variables : nuage et point moyen · Ajustement à main levée et méthode de Mayer"
series: S2, S4, S5
ordre: 42
duree: 45
demo: false
objectifs:
  - Série à une variable
  - "Série à deux variables : nuage et point moyen"
  - Ajustement à main levée et méthode de Mayer
---

:::remarque À quoi ça sert au BAC ?
Les statistiques sont un incontournable du BAC de Première : effectifs, fréquences, moyenne, mode, médiane et étendue pour une série à une variable ; nuage de points, point moyen et droite d'ajustement pour une série à deux variables. Le sujet « statistiques » vaut généralement 4 à 6 points et la méthode est très codifiée : tableaux, calculs ordonnés, lecture graphique. La méthode de Mayer (ajustement à main levée) fait partie du programme officiel.

:::

## Série à une variable

:::definition Série statistique à une variable
Une série statistique à une variable regroupe $N$ observations d'une même caractéristique. Elle est donnée par un tableau $(x_i\,;n_i)$ : valeur $x_i$ et **effectif** $n_i$ (nombre d'occurrences), avec $\sum n_i = N$.
:::

:::formule Effectifs et fréquences
$$
\text{Fréquence : } f_i = \frac{n_i}{N} \qquad \sum f_i = 1 \qquad \text{Fréquence cumulée : } F_i = \sum_{j \leq i} f_j
$$
:::

:::formule Indicateurs de position
- **Moyenne** : $\bar{x} = \dfrac{\sum n_i x_i}{N} = \sum f_i x_i$ ;
- **Mode** : valeur de **plus fort effectif** ;
- **Médiane** : valeur qui partage l'effectif en deux moitiés (dans la série **ordonnée**) : la $k$-ème avec $k = \dfrac{N+1}{2}$ (si $N$ impair) ou milieu des deux valeurs centrales (si $N$ pair) ;
- **Étendue** : $\max - \min$.
:::

:::methode Méthode pas à pas
1. **Compléter** le tableau (effectifs cumulés, fréquences) ; vérifier $\sum n_i = N$ ;
2. calculer la **moyenne** : $\sum n_i x_i \div N$ ;
3. trouver le **mode** (plus grand effectif) ;
4. trouver la **médiane** : effectif cumulé atteignant $N/2$ ;
5. **étendue** : différence extrêmes ;
6. interpréter si demandé (en unités !).
:::

:::erreur Erreurs classiques
1. Oublier de **multiplier** les valeurs par leurs effectifs dans la moyenne.
2. Donner la médiane sur la série **non ordonnée**.
3. Confondre fréquence ($n_i/N$) et effectif ($n_i$).
4. Arrondir au milieu des calculs : arrondir seulement à la fin.
:::

## Série à deux variables

:::definition Série à deux variables
Paire de caractéristiques $(x_i\,;y_i)$ observée sur $N$ individus. On la représente par un **nuage de points** dans un repère.
:::

:::formule Point moyen
$$
M(\bar{x}\,;\bar{y}) \qquad \text{avec } \bar{x} = \frac{\sum n_i x_i}{N}, \ \bar{y} = \frac{\sum n_i y_i}{N}
$$

Le point moyen $M$ est le **centre de gravité** du nuage : il appartient toujours à la droite d'ajustement.
:::

:::remarque Lecture du nuage
- points **alignés** : relation linéaire ;
- nuage **croissant** : corrélation positive ; **décroissante** : négative ;
- nuage **serré** autour d'une droite : correlation forte.
:::

## Ajustement à main levée et méthode de Mayer

:::definition Droite d'ajustement
Droite $D : y = ax + b$ qui représente au mieux la tendance du nuage : elle passe (au moins) par le **point moyen** $M(\bar{x}\,;\bar{y})$.
:::

:::methode Ajustement à main levée
1. **Tracer** le nuage de points ;
2. tracer « à main levée » une droite **proche** des points (les répartissant de part et d'autre) ;
3. vérifier qu'elle passe par le **point moyen** $M$ (sinon la redresser) ;
4. **calculer $a$** : prendre deux points lus sur la droite (pas forcément du nuage) :
$$
a = \frac{y_2 - y_1}{x_2 - x_1}
$$
5. calculer $b$ : $b = y_1 - a x_1$ (ou $b = \bar{y} - a\bar{x}$ si la droite passe par $M$).
:::

:::methode Méthode de Mayer
La méthode de Mayer construit l'ajustement linéaire de façon **graphique et rapide** :

1. ranger les individus par ordre croissant de $x$ (ou les regrouper) ;
2. **couper le nuage en deux moitiés égales** (même nombre de points) — on trace deux droites « parallèles à main levée » ou on utilise les deux moitiés ;
3. prendre le **point moyen des moitiés** : $A(\bar{x}_1\,;\bar{y}_1)$ pour la première moitié, $B(\bar{x}_2\,;\bar{y}_2)$ pour la seconde ;
4. la droite de Mayer passe par $A$ et $B$ : son coefficient directeur est
$$
a = \frac{\bar{y}_2 - \bar{y}_1}{\bar{x}_2 - \bar{x}_1}
$$
5. puis $b = \bar{y}_1 - a \bar{x}_1$ ; conclure par $y = ax + b$.

*Réflexe :* la droite obtenue passe aussi (à peu près) par le point moyen global $M$ : c'est un bon contrôle.
:::

:::exemple Mini-exemple
Première moitié : $A(2\,;5)$, seconde moitié : $B(6\,;13)$ :
$$
a = \frac{13 - 5}{6 - 2} = \frac{8}{4} = 2, \qquad b = 5 - 2 \times 2 = 1.
$$
Droite : $y = 2x + 1$. En $x = 4$ (milieu) : $y = 9$, qui est cohérent avec $\bar{y}$ si $\bar{x} = 4$.
:::

:::erreur Erreurs classiques
1. Tracer une droite qui ne passe **pas** par le point moyen (le correcteur le vérifie).
2. Prendre deux points **du nuage** au hasard pour calculer $a$ : avec l'ajustement à main levée, on lit les points sur la **droite tracée**.
3. Donner $a$ sans unité ni interprétation (« $a = 2$ : quand $x$ augmente de 1, $y$ augmente en moyenne de 2 »).
4. Oublier l'unité de $y$ dans la conclusion.
:::

## Ce qu'il faut retenir

- Série à une variable : effectifs, fréquences ($\sum f_i = 1$), moyenne $\sum n_i x_i / N$, mode, médiane (série ordonnée), étendue.
- Médiane : effectif cumulé atteignant $N/2$ (position, pas valeur !).
- Nuage de points, point moyen $M(\bar{x}\,;\bar{y})$ : centre de gravité, toujours sur la droite d'ajustement.
- Ajustement à main levée : droite proche des points, passant par $M$, $a = \dfrac{y_2 - y_1}{x_2 - x_1}$ (points lus sur la droite), $b = y_1 - ax_1$.
- Méthode de Mayer : deux moitiés du nuage → points moyens $A$ et $B$ → $a = \dfrac{\bar{y}_2 - \bar{y}_1}{\bar{x}_2 - \bar{x}_1}$, $b = \bar{y}_1 - a\bar{x}_1$.
- Interpréter $a$ et $b$ avec leurs unités.
