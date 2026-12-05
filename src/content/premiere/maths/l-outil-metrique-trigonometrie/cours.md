---
titre: "L’outil métrique : trigonométrie"
accroche: Formules d’addition, de duplication, de linéarisation · Équations et inéquations trigonométriques
series: S2, S4, S5
ordre: 48
duree: 45
demo: false
statut: publie
objectifs:
  - Formules d’addition, de duplication, de linéarisation
  - Équations et inéquations trigonométriques
partie: Géométrie
source: https://samacours.com/programmes/premiere/mathematiques
---

:::remarque À quoi ça sert au BAC ?
La trigonométrie est l'un des rares chapitres qui tombe **systématiquement** au BAC, souvent sur 4 à 6 points : résoudre une équation ou une inéquation du premier degré en sinus ou cosinus, factoriser à l'aide d'une formule d'addition, linéariser un carré. Ces questions sont des points « mécaniques » : une fois la méthode acquise, on les traite en quelques lignes et on garantit ses points.
:::

## Rappels : sinus et cosinus de tout angle

:::formule Propriétés fondamentales
Pour tout réel $x$ :
$$
\sin(-x) = -\sin x \qquad \cos(-x) = \cos x \qquad \sin^2 x + \cos^2 x = 1
$$

$$
\sin(\pi - x) = \sin x \qquad \cos(\pi - x) = -\cos x
$$

$$
\sin\left(\frac{\pi}{2} - x\right) = \cos x \qquad \cos\left(\frac{\pi}{2} - x\right) = \sin x
$$

Périodes : $\sin(x + 2\pi) = \sin x$, $\cos(x + 2\pi) = \cos x$, $\tan(x + \pi) = \tan x$.
:::

:::formule Valeurs remarquables
| $x$ | $0$ | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ | $\dfrac{\pi}{2}$ | $\pi$ |
| --- | --- | --- | --- | --- | --- | --- |
| $\sin x$ | $0$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{3}}{2}$ | $1$ | $0$ |
| $\cos x$ | $1$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{1}{2}$ | $0$ | $-1$ |
:::

:::remarque Signes par quadrant
$\sin x > 0$ dans $]0\,;\,\pi[$ (partie haute du cercle) et $\cos x > 0$ dans $]-\dfrac{\pi}{2}\,;\,\dfrac{\pi}{2}[$ (partie droite). Le tableau des valeurs remarquables et ces deux règles suffisent à résoudre la quasi-totalité des équations du BAC.
:::

## Formules d'addition

:::formule Formules d'addition
Pour tous réels $a$ et $b$ :
$$
\sin(a + b) = \sin a \cos b + \cos a \sin b \qquad \sin(a - b) = \sin a \cos b - \cos a \sin b
$$

$$
\cos(a + b) = \cos a \cos b - \sin a \sin b \qquad \cos(a - b) = \cos a \cos b + \sin a \sin b
$$

$$
\tan(a + b) = \frac{\tan a + \tan b}{1 - \tan a \tan b} \qquad \tan(a - b) = \frac{\tan a - \tan b}{1 + \tan a \tan b}
$$
:::

:::formule Cas particuliers utiles
$$
\sin\left(a + \frac{\pi}{2}\right) = \cos a \qquad \cos\left(a + \frac{\pi}{2}\right) = -\sin a
$$

$$
\sin(a + \pi) = -\sin a \qquad \cos(a + \pi) = -\cos a
$$
:::

:::methode Utiliser une formule d'addition
1. Repérer les deux angles connus qui **s'additionnent** (ex. $75° = 45° + 30°$).
2. Écrire la formule correspondante (sinus ou cosinus).
3. Remplacer par les **valeurs remarquables**.
4. Simplifier en mettant au même dénominateur.
:::

:::exemple Calcul de $\cos 75°$
$75° = 45° + 30°$, donc d'après la formule d'addition du cosinus :
$$
\cos 75° = \cos 45° \cos 30° - \sin 45° \sin 30° = \frac{\sqrt{2}}{2} \times \frac{\sqrt{3}}{2} - \frac{\sqrt{2}}{2} \times \frac{1}{2} = \boxed{\frac{\sqrt{6} - \sqrt{2}}{4}}.
$$
:::

:::erreur Les erreurs qui coûtent des points
1. Inverser le signe : $\cos(a+b)$ a un **moins** au milieu, $\sin(a+b)$ un **plus**.
2. Écrire $\sin(a+b) = \sin a + \sin b$ : cette fausse « distributivité » est la plus fréquente.
3. Oublier que $\cos 45° = \sin 45° = \dfrac{\sqrt{2}}{2}$ mais $\cos 30° \neq \cos 60°$.
:::

## Formules de duplication et de linéarisation

:::formule Formules de duplication
$$
\sin(2a) = 2 \sin a \cos a
$$

$$
\cos(2a) = \cos^2 a - \sin^2 a = 2\cos^2 a - 1 = 1 - 2\sin^2 a
$$

$$
\tan(2a) = \frac{2\tan a}{1 - \tan^2 a}
$$
:::

:::formule Linéarisation (carrés $\to$ cosinus double)
$$
\boxed{\sin^2 a = \frac{1 - \cos 2a}{2}} \qquad \boxed{\cos^2 a = \frac{1 + \cos 2a}{2}}
$$

Linéarisation **inverse** (produits $\to$ sommes) :
$$
\sin a \cos b = \frac{\sin(a+b) + \sin(a-b)}{2}, \qquad \cos a \cos b = \frac{\cos(a-b) + \cos(a+b)}{2}
$$

$$
\sin a \sin b = \frac{\cos(a-b) - \cos(a+b)}{2}
$$
:::

:::methode Linéariser un carré
1. Repérer le carré ($\sin^2$ ou $\cos^2$).
2. Remplacer par $\dfrac{1 \mp \cos 2a}{2}$ (le **signe** est $-$ pour le sinus, $+$ pour le cosinus).
3. Simplifier l'expression finale.

*Exemple :* $2\sin^2 x = 2 \times \dfrac{1 - \cos 2x}{2} = 1 - \cos 2x$.
:::

:::exemple Duplication
Soit $a$ tel que $\sin a = \dfrac{3}{5}$ avec $a \in \left]0\,;\,\dfrac{\pi}{2}\right]$. Alors
$$
\cos 2a = 1 - 2\sin^2 a = 1 - 2 \times \frac{9}{25} = 1 - \frac{18}{25} = \boxed{\frac{7}{25}}.
$$

