---
titre: "Géométrie plane : isométries et similitudes"
accroche: Angles orientés · Points cocycliques · Rappels sur les isométries · Similitudes directes
series: S1, S3, STIDD
ordre: 28
duree: 45
demo: false
statut: publie
objectifs:
  - Angles orientés
  - Points cocycliques
  - Rappels sur les isométries
  - Similitudes directes
partie: Géométrie
source: https://samacours.com/programmes/terminale/mathematiques
---

:::remarque À quoi ça sert au BAC ?
Les isométries et les similitudes sont le langage des transformations du plan : symétries axiales, rotations, translations, homothéties. Elles servent à démontrer des égalités de longueurs et d'angles, à construire des triangles semblables, à utiliser la **puissance d'un point** et les angles dans un cercle (points cocycliques), et à simplifier des preuves de géométrie où l'on compare deux figures.
:::

## Angles orientés

:::definition Angle orienté
Le plan est orienté : le **sens direct** (ou trigonométrique) est le sens **inverse** des aiguilles d'une montre. Pour deux vecteurs non nuls $\vec{u}$ et $\vec{v}$, l'**angle orienté** $(\vec{u}, \vec{v})$ mesure la rotation qui fait passer de la direction de $\vec{u}$ à celle de $\vec{v}$ :

- une mesure $\theta > 0$ correspond au sens direct, une mesure $\theta < 0$ au sens indirect ;
- un angle orienté a une infinité de mesures, égales à $2k\pi$ près ; une seule est dans $]-\pi\,;\,\pi]$ : c'est la **mesure principale** ;
- la valeur absolue de la mesure principale est l'angle géométrique entre $\vec{u}$ et $\vec{v}$.
:::

:::formule Propriétés des angles orientés
- $(\vec{v}, \vec{u}) \equiv -(\vec{u}, \vec{v}) \pmod{2\pi}$ (changement de sens).
- **Relation de Chasles** : $(\vec{u}, \vec{v}) + (\vec{v}, \vec{w}) \equiv (\vec{u}, \vec{w}) \pmod{2\pi}$.
- $(-\vec{u}, \vec{v}) \equiv (\vec{u}, \vec{v}) + \pi \pmod{2\pi}$ et, pour $k > 0$, $(k\vec{u}, \vec{v}) \equiv (\vec{u}, \vec{v})$.
- $\vec{u}$ et $\vec{v}$ sont colinéaires $\iff (\vec{u}, \vec{v}) \equiv 0 \pmod{\pi}$.
:::

:::methode Utiliser les angles orientés pour une cocyclicité
1. Vérifier que les quatre points sont distincts et que trois d'entre eux ne sont pas alignés.
2. Calculer les angles orientés $(\overrightarrow{CA}, \overrightarrow{CB})$ et $(\overrightarrow{DA}, \overrightarrow{DB})$.
3. S'ils sont égaux **modulo $\pi$**, alors $A$, $B$, $C$, $D$ sont cocycliques (et réciproquement). L'avantage des angles orientés : on n'a pas à distinguer la position de $C$ et $D$ par rapport à $(AB)$.
:::

## Points cocycliques

:::definition Points cocycliques
Quatre points $A$, $B$, $C$, $D$ sont **cocycliques** (ou concycliques) s'ils appartiennent tous à un même cercle.

Un triangle admet toujours un **cercle circonscrit** : son centre est le point de concours des médiatrices de ses côtés.
:::

:::formule Critère de cocyclicité
Soient $A$, $B$, $C$, $D$ quatre points distincts, $C$ et $D$ n'étant pas sur la droite $(AB)$.

- Avec les **angles orientés** : $A$, $B$, $C$, $D$ cocycliques $\iff (\overrightarrow{CA}, \overrightarrow{CB}) \equiv (\overrightarrow{DA}, \overrightarrow{DB}) \pmod{\pi}$.
- Avec les **angles géométriques** : si $C$ et $D$ sont du **même côté** de $(AB)$, ils sont cocycliques avec $A$ et $B$ $\iff \widehat{ACB} = \widehat{ADB}$ ; s'ils sont de **part et d'autre** de $(AB)$, $\iff \widehat{ACB} + \widehat{ADB} = \pi$ (quadrilatère $ACBD$ inscrit : angles opposés supplémentaires).

