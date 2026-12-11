---
titre: P7. Loi de Laplace
accroche: Force de Laplace · Moteur électrique · Haut-parleur
series: S1, S2, S3, S4, S5, STIDD
ordre: 17
duree: 50
demo: false
statut: publie
objectifs:
  - Force de Laplace
  - Moteur électrique
  - Haut-parleur
partie: Physique — Électromagnétisme
source: https://samacours.com/programmes/terminale/sciences
---

## L’essentiel du chapitre

:::formule Force de Laplace sur un conducteur
$$
\vec{F} = I\,\vec{L} \wedge \vec{B}, \qquad
F = B\,I\,L\,\sin\theta
$$

| $F$ | $B$ | $I$ | $L$ |
| --- | --- | --- | --- |
| N | T | A | m |

$\theta = 90°$ → $F = BIL$ ; $\theta = 0°$ → $F = 0$.
:::

:::formule Couple sur une bobine
$$
\mathcal{C} = N\,B\,I\,S \quad (\text{N·m})
$$

$\mathcal{C} = 0$ quand la bobine est alignée avec $\vec{B}$, maximal quand elle lui est perpendiculaire.
:::

:::formule Puissance et rendement
$$
P = \mathcal{C}\,\omega \ (\text{W}), \qquad
P_e = U I, \qquad
\eta = \frac{P_{\text{mécanique}}}{P_{\text{électrique}}} \times 100\,\%
$$
:::

## Méthode express

1. Identifier le dispositif : fil seul (force), bobine (couple), haut-parleur (force variable).
2. Vérifier la perpendicularité : sinon ajouter $\sin\theta$.
3. Donner le sens avec la **main gauche**.
4. Pour le moteur : décrire courant → couple → rotation → rôle du **collecteur**.
5. Pour le haut-parleur : $F = NBLi(t)$ → membrane → onde sonore.
6. Calculer puissance ($P = \mathcal{C}\omega$, $P = UI$) et rendement si demandé.

:::erreur Les erreurs qui coûtent des points
1. Oublier $\sin\theta$ ou l’angle entre fil et champ.
2. Donner $F$ sans flèche ni justification du sens.
3. Confondre couple (N·m) et force (N).
4. Oublier le rôle du collecteur : sans lui, la bobine oscillerait au lieu de tourner.
5. Exprimer $\omega$ en tours/min au lieu de rad·s$^{-1}$ dans $P = \mathcal{C}\omega$ : convertir par $\omega = 2\pi n/60$.
:::

## Vocabulaire

- **Force de Laplace** : force subie par un conducteur parcouru d’un courant dans un champ.
- **Couple** : tendance à faire tourner un solide, en N·m.
- **Collecteur** : dispositif inversant le courant dans la bobine moteur.
- **Moteur électrique** : machine convertissant l’énergie électrique en énergie mécanique.
- **Dynamo / génératrice** : machine inverse (mouvement → courant).
- **Transducteur** : appareil convertissant une forme d’énergie en une autre (haut-parleur).
- **Champ radial** : champ dont les lignes sont toujours perpendiculaires à la bobine mobile.
- **Rendement $\eta$** : rapport de l’énergie utile à l’énergie consommée.