De plus $\cos a = \sqrt{1 - \dfrac{9}{25}} = \dfrac{4}{5}$ (positif car $a$ est aigu), donc $\sin^2\left(\dfrac{a}{2}\right) = \dfrac{1 - \cos a}{2} = \dfrac{1 - 4/5}{2} = \boxed{\dfrac{1}{10}}$.
:::

:::piege Attention aux équivalences
$\cos 2a$ admet **trois** expressions : choisis celle qui utilise la donnée de l'énoncé ($\sin a$ connu $\Rightarrow 1 - 2\sin^2 a$). Et $\sin^2 a = \dfrac{1 - \cos 2a}{2}$, jamais $\dfrac{1 + \cos 2a}{2}$ : c'est le cosinus qui porte le signe $+$.
:::

## Équations trigonométriques

:::formule Familles de solutions
Soit $a$ un réel :

- $\sin x = a$ avec $a \in [-1\,;\,1]$ :
$$
x = \arcsin a + 2k\pi \quad \text{ou} \quad x = \pi - \arcsin a + 2k\pi, \qquad k \in \mathbb{Z}
$$
- $\cos x = a$ avec $a \in [-1\,;\,1]$ :
$$
x = \pm \arccos a + 2k\pi, \qquad k \in \mathbb{Z}
$$
- $\tan x = a$ :
$$
x = \arctan a + k\pi, \qquad k \in \mathbb{Z}
$$

Quand $a$ est une valeur remarquable, on écrit directement les solutions sans passer par $\arcsin$ ou $\arccos$.
:::

:::methode Résoudre une équation trigonométrique
1. **Ramener** l'équation à une seule fonction : $\sin x = a$, $\cos x = a$ ou $\tan x = a$.
2. Vérifier la condition d'existence : pour $\sin$ et $\cos$, il faut $\lvert a \rvert \leq 1$ (sinon : **aucune solution**).
3. Écrire **toutes** les familles de solutions avec $k \in \mathbb{Z}$.
4. Si l'énoncé donne un intervalle, sélectionner les solutions dedans.
:::