En d'autres termes : **deux points $C$ et $D$ situés du même côté de $(AB)$ et qui voient le segment $[AB]$ sous le même angle sont sur un même cercle passant par $A$ et $B$**.
:::

:::formule Puissance d'un point
Soit un cercle $\mathcal{C}$ de centre $O$ et de rayon $R$, et $M$ un point du plan :

- $M$ extérieur : la puissance de $M$ par rapport à $\mathcal{C}$ est $p(M) = OM^2 - R^2$ ; pour une sécante $MAB$, $MA \times MB = p(M)$ ;
- $M$ sur le cercle : $p(M) = 0$ ;
- $M$ intérieur : $p(M) = OM^2 - R^2 < 0$ et $MA \times MB = -p(M)$ pour la corde $AB$ passant par $M$.

Conséquence : si deux sécantes $MAB$ et $MCD$ coupent le cercle, alors $MA \times MB = MC \times MD$. Dans tous les cas, avec des vecteurs : $\overrightarrow{MA} \cdot \overrightarrow{MB} = OM^2 - R^2$. Si $M$ est extérieur et $T$ le point de contact d'une tangente issue de $M$ : $MT^2 = p(M)$.
:::

:::formule Angles dans un cercle
- Angle inscrit : $\widehat{ACB} = \dfrac{1}{2}\, \widehat{AOB}$ ($O$ centre, $A$, $B$ extrémités de l'arc vu par $C$).
- Angle inscrit dans un demi-cercle : un angle inscrit qui intercepte un **diamètre** est **droit** ($\dfrac{\pi}{2}$).
- Angles inscrits soutenant le même arc sont égaux.
:::

:::methode Montrer que quatre points sont cocycliques
1. Calculer (ou identifier) un angle inscrit $\widehat{ACB}$.
2. Calculer l'angle $\widehat{ADB}$ correspondant, soutenu par la même corde $[AB]$.
3. S'ils sont égaux (points du même côté de $(AB)$) ou supplémentaires, c'est-à-dire de somme $\pi$ (points de part et d'autre), conclure : $A$, $B$, $C$, $D$ sont cocycliques.

Autre méthode : montrer que le point de concours des médiatrices de $ABC$ est à égale distance de $D$.
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier de vérifier que $C$ et $D$ sont bien du même côté de $(AB)$ avant d'égaler les angles.
2. Confondre angle au centre et angle inscrit en oubliant le facteur $\dfrac{1}{2}$.
3. Écrire $MA \times MB = MC \times MD$ sans préciser que c'est les **longueurs** des segments (et pas les vecteurs).
:::

## Rappels sur les isométries

:::definition Isométrie
Une **isométrie** du plan est une transformation qui préserve les distances :

$$
\forall A, B: \quad d\big(f(A), f(B)\big) = d(A, B).
$$

Les isométries du plan sont :
- les isométries **directes** (qui conservent les angles orientés) : l'identité, les **translations** et les **rotations** (la **symétrie centrale** est la rotation d'angle $\pi$) ;
- les isométries **indirectes** (qui changent les angles orientés en leurs opposés) : les **symétries axiales** (réflexions) et les **symétries glissées** (composée d'une réflexion et d'une translation de vecteur non nul parallèle à l'axe).

Toute isométrie du plan est la composée d'au plus **trois** réflexions.
:::

:::formule Tableau des isométries
| Isométrie | Déterminant | Composition |
| --- | --- | --- |
| Translation de vecteur $\vec{v}$ | $1$ | 2 réflexions (axes parallèles) |
| Rotation de centre $O$ et d'angle $\alpha$ | $1$ | 2 réflexions (axes sécants en $O$, d'angle $\dfrac{\alpha}{2}$) |
| Symétrie axiale | $-1$ | 1 réflexion |
| Symétrie centrale (rotation d'angle $\pi$) | $1$ | 2 réflexions (axes perpendiculaires en $O$) |
| Symétrie glissée | $-1$ | 3 réflexions |

Le « déterminant » est celui de la partie linéaire de l'isométrie dans un repère orthonormé. Les isométries de déterminant $+1$ sont les **isométries directes** : translations et rotations.
:::

:::formule Propriétés conservées par toute isométrie
- Les **distances** et les **longueurs** ;
- Les **angles géométriques** ; les angles **orientés** sont conservés par les isométries directes et changés en leurs opposés par les isométries indirectes ;
- L'**alignement**, le **parallélisme**, l'**orthogonalité**, les **milieux** et plus généralement les **barycentres** ;
- Les **aires**.
:::

:::remarque Repérer une rotation
Si $f$ est la rotation de centre $O$ et d'angle $\alpha$, alors $O$ est fixe et pour tout point $A$ :

$$
OA = O f(A), \qquad \big(\overrightarrow{OA}, \overrightarrow{Of(A)}\big) \equiv \alpha \pmod{2\pi}.
$$

Pour construire le centre d'une rotation qui transforme $A$ en $A'$ et $B$ en $B'$ : le centre appartient à la médiatrice de $[AA']$ et à celle de $[BB']$ ; quand ces deux médiatrices sont sécantes, leur point d'intersection est le centre. L'angle est alors $(\overrightarrow{AB}, \overrightarrow{A'B'})$.
:::

:::exemple Retrouver une figure par isométrie
Soit $ABC$ un triangle isocèle en $A$ avec $AB = AC = 5$ et $BC = 6$. La symétrie axiale d'axe la **médiatrice de $[BC]$** (qui passe par $A$, car $AB = AC$) échange $B$ et $C$ et laisse $A$ fixe : elle transforme le triangle en lui-même. Sa hauteur issue de $A$ mesure $\sqrt{5^2 - 3^2} = 4$. En revanche, la symétrie d'axe $(AB)$ transforme $C$ en un point $C'$ tel que $AC' = AC = 5$ et $BC' = BC = 6$ : le triangle $ABC'$ est le symétrique de $ABC$.
:::

:::piege Attention au sens de composition
$f \circ g$ signifie **appliquer $g$ puis $f$**. Les compositions d'isométries ne sont pas commutatives en général : une translation suivie d'une rotation n'est pas la même chose que la rotation suivie de la translation.
:::

## Similitudes directes

:::definition Similitude directe
Une **similitude directe** du plan est une transformation qui multiplie toutes les distances par un même facteur $k > 0$ (le **rapport** de la similitude) et **conserve les angles orientés** :

$$
\forall A, B: \quad d\big(f(A), f(B)\big) = k \cdot d(A, B).
$$

Une similitude directe qui n'est pas une translation possède un unique point fixe $\Omega$, son **centre** : c'est alors la composée (dans n'importe quel ordre) de l'homothétie de centre $\Omega$ et de rapport $k$ et d'une rotation de centre $\Omega$ et d'angle $\theta$, l'**angle** de la similitude. Les isométries directes sont les similitudes directes de rapport $1$.
:::

:::formule Homothétie
L'homothétie de centre $O$ et de rapport $k \neq 0$ est l'application définie par :

$$
\overrightarrow{O h(A)} = k \, \overrightarrow{OA}.
$$

- $k > 0$ : $A$ et $h(A)$ sont du même côté de $O$ ;
- $k < 0$ : $A$ et $h(A)$ sont de côtés opposés ;
- $|k| > 1$ : agrandissement ; $|k| < 1$ : réduction ;
- $k = 1$ : identité ; $k = -1$ : symétrie centrale.
:::

:::formule Propriétés de l'homothétie
- L'homothétie est une **similitude directe** de rapport $|k|$ et d'angle $0$ si $k > 0$, $\pi$ si $k < 0$ (elle multiplie les longueurs par $|k|$ et conserve les angles orientés).
- Elle transforme une droite en une **droite parallèle**.
- Elle transforme un triangle en un **triangle semblable**.
- Si $G$ est le barycentre de $(A, m)$ et $(B, n)$, alors $h(G)$ est le barycentre de $(h(A), m)$ et $(h(B), n)$ : **conservation des barycentres**.
- Elle transforme un cercle en un cercle, en multipliant son rayon par $|k|$.
:::

:::formule Écriture complexe d'une similitude directe
Dans un repère orthonormé direct, une similitude directe s'écrit $z' = az + b$ avec $a \in \mathbb{C}^*$ et $b \in \mathbb{C}$ :

- son **rapport** est $k = |a|$ et son **angle** est $\theta = \arg a$ ;
- si $a = 1$, c'est la translation de vecteur d'affixe $b$ ;
- si $a \neq 1$, son **centre** $\Omega$ a pour affixe $\omega = \dfrac{b}{1 - a}$, et $z' - \omega = a(z - \omega)$.

Exemple : $z' = iz + 2$ a pour rapport $|i| = 1$ et angle $\dfrac{\pi}{2}$ : c'est la rotation de centre d'affixe $\dfrac{2}{1 - i} = 1 + i$ et d'angle $\dfrac{\pi}{2}$.

Une similitude directe conserve les angles orientés, l'alignement, le parallélisme, les **barycentres** ; elle multiplie les longueurs par $k$ et les aires par $k^2$.
:::

:::methode Démontrer que deux triangles sont semblables
Trois critères, au choix :
1. **Deux angles** de l'un sont égaux à deux angles de l'autre (le troisième l'est alors automatiquement) ;
2. les **trois côtés** de l'un sont proportionnels à ceux de l'autre ;
3. **un angle égal** compris entre deux côtés **proportionnels**.

On peut aussi montrer que l'un est l'image de l'autre par une similitude. On en déduit l'égalité des angles et la proportionnalité de toutes les longueurs (hauteurs, médianes…) dans le rapport $k$.
:::

:::exemple Homothétie et triangle
Soit $h$ l'homothétie de centre $O$ et de rapport $2$. Si $ABC$ est un triangle de côtés $3$, $4$, $5$, alors $h(A)h(B)h(C)$ est un triangle de côtés $6$, $8$, $10$ : les longueurs sont multipliées par $|k| = 2$, les angles sont conservés.

Si $G$ est le centre de gravité de $ABC$, alors $h(G)$ est le centre de gravité de $h(A)h(B)h(C)$.
:::

:::erreur Les erreurs qui coûtent des points
1. Confondre similitude et isométrie : une similitude de rapport $k \neq 1$ **ne** conserve **pas** les longueurs (elle les multiplie par $k$).
2. Oublier que l'homothétie de rapport $k$ multiplie les longueurs par $|k|$ (le signe de $k$ donne le côté, pas la longueur).
3. Associer les sommets dans le mauvais ordre : les côtés proportionnels doivent être **homologues** (opposés à des angles égaux).
4. Utiliser une homothétie de rapport $0$ (interdite) ou de centre mal choisi.
:::

:::remarque Rapport de similitude et aires
Si deux figures sont semblables de rapport $k$, alors :

- les longueurs sont multipliées par $k$ ;
- les **aires** sont multipliées par $k^2$ ;
- les volumes (en 3D) seraient multipliés par $k^3$.
:::

## Ce qu'il faut retenir

- **Points cocycliques** : $A$, $B$, $C$, $D$ cocycliques $\iff$ angles inscrits soutenant la même corde égaux (à $\pi$ près selon les côtés).
- **Puissance d'un point** : $MA \times MB = MC \times MD$ pour deux sécantes issues de $M$.
- **Isométries** : translations, rotations (dont la symétrie centrale), symétries axiales et symétries glissées — elles conservent distances, angles géométriques, aires et alignements ; les directes (translations, rotations) conservent aussi les angles orientés.
- **Similitude directe** : multiplie les distances par $k > 0$ et conserve les angles orientés ; écriture complexe $z' = az + b$, rapport $|a|$, angle $\arg a$, centre $\dfrac{b}{1-a}$ si $a \neq 1$ ; l'**homothétie** en est le cas le plus courant.
- **Triangles semblables** : deux angles égaux, ou trois côtés proportionnels, ou un angle égal entre deux côtés proportionnels.
- **Homothétie** : $\overrightarrow{Oh(A)} = k \overrightarrow{OA}$ ; elle envoie une droite sur une droite parallèle et un triangle sur un triangle semblable.
- Deux figures semblables de rapport $k$ : longueurs $\times k$, aires $\times k^2$.
- Les applications affines (translations, homothéties, symétries…) conservent les **barycentres**.
