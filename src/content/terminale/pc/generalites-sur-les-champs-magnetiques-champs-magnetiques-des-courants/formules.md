## Constantes et unités

:::formule Constantes magnétiques
| Grandeur | Symbole | Valeur | Unité |
| --- | --- | --- | --- |
| Perméabilité du vide | $\mu_0$ | $4\pi \times 10^{-7} \approx 1{,}26 \times 10^{-6}$ | $\text{T·m·A}^{-1}$ |
| Champ terrestre | $B_T$ | $\approx 5 \times 10^{-5}$ | T |
| Charge élémentaire | $e$ | $1{,}60 \times 10^{-19}$ | C |
| Masse de l’électron | $m_e$ | $9{,}11 \times 10^{-31}$ | kg |
:::

:::formule Conversions utiles
$$
1 \ \text{T} = 10^{4} \ \text{gauss (G)}, \qquad
1 \ \text{T} = 1 \ \frac{\text{N}}{\text{A·m}}, \qquad
1 \ \text{mT} = 10^{-3} \ \text{T}
$$
:::

## Forces magnétiques

:::formule Sur une charge en mouvement
$$
\vec{F} = q\,\vec{v} \wedge \vec{B}, \qquad
F = q\,v\,B\,\sin\theta
$$

| Angle $\theta$ entre $\vec{v}$ et $\vec{B}$ | Force |
| --- | --- |
| $0°$ ou $180°$ | $F = 0$ |
| $30°$ | $F = qvB/2$ |
| $90°$ | $F = qvB$ (maximale) |
:::

:::formule Sur un conducteur de longueur $L$
$$
F = B\,I\,L\,\sin\theta
$$

| Grandeur | Unité |
| --- | --- |
| $F$ | N |
| $B$ | T |
| $I$ | A |
| $L$ | m |
:::

:::remarque Travail et énergie
$\vec{F} \perp \vec{v}$ : le travail de la force magnétique est nul, l’énergie cinétique de la particule est conservée. En revanche, dans un champ électrique ($\vec{F} = q\vec{E}$), le travail est en général non nul : l’énergie cinétique varie.
:::

## Champs créés par les courants

:::formule Fil droit infini
$$
B = \frac{\mu_0\,I}{2\pi\,r}
$$

Lignes de champ : cercles concentriques autour du fil. Sens : **règle de la main droite** (pouce = courant).
:::

:::formule Spire circulaire (au centre)
$$
B = \frac{\mu_0\,I}{2R} \qquad \text{bobine plate de } N \text{ spires : } B = \frac{\mu_0\,N\,I}{2R}
$$
:::

:::formule Solénoïde long
$$
n = \frac{N}{L} \ (\text{spires·m}^{-1}), \qquad
B = \mu_0\,n\,I
$$

$$
\text{Aux extrémités : } B_{\text{extr}} \approx \frac{\mu_0 n I}{2}
$$
:::

:::formule Toroïde (bobine en couronne)
$$
B = \frac{\mu_0 N I}{2\pi R}
$$

avec $R$ le rayon moyen du toroïde : le champ est confiné à l’intérieur de la bobine.
:::

:::remarque Ordres de grandeur
| Dispositif | $I$ | $B$ obtenu |
| --- | --- | --- |
| Fil de 100 A à 1 m | 100 A | $2 \times 10^{-5}$ T |
| Solénoïde 2 000 m$^{-1}$, 4 A | 4 A | $10^{-2}$ T |
| Aimant permanent | — | $10^{-2}$ à $1$ T |
| Aimant supraconducteur | — | $5$ à $11$ T |
:::

## Règles de sens à connaître

:::formule Autour d’un fil droit
Main droite : le **pouce** dans le sens du courant, les **doigts** s’enroulent dans le sens des lignes de champ.
:::

:::formule Force sur une charge
Trois doigts de la main droite : **pouce** = $q\vec{v}$, **index** = $\vec{B}$, **majeur** = $\vec{F}$ (trièdre direct).
Pour une charge négative, $q\vec{v}$ est opposé à $\vec{v}$ : la force est inversée.
:::

:::formule Force sur un conducteur
Même règle avec le pouce dans le sens du courant : pouce = $I\vec{\ell}$, index = $\vec{B}$, majeur = $\vec{F}$. C’est la règle utilisée pour les moteurs et les haut-parleurs.
:::

:::formule Face nord d’une bobine
Vu de face, si le courant tourne dans le sens inverse des aiguilles d’une montre, la face est une **face nord** (les lignes de champ en sortent) ; dans le sens des aiguilles d’une montre, c’est une **face sud**.
:::

:::remarque Boussole
L’aiguille d’une boussole s’aligne sur la composante horizontale de $\vec{B}$ : son pôle nord est attiré vers le Nord géographique, où se trouve un pôle **sud** magnétique. Au Sénégal, proche de l’équateur magnétique, l’inclinaison est faible : le champ terrestre est presque horizontal.
:::
