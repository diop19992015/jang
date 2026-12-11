---
titre: Équations et inéquations trigonométriques
accroche: cos x = cos a, sin x = sin a, tan x = tan a · Solutions sur le cercle trigonométrique
series: S1, S3, STIDD
ordre: 25
duree: 45
demo: false
objectifs:
  - cos x = cos a, sin x = sin a, tan x = tan a
  - Solutions sur le cercle trigonométrique
---

:::remarque À quoi ça sert au BAC ?
Résoudre une équation ou une inéquation trigonométrique est un exercice autonome du BAC (S1, S3) : « Résoudre sur $[0\,;\,2\pi[$ l’équation $\cos x = \dfrac{1}{2}$ », « Résoudre $\sin x \leq \dfrac{\sqrt{2}}{2}$ ». Ces questions apportent 3 à 5 points, entièrement fondés sur les trois formules fondamentales et le cercle trigonométrique. Le piège n’est pas le calcul, c’est d’oublier la **périodicité** ou d’écrire un **ensemble** de solutions au lieu d’une liste.
:::

## Rappels : le cercle trigonométrique et la périodicité

Sur le cercle trigonométrique de rayon $1$, un réel $x$ est associé au point de coordonnées $(\cos x\,;\,\sin x)$.

:::formule Périodes
$$
\cos(x + 2k\pi) = \cos x, \qquad \sin(x + 2k\pi) = \sin x, \qquad \tan(x + k\pi) = \tan x
$$

pour tout entier $k$. Cosinus et sinus ont pour période $2\pi$ ; la tangente a pour période $\pi$ (elle n’est pas définie en $\dfrac{\pi}{2} + k\pi$).
:::

:::formule Valeurs remarquables
| Angle $a$ | $\cos a$ | $\sin a$ | $\tan a$ |
| --- | --- | --- | --- |
| $0$ | $1$ | $0$ | $0$ |
| $\dfrac{\pi}{6}$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{3}}{3}$ |
| $\dfrac{\pi}{4}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $1$ |
| $\dfrac{\pi}{3}$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{3}}{2}$ | $\sqrt{3}$ |
| $\dfrac{\pi}{2}$ | $0$ | $1$ | non définie |
| $\pi$ | $-1$ | $0$ | $0$ |
| $\dfrac{3\pi}{2}$ | $0$ | $-1$ | non définie |
| $2\pi$ | $1$ | $0$ | $0$ |
:::

:::remarque Symétries du cercle
- $\cos(-x) = \cos x$ (cosinus **pair**), $\sin(-x) = -\sin x$ (sinus **impair**).
- $\cos(\pi - x) = -\cos x$ et $\sin(\pi - x) = \sin x$ (symétrie par rapport à $\dfrac{\pi}{2}$).
- $\cos(\pi + x) = -\cos x$, $\sin(\pi + x) = -\sin x$ (symétrie par rapport au centre du cercle).
- $\tan(\pi + x) = \tan x$.
:::

## Les trois équations fondamentales

:::formule Cosinus égal
Pour tout réel $a$ :
$$
\cos x = \cos a \iff \exists\, k \in \mathbb{Z}, \ x = \pm a + 2k\pi
$$

Lecture : les solutions sont **symétriques** par rapport à $0$ (le cosinus est pair), et de période $2\pi$.
:::

:::formule Sinus égal
Pour tout réel $a$ :
$$
\sin x = \sin a \iff \exists\, k \in \mathbb{Z}, \ x = a + 2k\pi \ \text{ ou } \ x = \pi - a + 2k\pi
$$

Lecture : une solution « du bon côté » ($x = a$) et sa symétrique par rapport à $\dfrac{\pi}{2}$ ($x = \pi - a$).
:::

:::formule Tangente égale
Pour tout réel $a$ :
$$
\tan x = \tan a \iff \exists\, k \in \mathbb{Z}, \ x = a + k\pi
$$

Attention : la période est $\pi$, pas $2\pi$.
:::

:::exemple Résolutions de base
- $\cos x = \dfrac{1}{2} = \cos\dfrac{\pi}{3}$ donc $x = \pm\dfrac{\pi}{3} + 2k\pi$.
- $\sin x = \dfrac{\sqrt{3}}{2} = \sin\dfrac{\pi}{3}$ donc $x = \dfrac{\pi}{3} + 2k\pi$ ou $x = \pi - \dfrac{\pi}{3} + 2k\pi = \dfrac{2\pi}{3} + 2k\pi$.
- $\tan x = 1 = \tan\dfrac{\pi}{4}$ donc $x = \dfrac{\pi}{4} + k\pi$.
- $\sin x = 2$ : impossible, car $-1 \leq \sin x \leq 1$ (**aucune solution**).
:::

