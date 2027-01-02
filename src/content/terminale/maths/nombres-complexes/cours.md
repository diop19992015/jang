---
titre: Nombres complexes
accroche: Forme algébrique et conjugué · Module, argument, forme trigonométrique · Moivre, racines n-ièmes, équations du second degré
series: S2, S4, S5
ordre: 43
duree: 45
demo: false
statut: publie
objectifs:
  - Forme algébrique et conjugué
  - Module, argument, forme trigonométrique
  - Moivre, racines n-ièmes, équations du second degré
partie: Algèbre et géométrie
source: https://samacours.com/programmes/terminale/mathematiques
---

:::remarque À quoi ça sert au BAC ?
Ce chapitre **cumule** tout le programme de nombres complexes : la forme algébrique et le conjugué, le module, l'argument et la forme trigonométrique, la formule de Moivre, les racines $n$-ièmes et les équations du second degré dans $\mathbb{C}$. Au BAC, les complexes reviennent régulièrement, en question courte (module, conjugué, argument) comme en exercice complet (résolution d'équation, calcul de puissance, géométrie).
:::

## Forme algébrique et conjugué

:::definition Forme algébrique
L'unité imaginaire $i$ vérifie $i^2 = -1$. Tout complexe $z$ s'écrit de manière **unique**
$$
z = x + i\,y, \qquad x, y \in \mathbb{R},
$$
où $x = \operatorname{Re}(z)$ est la **partie réelle** et $y = \operatorname{Im}(z)$ la **partie imaginaire** — toutes deux des réels.
:::

:::definition Conjugué
Le **conjugué** de $z = x + iy$ est $\overline{z} = x - iy$ : c'est le symétrique de $z$ par rapport à l'axe des réels.
:::

:::formule Propriétés du conjugué
$$
\overline{\overline{z}} = z, \qquad z + \overline{z} = 2\operatorname{Re}(z), \qquad z - \overline{z} = 2i\operatorname{Im}(z),
$$
$$
\overline{z_1 + z_2} = \overline{z_1} + \overline{z_2}, \qquad \overline{z_1 z_2} = \overline{z_1}\,\overline{z_2}, \qquad \overline{\left(\frac{z_1}{z_2}\right)} = \frac{\overline{z_1}}{\overline{z_2}}.
$$

- $z \in \mathbb{R} \iff \overline{z} = z$ ;
- $z$ purement imaginaire $\iff \overline{z} = -z$.
:::

:::exemple Égalité et conjugué
Résoudre dans $\mathbb{C}$ l'équation $z + 2\overline{z} = 3 + i$.

En posant $z = x + iy$ (donc $\overline{z} = x - iy$), on a $z + 2\overline{z} = (x + 2x) + i(y - 2y) = 3x - iy$. L'égalité des complexes donne $3x = 3$ et $-y = 1$, soit $x = 1$ et $y = -1$ :
$$
z = 1 - i.
$$
:::

## Module

:::definition Module
Le **module** de $z = x + iy$ est le réel positif
$$
|z| = \sqrt{x^2 + y^2},
$$
distance de $z$ à l'origine dans le plan complexe.
:::

:::formule Identité et propriétés
$$
z\,\overline{z} = |z|^2 = x^2 + y^2, \qquad |z_1 z_2| = |z_1|\,|z_2|, \qquad \left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|},
$$
$$
|\overline{z}| = |z|, \qquad |z_1 + z_2| \leq |z_1| + |z_2| \ \text{(inégalité triangulaire)}.
$$

La division de complexes s'effectue en multipliant numérateur et dénominateur par le conjugué du dénominateur : $\dfrac{z_1}{z_2} = \dfrac{z_1\,\overline{z_2}}{|z_2|^2}$.
:::

:::exemple Calcul de module
Pour $z = -3 + 4i$ : $|z| = \sqrt{9 + 16} = 5$ et $z\overline{z} = (-3+4i)(-3-4i) = 9 + 16 = 25 = 5^2$.

De plus $\left|\dfrac{1+i}{2}\right| = \dfrac{|1+i|}{2} = \dfrac{\sqrt{2}}{2}$.
:::

## Argument et forme trigonométrique

:::definition Argument
Pour $z \neq 0$ écrit $z = x + iy$ avec $r = |z|$, un **argument** de $z$ est tout réel $\theta$ tel que
$$
\cos\theta = \frac{x}{r}, \qquad \sin\theta = \frac{y}{r}.
$$
L'**argument principal** $\operatorname{Arg}(z)$ est la valeur prise dans l'intervalle $]\!-\pi\,;\,\pi]$ ; tous les arguments sont $\operatorname{Arg}(z) + 2k\pi$ avec $k \in \mathbb{Z}$.
:::

:::formule Forme trigonométrique et exponentielle
Pour $z \neq 0$, avec $r = |z|$ et $\theta$ un argument de $z$ :
$$
z = r(\cos\theta + i\sin\theta) \qquad \text{(forme trigonométrique)},
$$
$$
z = r\,e^{i\theta}, \qquad e^{i\theta} = \cos\theta + i\sin\theta \qquad \text{(forme exponentielle)}.
$$
:::

