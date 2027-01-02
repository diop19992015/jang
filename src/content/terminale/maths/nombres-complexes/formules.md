## Forme algébrique et conjugué

:::formule Définition
$$
z = x + i\,y \qquad i^2 = -1, \qquad \operatorname{Re}(z) = x, \quad \operatorname{Im}(z) = y
$$
:::

:::formule Égalité
$$
x + i\,y = u + i\,v \iff x = u \text{ et } y = v
$$
:::

:::formule Opérations
$$
(x+iy) + (u+iv) = (x+u) + i(y+v)
$$

$$
(x+iy)(u+iv) = (xu - yv) + i(xv + yu)
$$
:::

:::formule Conjugué
$$
\overline{x + i\,y} = x - i\,y, \qquad \overline{\overline{z}} = z, \qquad \overline{z_1 z_2} = \overline{z_1}\,\overline{z_2}
$$

$$
z + \overline{z} = 2\operatorname{Re}(z), \qquad z - \overline{z} = 2i\operatorname{Im}(z)
$$

- $z \in \mathbb{R} \iff \overline{z} = z$ ;
- $z$ purement imaginaire $\iff \overline{z} = -z$.
:::

:::remarque Division d'un complexe
$$
\frac{z_1}{z_2} = \frac{z_1\,\overline{z_2}}{|z_2|^2} \qquad (z_2 \neq 0)
$$

On multiplie numérateur et dénominateur par le conjugué du dénominateur.
:::

## Module

:::formule Définition et identité fondamentale
$$
|z| = \sqrt{x^2 + y^2}, \qquad z\,\overline{z} = |z|^2
$$
:::

:::formule Propriétés multiplicatives
$$
|z_1 z_2| = |z_1|\,|z_2|, \qquad \left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|}, \qquad |\overline{z}| = |z|
$$
:::

:::formule Inégalité triangulaire
$$
|z_1 + z_2| \leq |z_1| + |z_2|
$$
:::

:::remarque Cas particuliers
- $|z| = 0 \iff z = 0$ ;
- $|\lambda z| = |\lambda|\,|z|$ pour tout réel $\lambda$ ;
- $|z_1 - z_2|$ est la **distance** entre les points d'affixes $z_1$ et $z_2$.
:::

## Argument et formes

:::formule Argument
Pour $z = x + iy \neq 0$ avec $r = |z|$ :
$$
\cos\theta = \frac{x}{r}, \qquad \sin\theta = \frac{y}{r}, \qquad \operatorname{Arg}(z) \in \,]\!-\pi\,;\,\pi]
$$

Tous les arguments de $z$ : $\operatorname{Arg}(z) + 2k\pi$ avec $k \in \mathbb{Z}$.
:::

:::formule Propriétés (modulo $2\pi$)
$$
\arg(z_1 z_2) = \arg z_1 + \arg z_2, \qquad \arg\left(\frac{z_1}{z_2}\right) = \arg z_1 - \arg z_2
$$

$$
\arg(z^n) = n\,\arg z, \qquad \arg(\overline{z}) = -\arg z
$$
:::

:::formule Formes trigonométrique et exponentielle
$$
z = r(\cos\theta + i\sin\theta) = r\,e^{i\theta}, \qquad e^{i\theta} = \cos\theta + i\sin\theta
$$
:::

:::remarque Valeurs remarquables
| $z$ | $1$ | $i$ | $-1$ | $-i$ | $1+i$ | $-1+i$ | $-1-i$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $\operatorname{Arg}(z)$ | $0$ | $\frac{\pi}{2}$ | $\pi$ | $-\frac{\pi}{2}$ | $\frac{\pi}{4}$ | $\frac{3\pi}{4}$ | $-\frac{3\pi}{4}$ |

$e^{i\pi} = -1$, $e^{i\pi/2} = i$, $e^{i2\pi} = 1$.
:::

## Puissances et racines

:::formule Formule de Moivre
$$
\big(r\,e^{i\theta}\big)^n = r^n\,e^{in\theta}, \qquad \big(\cos\theta + i\sin\theta\big)^n = \cos(n\theta) + i\sin(n\theta)
$$
:::

:::remarque Puissances de $i$
$i^2 = -1$ donc les puissances de $i$ suivent le cycle $i,\ -1,\ -i,\ 1$ : $i^{4k+r} = i^r$.
:::

:::formule Racines $n$-ièmes de $z_0 = r\,e^{i\theta}$
$$
u_k = r^{1/n}\,e^{i(\theta + 2k\pi)/n}, \qquad k = 0,\,1,\,\dots,\,n-1
$$
:::

:::remarque Géométrie des racines
Les $n$ racines ont le même module $r^{1/n}$ et leurs arguments sont en progression arithmétique de raison $\dfrac{2\pi}{n}$ : sommets d'un **polygone régulier** inscrit dans le cercle de rayon $r^{1/n}$.
:::

## Équations du second degré

:::formule Formule générale dans $\mathbb{C}$
$$
az^2 + bz + c = 0 \ (a \neq 0) \iff z = \frac{-b \pm \sqrt{\Delta}}{2a}, \qquad \Delta = b^2 - 4ac
$$
:::

:::formule Discriminant négatif, coefficients réels
$$
\Delta < 0 \implies z = \frac{-b \pm i\sqrt{-\Delta}}{2a} \quad \text{(deux solutions conjuguées)}
$$
:::

:::formule Racine carrée $\delta$ de $\Delta$ ($\delta = x + iy$, $\delta^2 = \Delta$)
$$
x^2 - y^2 = \operatorname{Re}(\Delta), \qquad x^2 + y^2 = |\Delta|, \qquad 2xy = \operatorname{Im}(\Delta), \qquad z = \frac{-b \pm \delta}{2a}
$$
:::

:::formule Formules d'Euler
$$
\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}, \qquad \sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}
$$
:::

:::remarque Toujours deux solutions
Dans $\mathbb{C}$, toute équation du second degré admet exactement deux solutions (confondues si $\Delta = 0$). Un trinôme à coefficients réels à discriminant négatif n'a aucune solution réelle, mais deux solutions complexes conjuguées.
:::

## À mémoriser absolument

- $i^2 = -1$ ; la partie imaginaire de $z$ est un **réel**.
- $z\overline{z} = |z|^2$ : la clé des divisions et des équations avec module.
- $\operatorname{Arg}(z) \in \,]\!-\pi\,;\,\pi]$ toujours.
- Multiplication = modules multipliés + arguments **additionnés**.
- $(re^{i\theta})^n = r^ne^{in\theta}$ : puissances immédiates.
- $z^n = a$ admet $n$ solutions : ne jamais s'arrêter à la première.
- $\Delta < 0$ avec coefficients réels $= 2$ racines conjuguées dans $\mathbb{C}$.
