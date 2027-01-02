---
titre: Sujet type BAC — Ajustement linéaire et prévisions
difficulte: 3
type: bac
indices:
  - Lis d'abord les valeurs données : moyennes, écarts-types et covariance te sont fournis.
  - Écris chaque formule avant de remplacer les nombres par les valeurs.
  - Interprète systématiquement r_xy et conclus chaque prévision dans le contexte.
---

## Énoncé

Le tableau ci-dessous donne, pour $6$ villes, la moyenne annuelle des températures maximales $x$ (en °C) et le nombre moyen de jours de pluie $y$ par an (données fictives).

| Ville | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
| --- | --- | --- | --- | --- | --- | --- |
| $x$ (température max) | $30$ | $32$ | $33$ | $34$ | $36$ | $38$ |
| $y$ (jours de pluie) | $58$ | $55$ | $45$ | $46$ | $36$ | $30$ |

On donne (valeurs arrondies au centième) :

$$
\overline{x} \approx 33{,}83, \qquad \overline{y} = 45, \qquad \sigma_x \approx 2{,}61, \qquad \sigma_y \approx 9{,}80, \qquad s_{xy} = -25.
$$

**Partie A — Corrélation**

1. Calculer le coefficient de corrélation $r_{xy}$ (arrondi à deux décimales).
2. Interpréter $r_{xy}$ : sens et intensité du lien entre température et nombre de jours de pluie.

**Partie B — Droite de régression**

3. Calculer la pente $a$ de la droite de régression de $Y$ en $X$ (arrondi à deux décimales).
4. Calculer l'ordonnée à l'origine $b$ (arrondi à deux décimales) et écrire l'équation de la droite $\mathcal{D}$.
5. Vérifier que $(\overline{x}\,;\,\overline{y})$ appartient à $\mathcal{D}$.

**Partie C — Prévisions**

6. Prévoir le nombre de jours de pluie pour une ville dont la température maximale moyenne est $35$ °C. Interpréter.
7. Une personne affirme : « D’après ce modèle, dans une ville où $x = 48$ °C, il ne pleuvrait jamais ». Discuter cette affirmation.

## Solution

**Partie A**

**1. Calcul de $r_{xy}$.**

$$
r_{xy} = \frac{s_{xy}}{\sigma_x \times \sigma_y} = \frac{-25}{2{,}61 \times 9{,}80} = \frac{-25}{25{,}578} \approx -0{,}98.
$$

Donc $r_{xy} \approx -0{,}98$, bien compris entre $-1$ et $+1$.

**2. Interprétation.**

$r_{xy}$ est **négatif** et **très proche de $-1$** : le lien linéaire entre la température maximale moyenne et le nombre de jours de pluie est **négatif et très fort**. Plus la température est élevée, moins il pleut, et les points du nuage sont très proches d'une droite décroissante.

**Partie B**

**3. Pente.**

$$
a = \frac{s_{xy}}{\sigma_x^2} = \frac{-25}{(2{,}61)^2} = \frac{-25}{6{,}8121} \approx -3{,}67.
$$

La pente est négative, ce qui est cohérent avec $r_{xy} < 0$. (Avec l’autre formule, $a = r_{xy} \times \dfrac{\sigma_y}{\sigma_x}$, on retrouve $-3{,}67$ à condition d’utiliser la valeur non arrondie $r_{xy} \approx -0{,}977$.)

**4. Ordonnée à l'origine et équation.**

$$
b = \overline{y} - a\,\overline{x} = 45 - (-3{,}67) \times 33{,}83 = 45 + 124{,}16 \approx 169{,}16.
$$

(En effet, $3{,}67 \times 33{,}83 = 124{,}1561$.)

$$
\mathcal{D}: y = -3{,}67\,x + 169{,}16.
$$

**5. Vérification.**

$$
-3{,}67 \times 33{,}83 + 169{,}16 = -124{,}16 + 169{,}16 = 45 = \overline{y}.
$$

Le point moyen $(33{,}83\,;\,45)$ appartient bien à la droite de régression. ✓

**Partie C**

**6. Prévision pour $x = 35$.**

$$
\hat{y} = -3{,}67 \times 35 + 169{,}16 = -128{,}45 + 169{,}16 = 40{,}71.
$$

**Interprétation :** pour une ville dont la température maximale moyenne est $35$ °C, la droite prévoit environ **$41$ jours de pluie par an**. La valeur $35$ est comprise dans l'intervalle des données ($[30\,;\,38]$) : c’est une interpolation, la prévision est raisonnable.

**7. Discussion de l'affirmation.**

L'affirmation n’est **pas justifiée**, pour deux raisons :

1. $x = 48$ °C est **très loin** des valeurs observées ($30$ à $38$ °C) : c'est une **extrapolation**, alors que la droite n'a été validée que sur l'intervalle des données. D’ailleurs, la droite donne $\hat{y} = -3{,}67 \times 48 + 169{,}16 = -176{,}16 + 169{,}16 = -7$, un nombre de jours **négatif** : c’est absurde, ce qui montre que le modèle n’a plus de sens aussi loin des données.

2. La droite de régression traduit une **tendance moyenne**, pas une loi exacte : elle ne permet pas d'affirmer qu'un événement précis se produira (« il ne pleuvrait jamais »).

:::methode Ce que le correcteur attend
- Chaque formule **écrite** avant le remplacement numérique.
- L'interprétation de $r_{xy}$ en phrase complète (sens **et** intensité).
- La vérification $(\overline{x}\,;\,\overline{y}) \in \mathcal{D}$ montrée par le calcul.
- Dans la partie C : le mot **extrapolation** et la limite physique de la prévision.
:::

:::remarque Barème indicatif (10 points)
Partie A : 3 points ($2 + 1$). Partie B : 4 points ($1 + 2 + 1$). Partie C : 3 points ($1{,}5 + 1{,}5$).
:::