## Résoudre sur un intervalle donné

:::methode Méthode en quatre étapes
1. **Ramener** l’équation à une des trois formes : isoler $\cos x$, $\sin x$ ou $\tan x$ (formules de réduction, factorisation, substitutions).
2. **Écrire la solution générale** avec le bon entier $k$ (et la bonne période).
3. **Choisir les valeurs de $k$** qui font tomber les solutions dans l’intervalle demandé : tester $k = -1, 0, 1, 2…$ jusqu’à sortir de l’intervalle.
4. **Écrire l’ensemble des solutions** dans les accolades, par ordre croissant.
:::

:::exemple Résoudre $\cos x = \dfrac{1}{2}$ sur $[0\,;\,2\pi[$
Solution générale : $x = \pm\dfrac{\pi}{3} + 2k\pi$.

- $k = 0$ : $x = \dfrac{\pi}{3}$ ✓ et $x = -\dfrac{\pi}{3}$ ✗ (hors de $[0\,;\,2\pi[$).
- $k = 1$ : $x = \dfrac{\pi}{3} + 2\pi = \dfrac{7\pi}{3} > 2\pi$ ✗ et $x = -\dfrac{\pi}{3} + 2\pi = \dfrac{5\pi}{3}$ ✓.

$$
S = \left\{ \frac{\pi}{3}\,;\,\frac{5\pi}{3} \right\}
$$
:::

:::exemple Équation avec expression composée
Résoudre $\cos\!\left(2x - \dfrac{\pi}{3}\right) = \dfrac{1}{2}$ sur $\mathbb{R}$.

On pose $X = 2x - \dfrac{\pi}{3}$ : $\cos X = \cos\dfrac{\pi}{3}$, donc $X = \pm\dfrac{\pi}{3} + 2k\pi$.

- $2x - \dfrac{\pi}{3} = \dfrac{\pi}{3} + 2k\pi \Rightarrow 2x = \dfrac{2\pi}{3} + 2k\pi \Rightarrow x = \dfrac{\pi}{3} + k\pi$ ;
- $2x - \dfrac{\pi}{3} = -\dfrac{\pi}{3} + 2k\pi \Rightarrow 2x = 2k\pi \Rightarrow x = k\pi$.

Donc $S = \left\{ k\pi \right\} \cup \left\{ \dfrac{\pi}{3} + k\pi\right\}$, $k \in \mathbb{Z}$.
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier d’écrire $k \in \mathbb{Z}$ : l’équation admet une **infinité** de solutions sur $\mathbb{R}$.
2. Utiliser la période $2\pi$ pour la tangente (c’est $\pi$) ou $\pi$ pour le cosinus (c’est $2\pi$).
3. Donner une seule solution de $\sin x = \sin a$ : il faut **les deux familles** $x = a + 2k\pi$ **et** $x = \pi - a + 2k\pi$.
4. Écrire « $x = \dfrac{\pi}{3}$ ou $x = \dfrac{5\pi}{3}$ » sans préciser l’intervalle : sur $\mathbb{R}$, ce sont deux familles infinies.
5. Passer à l’équation du second degré en $\cos x$ sans vérifier que la valeur obtenue appartient à $[-1\,;\,1]$.
:::

## Les inéquations trigonométriques

:::methode Méthode sur le cercle
1. Isoler $\cos x$, $\sin x$ ou $\tan x$ de chaque côté de l’inégalité (en changeant de sens si on multiplie par un nombre négatif).
2. Repérer sur le **cercle trigonométrique** l’arc où la fonction vérifie l’inégalité (par exemple $\cos x \geq \dfrac{1}{2}$ : les abscisses du point du cercle sont $\geq \dfrac{1}{2}$ sur un arc centré en $0$).
3. Traduire l’arc en intervalle sur une période, puis **généraliser** en ajoutant $2k\pi$ (ou $k\pi$ pour la tangente) à chaque borne.
4. Si un intervalle est imposé, intersecter avec cet intervalle.
:::

:::exemple Inéquation au cosinus
Résoudre $\cos x \geq \dfrac{1}{2}$ sur $\mathbb{R}$.

$\cos x = \dfrac{1}{2}$ en $x = \pm\dfrac{\pi}{3} + 2k\pi$. Sur le cercle, les points d’abscisse $\geq \dfrac{1}{2}$ sont ceux de l’arc centré en $0$, c’est-à-dire $x \in \left[-\dfrac{\pi}{3}\,;\,\dfrac{\pi}{3}\right]$ modulo $2\pi$ :

$$
x \in \bigcup_{k \in \mathbb{Z}} \left[ -\frac{\pi}{3} + 2k\pi\,;\,\frac{\pi}{3} + 2k\pi \right]
$$
:::

:::exemple Inéquation au sinus sur un intervalle
Résoudre $\sin x < \dfrac{\sqrt{2}}{2}$ sur $[0\,;\,2\pi[$.

$\sin x = \dfrac{\sqrt{2}}{2}$ pour $x = \dfrac{\pi}{4}$ et $x = \pi - \dfrac{\pi}{4} = \dfrac{3\pi}{4}$. Sur le cercle, le sinus (l’ordonnée) est **inférieur** à $\dfrac{\sqrt{2}}{2}$ en dehors de l’arc compris entre ces deux angles :

$$
S = \left[ 0\,;\,\frac{\pi}{4} \right[ \ \cup \ \left] \frac{3\pi}{4}\,;\,2\pi \right]
$$

Les bornes $\dfrac{\pi}{4}$ et $\dfrac{3\pi}{4}$ sont **exclues** car l’inégalité est stricte.
:::

:::piege Ne jamais « diviser » une inéquation trigonométrique
On ne passe pas d’une inégalité à une autre en isolant naïvement par division : on raisonne toujours sur le **cercle** ou sur les **variations** de la fonction sur une période. De même, multiplier ou diviser par un facteur négatif (par exemple $\cos x$ qui peut être négatif) impose de changer de sens — d’où l’importance de la méthode ci-dessus.
:::

## Équations réductibles

:::formule Les trois motifs à connaître
- **Second degré en $\cos x$ ou $\sin x$** : $2\cos^2 x - 3\cos x + 1 = 0$ se factorise en $(2\cos x - 1)(\cos x - 1) = 0$, soit $\cos x = \dfrac{1}{2}$ ou $\cos x = 1$.
- **Somme $a\cos x + b\sin x$** : on utilise souvent $\cos^2 x + \sin^2 x = 1$ ou les formules d’addition pour se ramener à une seule fonction.
- **Réduction** : faire passer tous les angles dans $[0\,;\,2\pi[$ (ou $[-\pi\,;\,\pi[$) grâce aux formules de symétrie avant de résoudre.
:::

:::exemple Équation du second degré en $\sin x$
Résoudre $2\sin^2 x - \sin x - 1 = 0$ sur $[0\,;\,2\pi[$.

Factorisation : $(2\sin x + 1)(\sin x - 1) = 0$, donc $\sin x = -\dfrac{1}{2}$ ou $\sin x = 1$.

- $\sin x = 1 = \sin\dfrac{\pi}{2}$ : $x = \dfrac{\pi}{2} + 2k\pi$, donc sur $[0\,;\,2\pi[$ : $x = \dfrac{\pi}{2}$.
- $\sin x = -\dfrac{1}{2} = \sin\!\left(-\dfrac{\pi}{6}\right)$ : $x = -\dfrac{\pi}{6} + 2k\pi$ ou $x = \pi + \dfrac{\pi}{6} + 2k\pi = \dfrac{7\pi}{6} + 2k\pi$. Sur $[0\,;\,2\pi[$ : $x = \dfrac{7\pi}{6}$ et $x = \dfrac{11\pi}{6}$ (cas $k = 1$ de la première famille).

$$
S = \left\{ \frac{\pi}{2}\,;\,\frac{7\pi}{6}\,;\,\frac{11\pi}{6} \right\}
$$
:::

## Ce qu’il faut retenir

- $\cos x = \cos a \iff x = \pm a + 2k\pi$ ; $\sin x = \sin a \iff x = a + 2k\pi$ ou $x = \pi - a + 2k\pi$ ; $\tan x = \tan a \iff x = a + k\pi$.
- Périodes : $2\pi$ pour cosinus et sinus, $\pi$ pour la tangente ; toujours écrire $k \in \mathbb{Z}$.
- Sur un intervalle : solution générale puis **choix de $k$** ; l’ensemble final doit être donné dans les accolades.
- Inéquations : isoler, lire l’arc sur le **cercle trigonométrique**, généraliser par la période, intersecter avec l’intervalle imposé.
- $|\sin x| \leq 1$ et $|\cos x| \leq 1$ : hors de ces bornes, **pas de solution**.
- Avant de conclure : vérifier une ou deux solutions dans l’équation de départ (contrôle rapide).