:::methode Calculer $\operatorname{Arg}(z)$
1. Calculer $r = |z|$ et $\cos\theta = \dfrac{x}{r}$, $\sin\theta = \dfrac{y}{r}$.
2. Repérer le quadrant du point $(x\,;\,y)$.
3. Choisir l'angle correspondant dans $]\!-\pi\,;\,\pi]$.

Exemples : $\operatorname{Arg}(1+i) = \dfrac{\pi}{4}$ ; $\operatorname{Arg}(-1+i) = \dfrac{3\pi}{4}$ ; $\operatorname{Arg}(-1-i) = -\dfrac{3\pi}{4}$ (et **pas** $+\dfrac{5\pi}{4}$, qui est hors intervalle).
:::

:::formule Propriétés de l'argument (modulo $2\pi$)
$$
\arg(z_1 z_2) = \arg z_1 + \arg z_2, \qquad \arg\left(\frac{z_1}{z_2}\right) = \arg z_1 - \arg z_2, \qquad \arg(z^n) = n\,\arg z, \qquad \arg(\overline{z}) = -\arg z.
$$

Pour un réel $\lambda > 0$, $\arg(\lambda z) = \arg z$ ; pour $\lambda < 0$, $\arg(\lambda z) = \arg z + \pi$.
:::

:::erreur Les pièges classiques
- La partie imaginaire de $z = 3 + 5i$ vaut $5$, **pas** $5i$.
- $\operatorname{Arg}(z)$ doit toujours être dans $]\!-\pi\,;\,\pi]$.
- Affixe de $\vec{AB}$ : $z_B - z_A$ (arrivée **moins** départ).
:::

## Formule de Moivre et puissances

:::formule Formule de Moivre
Pour tout réel $\theta$ et tout entier relatif $n$ :
$$
\big(\cos\theta + i\sin\theta\big)^n = \cos(n\theta) + i\sin(n\theta), \qquad \big(r\,e^{i\theta}\big)^n = r^n\,e^{in\theta}.
$$
:::

:::exemple Puissance d'un complexe
Soit $z = -1 + i\sqrt{3}$. Module : $r = \sqrt{1 + 3} = 2$ ; le point $(-1\,;\,\sqrt{3})$ est dans le deuxième quadrant avec $\cos\theta = -\dfrac{1}{2}$, $\sin\theta = \dfrac{\sqrt{3}}{2}$, donc $\theta = \dfrac{2\pi}{3}$ et $z = 2\,e^{i2\pi/3}$.

Alors
$$
z^3 = 2^3\,e^{i2\pi} = 8.
$$

Contrôle par le calcul direct : $z^2 = (-1+i\sqrt{3})^2 = 1 - 2i\sqrt{3} - 3 = -2 - 2i\sqrt{3}$, puis
$$
z^3 = z^2 \cdot z = (-2 - 2i\sqrt{3})(-1 + i\sqrt{3}) = 2 - 2i\sqrt{3} + 2i\sqrt{3} - 2i^2 \cdot 3 = 2 + 6 = 8.
$$
La forme exponentielle a rendu le calcul immédiat.
:::

:::formule Formules d'Euler
$$
\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}, \qquad \sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}.
$$

Avec la formule de Moivre, elles servent à **linéariser** (exemple : $\cos^2\theta = \dfrac{1 + \cos 2\theta}{2}$) et à exprimer $\cos n\theta$ et $\sin n\theta$ en fonction de $\cos\theta$ et $\sin\theta$ (exemple : $\cos 2\theta = \cos^2\theta - \sin^2\theta$, $\sin 2\theta = 2\sin\theta\cos\theta$).
:::

## Racines $n$-ièmes

:::formule Solutions de $z^n = z_0$ ($z_0 \neq 0$)
Écrivons $z_0 = r\,e^{i\theta}$. Les $n$ solutions sont
$$
u_k = r^{1/n}\,e^{i(\theta + 2k\pi)/n}, \qquad k = 0, 1, \dots, n-1.
$$

Elles ont **même module** $r^{1/n}$ et leurs arguments forment une progression arithmétique de raison $\dfrac{2\pi}{n}$ : géométriquement, ce sont les sommets d'un **polygone régulier** inscrit dans le cercle de rayon $r^{1/n}$.
:::

:::exemple Racines quatrièmes de $16$
Résoudre $z^4 = 16$. Ici $r = 16$, $\theta = 0$, donc module $16^{1/4} = 2$ et arguments $\dfrac{0 + 2k\pi}{4} = \dfrac{k\pi}{2}$ :
- $k = 0$ : $u_0 = 2$ ;
- $k = 1$ : $u_1 = 2e^{i\pi/2} = 2i$ ;
- $k = 2$ : $u_2 = 2e^{i\pi} = -2$ ;
- $k = 3$ : $u_3 = 2e^{i3\pi/2} = -2i$.

