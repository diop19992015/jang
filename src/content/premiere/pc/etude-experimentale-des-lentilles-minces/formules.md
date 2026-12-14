## Vergence et distance focale

:::formule Vergence
$$
V = \frac{1}{f}
$$

| Grandeur | Symbole | Unité SI | Unité optique |
| --- | --- | --- | --- |
| Vergence | $V$ | $\mathrm{m^{-1}}$ | dioptrie ($\mathrm{D}$) |
| Distance focale | $f$ | $\mathrm{m}$ | — |

$1\ \mathrm{D} = 1\ \mathrm{m^{-1}}$.
:::

:::formule Sens des signes
$$
\begin{aligned}
V > 0,\ f > 0 &\Rightarrow \text{lentille convergente} \\
V < 0,\ f < 0 &\Rightarrow \text{lentille divergente}
\end{aligned}
$$
:::

:::formule Formules déduites
$$
f = \frac{1}{V} \qquad V = \frac{1}{f}
$$

Ex. : $V = -2{,}5\ \mathrm{D} \Rightarrow f = 1/(-2{,}5) = -0{,}40\ \mathrm{m} = -40\ \mathrm{cm}$.
:::

:::remarque Repères pratiques
| $f$ | $V$ | Type |
| --- | --- | --- |
| $+0{,}50\ \mathrm{m}$ | $+2\ \mathrm{D}$ | convergente |
| $+0{,}10\ \mathrm{m}$ | $+10\ \mathrm{D}$ | convergente (forte) |
| $-0{,}25\ \mathrm{m}$ | $-4\ \mathrm{D}$ | divergente |
| $-1{,}00\ \mathrm{m}$ | $-1\ \mathrm{D}$ | divergente faible |
:::

## Construction de l’image

:::formule Les deux rayons particuliers
| Rayon incident | Sortie (convergente) | Sortie (divergente) |
| --- | --- | --- |
| Parallèle à l’axe optique | passe par $F'$ | prolongement par $F$ |
| Passant par le centre $O$ | sans déviation | sans déviation |
:::

:::formule Caractères de l’image
| Position de l’objet | Image | Grandissement |
| --- | --- | --- |
| $d > f$ (au-delà de $F$) | réelle, renversée | $\gamma < 0$ |
| $d = f$ | à l’infini | — |
| $d < f$ (entre $O$ et $F$) | virtuelle, droite | $\gamma > 0$, $\vert \gamma\vert > 1$ |
:::

## Relation de conjugaison

:::formule Conjugaison
$$
\frac{1}{\overline{OA'}} - \frac{1}{\overline{OA}} = \frac{1}{f} = V
$$

- $\overline{OA}$ : position de l’objet (en $\mathrm{m}$, négative si l’objet est avant la lentille).
- $\overline{OA'}$ : position de l’image (en $\mathrm{m}$, avec signe).
- Signes : sens positif = sens de la lumière (de gauche à droite).
:::

:::formule Interprétation du signe de $\overline{OA'}$
| $\overline{OA'}$ | Image |
| --- | --- |
| $> 0$ | **réelle** (après la lentille) |
| $< 0$ | **virtuelle** (même côté que l’objet) |
:::

:::formule Grandissement
$$
\gamma = \frac{\overline{A'B'}}{\overline{AB}} = \frac{\overline{OA'}}{\overline{OA}}
$$

| $\gamma$ | Caractère |
| --- | --- |
| $\gamma < 0$ | image **renversée** |
| $\gamma > 0$ | image **droite** |
| $\vert \gamma\vert > 1$ | **agrandie** |
| $\vert \gamma\vert < 1$ | **diminuée** |
:::

:::exemple Type BAC : loupe
Loupe $f = +5\ \mathrm{cm} = 0{,}05\ \mathrm{m}$, objet placé $4\ \mathrm{cm}$ avant la lentille : $\overline{OA} = -0{,}04\ \mathrm{m}$.

$$
\frac{1}{\overline{OA'}} = \frac{1}{0{,}05} + \frac{1}{-0{,}04} = 20 - 25 = -5\ \mathrm{m^{-1}}
$$

$$
\overline{OA'} = -0{,}20\ \mathrm{m} = -20\ \mathrm{cm}
$$

$\overline{OA'} < 0$ : image **virtuelle**. Grandissement : $\gamma = \dfrac{-0{,}20}{-0{,}04} = +5$ : l’image est **droite** et **5 fois plus grande** que l’objet.
:::

## L’œil et la correction

:::formule Œil normal
- Mise au point au repos sur l’**infini**, image nette sur la **rétine**.
- Distance de vision nette minimale : $d_{\text{min}} = 25\ \mathrm{cm} = 0{,}25\ \mathrm{m}$.
:::

:::formule Corrections
| Défaut | Image | Correction | Exemple |
| --- | --- | --- | --- |
| Myopie | en avant de la rétine | lentille divergente ($V < 0$) | $-2\ \mathrm{D}$ |
| Hypermétropie | derrière la rétine | lentille convergente ($V > 0$) | $+3\ \mathrm{D}$ |
| Presbytie | accommodation réduite | convergente de lecture | $+4\ \mathrm{D}$ |
:::

:::formule Verge de lecture
Pour lire à $d = 25\ \mathrm{cm}$ sans accommoder :

$$
V = \frac{1}{d} = \frac{1}{0{,}25} = +4\ \mathrm{D}
$$
:::

:::remarque À retenir
- Une correction en $-2{,}5\ \mathrm{D}$ signifie $f = -40\ \mathrm{cm}$ : lentille divergente.
- Plus la myopie est forte (plus négatif), plus la distance focale courte est en valeur absolue.
- Les verres de lunettes sont des **lentilles minces** : on applique la conjugaison.
:::

## Conversions et contrôles

:::formule Conversions utiles
| Grandeur | Conversion |
| --- | --- |
| Distance | $1\ \mathrm{cm} = 0{,}01\ \mathrm{m}$ ; $1\ \mathrm{mm} = 0{,}001\ \mathrm{m}$ |
| Vergence | $V(\mathrm{D}) = 1/f(\mathrm{m})$ ; $f(\mathrm{cm}) = 100/V$ |
| Grandissement $\gamma$ | sans unité |
:::

:::remarque Contrôle rapide
- $V = +10\ \mathrm{D}$ donne $f = 10\ \mathrm{cm}$ : cohérent pour une forte convergente.
- $V = -4\ \mathrm{D}$ → $f = -25\ \mathrm{cm}$ : lentille divergente, signe négatif conservé.
- Si $\overline{OA} = -20\ \mathrm{cm}$ et $f = 10\ \mathrm{cm}$ : $1/\overline{OA'} = 1/0{,}1 + 1/(-0{,}2) = 5$ → $\overline{OA'} = 0{,}2\ \mathrm{m} = 20\ \mathrm{cm}$, image réelle, $\gamma = -1$ (objet à $2f$ : image renversée de même taille).
- Une image virtuelle n’est **pas** formée sur un écran : elle n’est visible qu’en regardant à travers la lentille.
:::
