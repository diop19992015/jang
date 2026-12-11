---
titre: "Angles : rappels, radian et orientation du plan"
accroche: Longueur d’un arc et radian · Angle inscrit et quadrilatères inscriptibles · Angles orientés et relation de Chasles
series: S1, S2, S3, S4, S5, STIDD
ordre: 11
duree: 45
demo: false
statut: publie
objectifs:
  - Longueur d’un arc et radian
  - Angle inscrit et quadrilatères inscriptibles
  - Angles orientés et relation de Chasles
partie: "Activités géométriques : géométrie plane"
source: https://samacours.com/programmes/seconde/mathematiques
---

:::remarque À quoi ça sert au BAC ?
Les angles constituent le socle de la géométrie du BAC : cercle, trigonométrie et transformations s’appuient tous sur ces rappels. La mesure en radian est indispensable en trigonométrie, et les propriétés d’angle inscrit reviennent fréquemment dans les exercices de géométrie.
:::

## Rappels sur les angles

:::definition Angle
Un angle est défini par deux demi-droites de même origine (le sommet). On mesure en degrés ($°$) : un tour complet vaut $360°$.

- Angle aigu : $0°<\alpha<90°$ ;
- Angle droit : $\alpha=90°$ ;
- Angle obtus : $90°<\alpha<180°$ ;
- Angle plat : $\alpha=180°$.
:::

:::formule Angles associés
- Angles **supplémentaires** : $\alpha+\beta=180°$
- Angles **complémentaires** : $\alpha+\beta=90°$
- Angles **verticaux** : égaux (opposés par le sommet)
- Angles **concordants** : égaux (transversale de deux parallèles)
:::

:::remarque Somme des angles d’un triangle
La somme des angles d’un triangle vaut $180°$. Dans un triangle rectangle, les deux angles aigus sont complémentaires.
:::

## Mesure d’un arc en radian

:::definition Radian
L’angle $\widehat{AOB}$ mesure **1 radian** lorsque la longueur de l’arc $[AB]$ du cercle de centre $O$ est égale au rayon $R$.

$$
\theta (\text{en rad})=\frac{\text{longueur de l'arc}}{R}
$$
:::

:::formule Conversion degrés ↔ radians
$$
180°=\pi \text{ rad}, \qquad 1\text{ rad}=\frac{180°}{\pi}\approx57{,}3°
$$

| Degrés | $30°$ | $45°$ | $60°$ | $90°$ | $180°$ | $360°$ |
| --- | --- | --- | --- | --- | --- | --- |
| Radians | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ | $\dfrac{\pi}{2}$ | $\pi$ | $2\pi$ |
:::

:::formule Longueur d’un arc
Pour un angle $\theta$ en radians et un rayon $R$ :

$$
L=\theta R \qquad (\text{si } \theta \text{ est en degrés : } L=\frac{\theta}{360}\times2\pi R)
$$
:::

:::exemple Longueur d’arc
Rayon $R=6$ cm, angle $\theta=\dfrac{\pi}{3}$ :

$$
L=\frac{\pi}{3}\times6=2\pi \approx 6{,}28 \text{ cm}.
$$

Aire du secteur : $S=\dfrac{1}{2}\theta R^2=\dfrac{1}{2}\times\dfrac{\pi}{3}\times36=6\pi$ cm².
:::

:::erreur Attention
La formule $L=\theta R$ n’est valable que si $\theta$ exprimée **en radians**. Si l’angle est en degrés, convertir d’abord ou utiliser $L=\dfrac{\theta}{360}\times2\pi R$.
:::

## Angle inscrit et quadrilatères inscriptibles

:::formule Angle inscrit
L’angle inscrit est un angle dont le sommet est sur le cercle et dont les côtés sont des cordes.

- Il mesure la moitié de l’angle au centre qui soutend le même arc : $\alpha=\dfrac{\theta}{2}$ ;
- deux angles inscrits soutendant le même arc sont **égaux** ;
- l’angle inscrit dans un demi-cercle est un angle **droit** (Thalès).
:::

:::exemple Angle inscrit
Arc $[AB]$ soutend un angle au centre $\widehat{AOB}=100°$. Tout point $M$ sur le grand arc donne $\widehat{AMB}=50°$.
:::

:::formule Quadrilatère inscriptible
Un quadrilatère est **inscriptible** dans un cercle si et seulement si ses sommets sont sur le cercle. Alors :

$$
\widehat{A}+\widehat{C}=180° \qquad \text{et} \qquad \widehat{B}+\widehat{D}=180°
$$

Les angles opposés sont supplémentaires (réciproque vraie).
:::

:::exemple Application
Dans un quadrilatère $ABCD$ inscriptible, si $\widehat{A}=70°$, alors $\widehat{C}=180°-70°=110°$.
:::

:::piege Ne pas confondre
L’angle **au centre** est le double de l’angle **inscrit** soutenant le même arc — et non l’inverse. De plus, un angle inscrit n’est égal à l’angle au centre que s’ils soutendent le même arc (et du même côté).
:::

## Angles orientés et relation de Chasles

:::definition Angles orientés
Dans le sens direct (anti-horaire), les angles sont **positifs** ; dans le sens indirect (horaire), ils sont **négatifs**.

L’angle orienté $\overrightarrow{(u\,;\vec{v})}$ est l’angle qui amène la direction $\vec{u}$ sur la direction $\vec{v}$.
:::

:::formule Relation de Chasles pour les angles
Pour trois demi-droites issues d’un même point :

$$
\widehat{(AB\,;AC)}=\widehat{(AB\,;AD)}+\widehat{(AD\,;AC)}
$$

On peut découper un angle en plusieurs, en conservant les signes (orientation).
:::

:::methode Utiliser la relation de Chasles
1. Identifier le sommet commun.
2. Découper l’angle demandé en enchaînant des demi-droites intermédiaires.
3. Vérifier le sens de mesure (direct = positif).
:::

:::exemple Découper un angle
$$
\widehat{(AC\,;AE)}=\widehat{(AC\,;AB)}+\widehat{(AB\,;AD)}+\widehat{(AD\,;AE)}
$$
:::

:::remarque Angles orientés et parallèles
Si $\vec{u}$ et $\vec{v}$ ont la même direction et le même sens, $\widehat{(\vec{u}\,;\vec{v})}=0$ ; si leurs sens sont opposés, l’angle vaut $180°$ (ou $\pi$ rad).
:::

## Vocabulaire du chapitre

- **Radian** : mesure d’angle basée sur le rayon.
- **Arc** : portion de cercle ; **corde** : segment reliant deux points du cercle.
- **Angle inscrit** : sommet sur le cercle.
- **Angle au centre** : sommet au centre.
- **Secteur angulaire** : aire délimitée par un arc et deux rayons.
- **Sens direct** : sens inverse des aiguilles d’une montre.

## Ce qu’il faut retenir

- $180°=\pi$ rad ; $L=\theta R$ avec $\theta$ en radians ; $S=\frac{1}{2}\theta R^2$.
- Angle inscrit = moitié de l’angle au centre (même arc).
- Angle inscrit dans un demi-cercle = angle droit.
- Quadrilatère inscriptible : angles opposés supplémentaires.
- Relation de Chasles : découper un angle en conservant le sens (orienté positif ou négatif).
