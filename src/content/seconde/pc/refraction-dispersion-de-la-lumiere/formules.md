## Indice de réfraction

:::formule Définition
$$
n = \frac{c}{v}
$$

- $n$ : indice de réfraction (**sans unité**)
- $c = 3 \times 10^{8}\ \mathrm{m/s}$ : vitesse de la lumière dans le vide
- $v$ : vitesse de la lumière dans le milieu, en $\mathrm{m/s}$
:::

:::formule Formule déduite
$$
v = \frac{c}{n} \qquad \qquad n = \frac{c}{v}
$$

Exemple : $n = 1{,}33$ (eau) $\Rightarrow v = \dfrac{3 \times 10^{8}}{1{,}33} \approx 2{,}25 \times 10^{8}\ \mathrm{m/s}$.
:::

:::formule Tableau des indices (à retenir)
| Milieu | Indice $n$ |
| --- | --- |
| Vide | $1$ |
| Air | $\approx 1$ |
| Eau | $\approx 1{,}33$ |
| Verre (crown) | $\approx 1{,}5$ |
| Verre (flint) | $\approx 1{,}6$ |
| Diamant | $\approx 2{,}42$ |
:::

:::remarque Sens de variation
Plus $n$ est grand, plus la lumière est **lente** dans le milieu ($v = c/n$). Toujours $n \geq 1$ : le vide est le milieu le plus rapide. Un indice est **sans unité**.
:::

## Loi de Snell-Descartes

:::formule Relation fondamentale
$$
n_1 \sin i_1 = n_2 \sin i_2
$$

- $i_1$ : angle d’incidence dans le milieu 1 (par rapport à la **normale**)
- $i_2$ : angle de réfraction dans le milieu 2
- $n_1$, $n_2$ : indices des deux milieux
:::

:::formule Angle de réfraction seul
$$
\sin i_2 = \frac{n_1}{n_2} \sin i_1 \qquad \Rightarrow \qquad i_2 = \arcsin\!\left(\frac{n_1}{n_2} \sin i_1\right)
$$

Ex. : air → eau, $i_1 = 60°$ :

$$
\sin i_2 = \frac{1}{1{,}33} \times \sin 60° = \frac{0{,}866}{1{,}33} \approx 0{,}651 \Rightarrow i_2 \approx 40{,}6°
$$
:::

:::formule Règle du sens
| Passage | Relation des angles | Rayon |
| --- | --- | --- |
| Vers un milieu **plus réfringent** ($n_2 > n_1$) | $i_2 < i_1$ | se **rapproche** de la normale |
| Vers un milieu **moins réfringent** ($n_2 < n_1$) | $i_2 > i_1$ | s’**écarte** de la normale |
| Même milieu | $i_2 = i_1$ | continue droit |
:::

:::remarque Incidence normale
Si $i_1 = 0°$ (rayon perpendiculaire à l’interface), alors $\sin i_1 = 0$ donc $i_2 = 0°$ : le rayon passe **droit**, sans déviation, même en changeant de milieu.
:::

## Angle limite et réflexion totale

:::formule Angle limite
$$
\sin \theta_L = \frac{n_2}{n_1} \qquad (n_1 > n_2)
$$

- $\theta_L$ : angle limite du milieu 1 vers le milieu 2
- Pour $i_1 = \theta_L$ : $i_2 = 90°$ (le rayon réfracté longe l’interface)
:::

:::formule Condition de réflexion totale
$$
i_1 > \theta_L \Rightarrow \text{réflexion totale (pas de rayon réfracté)}
$$
:::

:::formule Exemples d’angles limites
| Passage | $\sin \theta_L$ | $\theta_L$ |
| --- | --- | --- |
| Eau → air | $1/1{,}33 \approx 0{,}75$ | $\approx 48{,}8°$ |
| Verre → air | $1/1{,}5 \approx 0{,}67$ | $\approx 41{,}8°$ |
| Diamant → air | $1/2{,}42 \approx 0{,}41$ | $\approx 24{,}4°$ |
:::

:::formule Fibre optique
| Élément | Indice | Rôle |
| --- | --- | --- |
| Cœur (verre) | $n_1 \approx 1{,}5$ | guide la lumière |
| Revêtement | $n_2 \approx 1{,}48 < n_1$ | assure la réflexion totale |

Les rayons à $i > \theta_L$ rebondissent à l’intérieur du cœur : transmission sur de longues distances sans perte (câbles sous-marins, endoscopie).
:::

:::remarque Cercle de Snell
Depuis le fond d’une piscine, un nageur ne voit que les rayons issus d’un **cercle** au-dessus de lui (angle limite $\approx 49°$) : au-delà, tout est réfléchi, le fond du bassin est invisible en dehors du cône.
:::

## Dispersion par un prisme

:::formule Définition
La **dispersion** est la décomposition de la lumière blanche en son spectre lorsque l’indice du milieu **dépend de la longueur d’onde** : le violet, plus réfracté, a un indice plus grand que le rouge.
:::

:::formule Ordre du spectre
$$
\text{rouge} \rightarrow \text{orange} \rightarrow \text{jaune} \rightarrow \text{vert} \rightarrow \text{bleu} \rightarrow \text{indigo} \rightarrow \text{violet}
$$

- **Rouge** : moins dévié (indice le plus faible).
- **Violet** : plus dévié (indice le plus grand).
:::

:::remarque Arc-en-ciel
Les gouttes de pluie agissent comme des **micro-prismes** : la lumière blanche du Soleil est dispersée. L’observateur, **dos au Soleil**, voit le rouge en haut et le violet en bas.
:::

:::formule Lumière blanche vs monochromatique
| Type | Composition | Effet d’un prisme |
| --- | --- | --- |
| Blanche (Soleil) | toutes les couleurs | **dispersion** (spectre) |
| Monochromatique (laser) | une seule longueur d’onde | déviation **sans** dispersion |
:::

## Tableau de contrôle

| Grandeur | Formule | Unités |
| --- | --- | --- |
| Indice | $n = c/v$ | sans unité |
| Vitesse dans un milieu | $v = c/n$ | $\mathrm{m/s}$ |
| Réfraction | $n_1 \sin i_1 = n_2 \sin i_2$ | angles en degrés |
| Angle limite | $\sin \theta_L = n_2/n_1$ | degrés |

:::remarque Contrôle de résultat
$n$ sans unité et $\geq 1$ ; $v \leq 3 \times 10^{8}\ \mathrm{m/s}$ ; dans un calcul d’angle, $\sin i \leq 1$ (sinon, donnée fausse ou réflexion totale). Vers un milieu plus réfringent, $i_2 < i_1$ : si ton angle réfracté est plus grand, tu as inversé $n_1$ et $n_2$.
:::
