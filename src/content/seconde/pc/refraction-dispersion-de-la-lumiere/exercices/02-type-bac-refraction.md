---
titre: Sujet type BAC — Réfraction, angle limite et dispersion
difficulte: 3
type: bac
annee: 2023
indices:
  - Écris les indices des deux milieux et vérifie le repère des angles (normale, pas surface).
  - Applique n₁ sin i₁ = n₂ sin i₂, puis vérifie le sens : vers un milieu plus réfringent, i diminue.
  - Pour l’angle limite : sin θL = n₂/n₁ avec n₁ > n₂, et compare i à θL.
---

## Énoncé

**Contexte.** Un rayon lumineux émis par un laser dans l’air ($n_1 = 1$) frappe horizontalement la surface d’un bassin d’eau ($n_2 = 1{,}33$) sous un angle d’incidence $i_1 = 48°$ (mesuré par rapport à la verticale, qui est la normale à la surface). Le rayon se réfracte dans l’eau jusqu’au fond du bassin.

**Partie A — Réfraction à la surface de l’eau** (3,5 points)

1. Donner l’angle de réfraction $i_2$ du rayon dans l’eau (données : $\sin 48° \approx 0{,}74$, $\sin 34° \approx 0{,}56$, $\sin 35° \approx 0{,}57$). (1,5 pt)
2. Vérifier que le rayon se rapproche de la normale et expliquer pourquoi. (1 pt)
3. Calculer la vitesse de la lumière dans l’eau. (1 pt)

**Partie B — Réflexion totale** (3 points)

4. Calculer l’angle limite $\theta_L$ dans le passage eau → air (on rappelle $\sin \theta_L = n_2/n_1$ avec le milieu le plus réfringent en numérateur). (1,5 pt)
5. Dans l’eau, un rayon forme un angle de $60°$ avec la normale en direction de la surface. Que devient ce rayon ? Justifier avec le calcul. (1 pt)
6. Citer deux applications courantes de la réflexion totale. (0,5 pt)

**Partie C — Dispersion** (3,5 points)

7. Définir la dispersion de la lumière blanche par un prisme. (1 pt)
8. Donner l’ordre des couleurs du moins dévié au plus dévié. (1 pt)
9. On éclaire le prisme avec un laser rouge monochromatique. Que se passe-t-il ? Justifier. (1 pt)
10. Expliquer en une phrase le rôle des gouttes de pluie dans la formation d’un arc-en-ciel. (0,5 pt)

**Barème total : 10 points**

## Solution

**1. Angle de réfraction.**

Données : $n_1 = 1$ (air), $n_2 = 1{,}33$ (eau), $i_1 = 48°$.

Loi de Snell-Descartes :

$$
n_1 \sin i_1 = n_2 \sin i_2
$$

$$
\sin i_2 = \frac{n_1}{n_2} \sin i_1 = \frac{1}{1{,}33} \times 0{,}74 \approx 0{,}556
$$

Parmi les données, $\sin 34° \approx 0{,}56$ est le plus proche :

$$
i_2 \approx 34°
$$

**2. Rapprochement de la normale.**

$i_2 \approx 34° < i_1 = 48°$ : le rayon se **rapproche** de la normale en entrant dans l’eau. C’est parce que l’eau est un milieu **plus réfringent** que l’air ($1{,}33 > 1$) : la lumière y est ralentie ($v < c$), ce qui provoque la déviation vers la normale.

**3. Vitesse dans l’eau.**

$$
v = \frac{c}{n} = \frac{3 \times 10^{8}}{1{,}33} \approx 2{,}25 \times 10^{8}\ \mathrm{m/s}
$$

La lumière se propage à environ $2{,}25 \times 10^{8}\ \mathrm{m/s}$ dans l’eau (soit environ $25\ \mathrm{\%}$ de moins que dans le vide).

**4. Angle limite eau → air.**

Le milieu le plus réfringent est l’eau ($1{,}33$) :

$$
\sin \theta_L = \frac{1}{1{,}33} \approx 0{,}75
$$

$$
\theta_L = \arcsin(0{,}75) \approx 48{,}8° \approx 49°
$$

L’angle limite du passage eau → air vaut environ $49°$.

**5. Rayon à $60°$ dans l’eau.**

$i_1 = 60° > \theta_L \approx 49°$ : l’angle d’incidence dépasse l’angle limite, donc il n’existe **plus de rayon réfracté** dans l’air. Le rayon subit une **réflexion totale** : il est intégralement renvoyé dans l’eau (avec un angle de réflexion $r = 60°$).

**6. Applications.**

- Les **fibres optiques** : la lumière est guidée par réflexion totale successive dans le cœur du câble (télécoms, câbles sous-marins).
- Le **mirage** : l’air chaud en surface a un indice plus faible, le rayon réfracté est renvoyé vers l’observateur par réflexion totale.
- (Aussi : le « reflet » sur le fond d’une piscine vu depuis la rive, le cercle de Snell observé par un nageur.)

**7. Dispersion.**

La **dispersion** est la décomposition de la lumière blanche en son spectre lorsqu’elle traverse un prisme : l’indice du verre dépend de la longueur d’onde, donc chaque couleur est déviée différemment.

**8. Ordre des couleurs.**

Du moins dévié au plus dévié :

$$
\text{rouge} \rightarrow \text{orange} \rightarrow \text{jaune} \rightarrow \text{vert} \rightarrow \text{bleu} \rightarrow \text{indigo} \rightarrow \text{violet}
$$

Le rouge a l’indice le plus faible, le violet l’indice le plus grand.

**9. Laser rouge.**

La lumière du laser est **monochromatique** : une seule longueur d’onde, donc un seul indice. Le prisme **dévie** le rayon (réfraction) mais ne le disperse **pas** : aucune tache colorée, pas de spectre, seule une déviation unique.

**10. Arc-en-ciel.**

Chaque goutte de pluie agit comme un **micro-prisme** : la lumière blanche du Soleil y est dispersée, et l’œil de l’observateur (posé face au Soleil) reçoit les couleurs séparées formant l’arc-en-ciel.

:::methode Ce que le correcteur attend
- Les formules **écrites puis remplacées** : $\sin i_2 = \sin 48°/1{,}33$, $\sin \theta_L = 1/1{,}33$.
- Le **sens de la déviation** justifié par la comparaison des indices.
- L’angle limite calculé puis **comparé** à $i_1$ pour conclure réflexion totale.
- Le vocabulaire exact : monochromatique, dispersion, spectre, plus/moins dévié.
:::

:::erreur Pièges classiques
1. Écrire $\sin i_2 = n_2 \sin i_1$ (les indices sont inversés : $n_1/n_2$).
2. Donner un angle réfracté plus grand que l’incident en entrant dans l’eau.
3. Calculer $\theta_L$ avec l’air en numérateur pour un passage air → eau (il n’y a pas d’angle limite dans ce sens).
4. Dire que le prisme disperse un laser rouge.
:::
