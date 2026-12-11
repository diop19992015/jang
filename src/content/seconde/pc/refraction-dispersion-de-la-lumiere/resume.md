---
titre: P15. Réfraction – dispersion de la lumière
accroche: Indice et lois de la réfraction · Angle limite, fibre optique · Dispersion par un prisme
series: S1, S2, S3, S4, S5, STIDD
ordre: 25
duree: 70
demo: false
objectifs:
  - Indice et lois de la réfraction
  - Angle limite, fibre optique
  - Dispersion par un prisme
---

## L’essentiel du chapitre

:::formule Indice de réfraction
$$
n = \frac{c}{v}
$$

- $n$ sans unité, $n \geq 1$ ; $c = 3 \times 10^{8}\ \mathrm{m/s}$.
- Eau $\approx 1{,}33$ · verre $\approx 1{,}5$ · diamant $\approx 2{,}42$.
- Ex. : $n = 1{,}5 \Rightarrow v = 2 \times 10^{8}\ \mathrm{m/s}$.
:::

:::formule Loi de Snell-Descartes
$$
n_1 \sin i_1 = n_2 \sin i_2
$$

- $i_1$, $i_2$ mesurés **par rapport à la normale**.
- $n_2 > n_1$ : le rayon se **rapproche** de la normale ($i_2 < i_1$).
- $n_2 < n_1$ : le rayon s’**écarte** de la normale ($i_2 > i_1$).
:::

:::formule Angle limite et réflexion totale
$$
\sin \theta_L = \frac{n_2}{n_1} \qquad (n_1 > n_2)
$$

Si $i_1 > \theta_L$ : plus aucun rayon réfracté → **réflexion totale**.

Ex. : eau → air : $\sin \theta_L = 1/1{,}33 \Rightarrow \theta_L \approx 49°$.
:::

:::formule Fibre optique
Cœur de verre ($n_1$) entouré d’un revêtement ($n_2 < n_1$) : la lumière est guidée par **réflexion totale** successive (télécoms, câbles sous-marins d’ACE à Dakar, endoscopie).
:::

:::formule Dispersion
Un prisme décompose la lumière blanche en spectre :

$$
\text{rouge (moins dévié)} \rightarrow \dots \rightarrow \text{violet (plus dévié)}
$$

Le **violet** a l’indice le plus grand. Exemple naturel : l’**arc-en-ciel**.
:::

## Méthode express

1. Écrire les indices des deux milieux ($n_1$, $n_2$) et tracer la **normale**.
2. Vérifier que les angles sont donnés **par rapport à la normale** (sinon : $i = 90° - \text{angle}$).
3. Poser $n_1 \sin i_1 = n_2 \sin i_2$, remplacer, calculer avec $\arcsin$.
4. Contrôler le sens : $n_2 > n_1$ → $i_2 < i_1$ (rapprochement de la normale).
5. Passage vers un milieu moins réfringent : calculer $\theta_L = \arcsin(n_2/n_1)$ et comparer à $i_1$ pour savoir si réflexion totale.
6. Dispersion : se souvenir que le violet est le plus dévié.

:::erreur Les erreurs qui coûtent des points
1. $n = v/c$ au lieu de $n = c/v$.
2. Angles mesurés par rapport à la surface au lieu de la normale.
3. Oublier $\sin$/$\arcsin$ (écrire $i = n_1 i_1 / n_2$ est faux).
4. Inverser l’ordre des couleurs du spectre.
5. Donner un indice avec une unité.
:::

## Vocabulaire

- **Indice de réfraction** $n = c/v$ : sans unité.
- **Réfraction** : changement de direction d’un rayon en changeant de milieu.
- **Normale** : perpendiculaire à l’interface (référence des angles).
- **Loi de Snell-Descartes** : $n_1 \sin i_1 = n_2 \sin i_2$.
- **Milieu plus/moins réfringent** : indice plus grand / plus petit.
- **Angle limite** $\theta_L$ : $i$ pour lequel $i_2 = 90°$.
- **Réflexion totale** : au-delà de $\theta_L$, tout le rayon est réfléchi.
- **Dispersion** : décomposition de la lumière blanche en spectre.
