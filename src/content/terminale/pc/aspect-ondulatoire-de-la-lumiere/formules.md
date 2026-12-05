## Diffraction

:::formule Diffraction par une fente unique
$$
\boxed{\sin i = \frac{\lambda}{a}}
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Largeur de la fente | $a$ | m |
| Longueur d’onde | $\lambda$ | m |
| Angle d’ouverture | $i$ | rad |

Petit angle : $i \approx \lambda/a$ (radians). Deux points ne sont résolus que si leur écart dépasse environ $i$.
:::

:::formule Dépendances
$$
i \propto \lambda, \qquad i \propto \frac{1}{a}
$$

| Situation | Diffraction |
| --- | --- |
| $a = \lambda$ | très importante ($i \approx 60°$) |
| $a = 100\lambda$ | faible ($i \approx 0{,}6°$) |
| $a \gg \lambda$ | négligeable (optique géométrique) |
:::

:::remarque Longueurs d’onde utiles
| Source | $\lambda$ |
| --- | --- |
| Rouge | 700 nm |
| Vert | 530 nm |
| Violet | 400 nm |
| Électron à 100 eV | 0,12 nm |
:::

:::formule Pouvoir de résolution
Deux points distants $D_s$ vus sous l’angle $\theta$ sont résolus si :
$$
\theta \geq \frac{\lambda}{a}
$$

C’est la limite de tout instrument d’optique : on augmente la résolution en augmentant l’ouverture $a$ ou en réduisant $\lambda$ (microscope électronique).
:::

## Interférences

:::formule Conditions avec la différence de marche
$$
\boxed{\delta = p\,\lambda \ (\text{frange claire})}
\qquad
\boxed{\delta = (2p+1)\,\frac{\lambda}{2} \ (\text{frange sombre})}
$$

$p = 0, 1, 2, \dots$ ; pour les fentes de Young, $\delta = a\sin i$.
:::

:::formule Interfrange de Young
$$
\boxed{e = \frac{\lambda\,D}{a}}
$$

| Grandeur | Unité SI |
| --- | --- |
| $e$ (interfrange) | m |
| $D$ (fentes-écran) | m |
| $a$ (écartement des fentes) | m |
:::

:::formule Position des franges
$$
x_{p} = p \times e \qquad (p = 0 \text{ au centre})
$$

Écart entre deux franges d’ordres $p_1$ et $p_2$ :
$$
\Delta x = |p_{2} - p_{1}|\,e
$$
:::

:::remarque Mesure de la longueur d’onde
En inversant la formule :
$$
\lambda = \frac{e\,a}{D}
$$

C’est le principe de l’expérience de mesure de $\lambda$ par Young : mesurer $e$ à la règle, connaître $a$ et $D$, on obtient $\lambda$ à quelques pourcents près.
:::

:::formule Lumière blanche
Chaque couleur a sa propre interfrange :
$$
e_{\text{rouge}} > e_{\text{vert}} > e_{\text{violet}}
$$

Résultat : frange centrale **blanche**, franges suivantes **colorées** (spectre de Young), le rouge étant le plus éloigné du centre.
:::

## Synthèse

:::formule Tableau comparatif
| | Diffraction | Interférences |
| --- | --- | --- |
| Nombre d’ondes en jeu | 1 (découpée) | 2 (sources distinctes) |
| Condition | $a \sim \lambda$ | cohérence |
| Formule | $\sin i = \lambda/a$ | $e = \lambda D/a$ |
| Figure | tache centrale | franges régulières |
:::

:::remarque Preuve de la nature ondulatoire
Ni la diffraction ni les interférences ne s’expliquent par des particules suivant des trajectoires rectilignes : elles exigent un modèle **ondulatoire**. L’aspect corpusculaire apparaît, lui, dans l’effet photoélectrique : la lumière est **ondulatoire et corpusculaire** (dualité).
:::