Les quatre solutions $2$, $2i$, $-2$, $-2i$ sont les sommets d'un carré.
:::

:::erreur Ne jamais s'arrêter à la première racine
Une équation $z^n = a$ ($a \neq 0$) admet **exactement $n$ solutions** dans $\mathbb{C}$. Oublier de faire varier $k$ de $0$ à $n-1$ fait perdre la moitié des points.
:::

## Équations du second degré dans $\mathbb{C}$

:::formule Formule générale
Pour $a \neq 0$, l'équation $az^2 + bz + c = 0$ admet toujours deux solutions dans $\mathbb{C}$ (confondues si $\Delta = 0$) :
$$
z = \frac{-b \pm \sqrt{\Delta}}{2a}, \qquad \Delta = b^2 - 4ac.
$$
:::

:::formule Discriminant négatif, coefficients réels
Si $a$, $b$, $c \in \mathbb{R}$ et $\Delta < 0$, les deux solutions sont **conjuguées** :
$$
z = \frac{-b \pm i\sqrt{-\Delta}}{2a}.
$$
:::

:::exemple Résolution avec $\Delta < 0$
Résoudre $z^2 + 2z + 5 = 0$.

$\Delta = 4 - 20 = -16 < 0$, donc
$$
z = \frac{-2 \pm i\sqrt{16}}{2} = \frac{-2 \pm 4i}{2} = -1 \pm 2i.
$$

Vérification pour $z = -1 + 2i$ : $z^2 = 1 - 4i - 4 = -3 - 4i$, donc $z^2 + 2z + 5 = -3 - 4i - 2 + 4i + 5 = 0$ ✓.
:::

:::methode Racines carrées d'un complexe (cas où $\Delta$ n'est pas réel)
Si $\Delta = a + ib$ n'est pas réel, on cherche $\delta = x + iy$ tel que $\delta^2 = \Delta$, puis $z = \dfrac{-b \pm \delta}{2a}$ (avec les coefficients de l'équation). Le système à résoudre est :

$$
\begin{cases}
x^2 - y^2 = \operatorname{Re}(\Delta) & (\text{parties réelles}) \\
x^2 + y^2 = |\Delta| & (\text{modules}) \\
2xy = \operatorname{Im}(\Delta) & (\text{parties imaginaires, pour le signe})
\end{cases}
$$

Exemple : $z^2 + z + 1 - i = 0$. On a $\Delta = 1 - 4(1 - i) = -3 + 4i$, de module $5$. Alors $x^2 - y^2 = -3$ et $x^2 + y^2 = 5$ donnent $x^2 = 1$ et $y^2 = 4$ ; comme $2xy = 4 > 0$, $x$ et $y$ sont de même signe : $\delta = 1 + 2i$ (ou son opposé). Les solutions sont

$$
z_1 = \frac{-1 + 1 + 2i}{2} = i, \qquad z_2 = \frac{-1 - 1 - 2i}{2} = -1 - i .
$$
:::

:::remarque Dans $\mathbb{C}$, pas d'équation sans solution
Un trinôme du second degré à coefficients réels admet toujours deux solutions dans $\mathbb{C}$ : si $\Delta < 0$, ce sont deux racines non réelles conjuguées. C'est un point souvent noté en question courte : « Résoudre dans $\mathbb{C}$ » change la réponse par rapport à « Résoudre dans $\mathbb{R}$ ».
:::

## Ce qu'il faut retenir

- $z = x + iy$ avec $i^2 = -1$ ; $\operatorname{Re}(z)$ et $\operatorname{Im}(z)$ sont des **réels**.
- $\overline{z} = x - iy$ ; $z\overline{z} = |z|^2$ ; $z$ réel $\iff \overline{z} = z$ ; division = multiplication par le conjugué.
- $|z| = \sqrt{x^2 + y^2}$ ; $|z_1z_2| = |z_1||z_2|$ ; $|z_1+z_2| \leq |z_1|+|z_2|$.
- $\operatorname{Arg}(z) \in \,]\!-\pi\,;\,\pi]$ ; $z = r(\cos\theta + i\sin\theta) = r\,e^{i\theta}$.
- Arguments : $\arg(z_1z_2) = \arg z_1 + \arg z_2$ et $\arg(z^n) = n\arg z$ (modulo $2\pi$).
- Moivre : $(re^{i\theta})^n = r^n e^{in\theta}$ — la clé des puissances.
- $z^n = a$ : exactement $n$ solutions, mêmes modules, arguments en progression de raison $\dfrac{2\pi}{n}$.
- $\Delta < 0$ avec coefficients réels : $z = \dfrac{-b \pm i\sqrt{-\Delta}}{2a}$ (deux solutions conjuguées) ; $\Delta$ non réel : chercher $\delta$ avec $\delta^2 = \Delta$, puis $z = \dfrac{-b \pm \delta}{2a}$.
- Formules d'Euler : $\cos\theta = \dfrac{e^{i\theta} + e^{-i\theta}}{2}$, $\sin\theta = \dfrac{e^{i\theta} - e^{-i\theta}}{2i}$.