:::exemple Résolution sur $[0\,;2\pi[$
Résoudre $\sin x = \dfrac{1}{2}$.

Le réel $\dfrac{1}{2} = \sin\dfrac{\pi}{6}$, donc $x = \dfrac{\pi}{6} + 2k\pi$ ou $x = \pi - \dfrac{\pi}{6} + 2k\pi = \dfrac{5\pi}{6} + 2k\pi$.

Sur $[0\,;2\pi[$ : $\boxed{x = \dfrac{\pi}{6}}$ ou $\boxed{x = \dfrac{5\pi}{6}}$.
:::

:::exemple Équations factorisables
1. $\sin x - \cos x = 0$ : en divisant par $\cos x$ (qui ne s'annule pas sur les solutions), $\tan x = 1$, donc $x = \dfrac{\pi}{4} + k\pi$.

2. $2\cos^2 x + \cos x - 1 = 0$ : posons $X = \cos x$ : $2X^2 + X - 1 = (2X - 1)(X + 1) = 0$, donc $X = \dfrac{1}{2}$ ou $X = -1$, soit $\cos x = \dfrac{1}{2}$ ou $\cos x = -1$. Sur $[0\,;2\pi[$ : $x = \dfrac{\pi}{3}$, $x = \dfrac{5\pi}{3}$ ou $x = \pi$.
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier la **deuxième famille** de solutions du sinus : $\sin x = \dfrac{1}{2}$ n'a pas que $\dfrac{\pi}{6}$.
2. Donner $\pm\arccos a$ pour le sinus : la double solution du cosinus est $\pm$, celle du sinus est $a$ et $\pi - a$.
3. Utiliser $2k\pi$ pour la tangente (sa période est $\pi$).
4. Oublier d'écrire $k \in \mathbb{Z}$ ou de vérifier $\lvert a \rvert \leq 1$.
:::

## Inéquations trigonométriques

:::methode Résoudre une inéquation
1. Résoudre d'abord l'**équation associée** (les bornes de l'intervalle).
2. Déterminer le **signe** de chaque membre sur l'intervalle demandé (tableau de variation ou cercle trigonométrique).
3. Réunir les intervalles où l'inéquation est **vérifiée**.
4. Périodiser par $2k\pi$ (ou $k\pi$ pour la tangente) si l'énoncé demande toutes les solutions.
:::

:::exemple $\cos x \geq \dfrac{1}{2}$ sur $[0\,;2\pi[$
Équation associée : $\cos x = \dfrac{1}{2}$, donc $x = \dfrac{\pi}{3}$ ou $x = \dfrac{5\pi}{3}$.

Le cosinus est décroissant sur $[0\,;\,\pi]$ : $\cos x \geq \dfrac{1}{2}$ dès que $x \leq \dfrac{\pi}{3}$. Il est croissant sur $[\pi\,;\,2\pi]$ : $\cos x \geq \dfrac{1}{2}$ dès que $x \geq \dfrac{5\pi}{3}$.

Sur $[0\,;2\pi[$ : $\boxed{x \in \left[0\,;\,\dfrac{\pi}{3}\right] \cup \left[\dfrac{5\pi}{3}\,;\,2\pi\right[}$.

En général : $x \in \left[-\dfrac{\pi}{3} + 2k\pi\,;\,\dfrac{\pi}{3} + 2k\pi\right]$ pour $k \in \mathbb{Z}$.
:::

:::exemple $\sin x \leq \dfrac{1}{2}$ sur $[0\,;2\pi[$
Bornes : $x = \dfrac{\pi}{6}$ et $x = \dfrac{5\pi}{6}$. Le sinus est positif dans $]0\,;\,\pi[$ et vaut $\dfrac{1}{2}$ aux deux bornes : il dépasse $\dfrac{1}{2}$ **entre** elles.

Sur $[0\,;2\pi[$ : $\boxed{x \in \left[0\,;\,\dfrac{\pi}{6}\right] \cup \left[\dfrac{5\pi}{6}\,;\,2\pi\right[}$ (les bornes sont incluses car l'inéquation est large).
:::

:::piege Intervalles ouverts ou fermés
Le sens de l'inéquation ($<$ ou $\leq$) décide de l'ouverture des intervalles. Une équation résolue à l'arrondi (par exemple $\cos x \geq 0{,}5$) impose de **convertir la valeur** en radians avant de conclure.
:::

## Ce qu'il faut retenir

- $\sin^2 x + \cos^2 x = 1$ ; $\sin(-x) = -\sin x$ ; $\cos(-x) = \cos x$ ; $\sin(\pi - x) = \sin x$.
- Formules d'addition : $\sin(a+b) = \sin a\cos b + \cos a\sin b$ ; $\cos(a+b) = \cos a\cos b - \sin a\sin b$.
- Duplication : $\sin 2a = 2\sin a\cos a$ ; $\cos 2a = 1 - 2\sin^2 a$ (ou $2\cos^2 a - 1$).
- Linéarisation : $\sin^2 a = \dfrac{1 - \cos 2a}{2}$ ; $\cos^2 a = \dfrac{1 + \cos 2a}{2}$.
- $\sin x = a$ : deux familles ($\arcsin a + 2k\pi$ et $\pi - \arcsin a + 2k\pi$) ; $\cos x = a$ : $\pm\arccos a + 2k\pi$ ; $\tan x = a$ : $\arctan a + k\pi$.
- Inéquations : résoudre l'équation associée, étudier le signe, réunir les intervalles, périodiser.
- Vérifier toujours $\lvert a \rvert \leq 1$ et écrire $k \in \mathbb{Z}$.
