---
titre: Lignes trigonométriques
accroche: Cercle trigonométrique · Cosinus, sinus et tangente · Angles associés
series: S1, S2, S3, S4, S5, STIDD
ordre: 12
duree: 45
demo: false
statut: publie
objectifs:
  - Cercle trigonométrique
  - Cosinus, sinus et tangente
  - Angles associés
partie: "Activités géométriques : géométrie plane"
source: https://samacours.com/programmes/seconde/mathematiques
---

:::remarque À quoi ça sert au BAC ?
Les lignes trigonométriques sont indispensables en spécialité maths : coordonnées sur le cercle trigonométrique, résolution de triangles, calculs d’aires et de longueurs. Le BAC en fait souvent le point de départ d’un exercice long, où une erreur de signe se propage jusqu’à la fin.
:::

## Le cercle trigonométrique

:::definition Cercle trigonométrique
Cercle de centre $O(0\,;0)$ et de rayon $1$, muni du sens direct (anti-horaire).

Pour un angle $\alpha$ :

- le **rayon vecteur** de mesure $\alpha$ part de $O$ et coupe le cercle en $M$ ;
- $M(\cos\alpha\,;\sin\alpha)$ : ce sont précisément les définitions du cosinus et du sinus.
:::

:::formule Coordonnées sur le cercle
$$
M(\cos\alpha\,;\sin\alpha), \qquad
\cos^2\alpha+\sin^2\alpha=1
$$

La tangente est définie sur l’axe des abscisses là où $x\neq0$ : $\tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}$.
:::

:::exemple Points remarquables
| $\alpha$ | $0$ | $\dfrac{\pi}{2}$ | $\pi$ | $\dfrac{3\pi}{2}$ | $2\pi$ |
| --- | --- | --- | --- | --- | --- |
| $\cos\alpha$ | $1$ | $0$ | $-1$ | $0$ | $1$ |
| $\sin\alpha$ | $0$ | $1$ | $0$ | $-1$ | $0$ |

$\tan\dfrac{\pi}{2}$ et $\tan\dfrac{3\pi}{2}$ ne sont pas définis ($\cos\alpha=0$).
:::

## Signes dans le cercle

:::formule Règle des signes
| Quartant | $\cos$ | $\sin$ | $\tan$ |
| --- | --- | --- | --- |
| I : $0<\alpha<\dfrac{\pi}{2}$ | $+$ | $+$ | $+$ |
| II : $\dfrac{\pi}{2}<\alpha<\pi$ | $-$ | $+$ | $-$ |
| III : $\pi<\alpha<\dfrac{3\pi}{2}$ | $-$ | $-$ | $+$ |
| IV : $\dfrac{3\pi}{2}<\alpha<2\pi$ | $+$ | $-$ | $-$ |
:::

:::remarque Moyen mnémotechnique
**A**ll **C**améléons **T**an : dans le **1**er quartant, **T**ous positifs ; puis **C**osinus positif (4e), **S**inus positif (2e), et **T**an positif (3e).
:::

:::erreur Attention
Un angle négatif se mesure dans le sens **horaire** : $\cos(-\alpha)=\cos\alpha$ (cosinus pair) et $\sin(-\alpha)=-\sin\alpha$ (sinus impair).
:::

## Définitions dans un triangle rectangle

:::formule Pour un angle aigu
Dans un triangle rectangle :

$$
\cos\alpha=\frac{\text{adjacent}}{\text{hypoténuse}}, \qquad
\sin\alpha=\frac{\text{opposé}}{\text{hypoténuse}}, \qquad
\tan\alpha=\frac{\text{opposé}}{\text{adjacent}}
$$
:::

:::exemple Calcul simple
Triangle rectangle en $B$ avec $AB=3$, $BC=4$ : hypoténuse $AC=5$.

$$
\cos\widehat{A}=\frac{3}{5}, \qquad \sin\widehat{A}=\frac{4}{5}, \qquad \tan\widehat{A}=\frac{4}{3}.
$$
:::

:::piege « CAH SOH TOA »
Cosinus = Adjacent/Hypoténuse, Sinus = Opposé/Hypoténuse, Tangente = Opposé/Adjacent. Toujours repérer l’angle avant de nommer les côtés : adjacent et opposé dépendent de l’angle choisi.
:::

## Angles associés

:::formule Formules des angles associés
Pour tout réel $\alpha$ :

$$
\cos(\alpha+\pi)=-\cos\alpha, \qquad \sin(\alpha+\pi)=-\sin\alpha, \qquad \tan(\alpha+\pi)=\tan\alpha
$$

$$
\cos(-\alpha)=\cos\alpha, \qquad \sin(-\alpha)=-\sin\alpha
$$

$$
\cos\left(\frac{\pi}{2}-\alpha\right)=\sin\alpha, \qquad \sin\left(\frac{\pi}{2}-\alpha\right)=\cos\alpha
$$
:::

:::methode Calculer $\cos\dfrac{2\pi}{3}$
1. Repérer le quartant : $\dfrac{2\pi}{3}$ est dans le 2e quadrant ($\pi/2<2\pi/3<\pi$).
2. Angle associé de référence : $\pi-\dfrac{2\pi}{3}=\dfrac{\pi}{3}$.
3. Le cosinus est **négatif** dans le 2e quadrant :

$$
\cos\frac{2\pi}{3}=-\cos\frac{\pi}{3}=-\frac{1}{2}.
$$
:::

:::exemple Tableau d’angles associés
| $\alpha$ | $\sin\alpha$ | $\cos\alpha$ | $\tan\alpha$ |
| --- | --- | --- | --- |
| $\dfrac{\pi}{6}$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{\sqrt{3}}{3}$ |
| $\dfrac{\pi}{4}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $1$ |
| $\dfrac{\pi}{3}$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{1}{2}$ | $\sqrt{3}$ |
:::

:::methode Méthode en 3 étapes pour un angle associé
1. Déterminer le quartant de l’angle donné.
2. Trouver l’angle de référence (symétrique par rapport à l’axe ou à l’origine).
3. Appliquer le signe correspondant au quartant.
:::

:::erreur Attention
L’angle de référence doit être un angle **aigu** compris entre $0$ et $\pi/2$ avant d’appliquer les tables. Ne jamais écrire $\cos(2\pi/3)=\cos(\pi/3)$ : le signe change.
:::

## Vocabulaire du chapitre

- **Cercle trigonométrique** : cercle de rayon 1 centré à l’origine.
- **Rayon vecteur** : droite partant de $O$ donnant l’angle.
- **Cosinus, sinus** : abscisse et ordonnée du point du cercle.
- **Tangente** : quotient $\sin/\cos$.
- **Angle associé** : angle de référence dans le premier quadrant.
- **Sens direct** : sens des aiguilles inversées de la montre.

## Ce qu’il faut retenir

- $M(\cos\alpha\,;\sin\alpha)$ sur le cercle trigonométrique et $\cos^2+\sin^2=1$.
- Signes selon le quartant : cos positif en I et IV, sin positif en I et II, tan positif en I et III.
- Dans un triangle rectangle : cos = adj/hyp, sin = opp/hyp, tan = opp/adj.
- Angles associés : $\cos(\alpha+\pi)=-\cos\alpha$, $\sin(\alpha+\pi)=-\sin\alpha$, $\tan(\alpha+\pi)=\tan\alpha$.
- Toujours repérer le quartant avant de donner la valeur et le signe.
