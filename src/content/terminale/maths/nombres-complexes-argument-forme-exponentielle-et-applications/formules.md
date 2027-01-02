## Argument

:::formule Définition
Pour $z = x + iy \neq 0$ avec $r = |z|$ :

$$
\cos\theta = \frac{x}{r}, \qquad \sin\theta = \frac{y}{r}, \qquad \operatorname{Arg}(z) \in \,]\!-\pi\,;\,\pi]
$$

Tous les arguments de $z$ sont $\operatorname{Arg}(z) + 2k\pi$ avec $k \in \mathbb{Z}$.
:::

:::formule Propriétés (modulo $2\pi$)
$$
\arg(z_1 z_2) = \arg z_1 + \arg z_2, \qquad \arg\left(\frac{z_1}{z_2}\right) = \arg z_1 - \arg z_2
$$

$$
\arg(z^n) = n\,\arg z, \qquad \arg(\overline{z}) = -\arg z
$$
:::

:::remarque Valeurs remarquables
| $z$ | $1$ | $i$ | $-1$ | $-i$ | $1+i$ | $1-i$ | $-1+i$ | $-1-i$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $\operatorname{Arg}(z)$ | $0$ | $\frac{\pi}{2}$ | $\pi$ | $-\frac{\pi}{2}$ | $\frac{\pi}{4}$ | $-\frac{\pi}{4}$ | $\frac{3\pi}{4}$ | $-\frac{3\pi}{4}$ |
:::

## Formes trigonométrique et exponentielle

:::formule Passage à l'exponentielle
$$
z = r(\cos\theta + i\sin\theta) = r\,e^{i\theta}, \qquad e^{i\theta} = \cos\theta + i\sin\theta
$$
:::

:::formule Produits et quotients
$$
r_1 e^{i\theta_1} \times r_2 e^{i\theta_2} = r_1 r_2\, e^{i(\theta_1+\theta_2)}, \qquad \frac{r_1 e^{i\theta_1}}{r_2 e^{i\theta_2}} = \frac{r_1}{r_2}\, e^{i(\theta_1-\theta_2)}
$$
:::

:::formule Cas remarquables
$$
e^{i\pi} = -1, \qquad e^{i\pi/2} = i, \qquad e^{i2\pi} = 1
$$
:::

## Puissances — formule de Moivre

:::formule Formule de Moivre
$$
\big(r\,e^{i\theta}\big)^n = r^n\,e^{in\theta}
$$

$$
\big(\cos\theta + i\sin\theta\big)^n = \cos(n\theta) + i\sin(n\theta)
$$
:::

:::formule Puissance d'un module pur
$(\rho e^{i\varphi})^n = \rho^n e^{in\varphi}$ ; en particulier $i^4 = 1$, donc les puissances de $i$ sont $i$, $-1$, $-i$, $1$ cycliquement.
:::

## Racines $n$-ièmes

:::formule Solutions de $z^n = z_0 = r\,e^{i\theta}$
$$
u_k = r^{1/n}\,e^{i(\theta + 2k\pi)/n}, \qquad k = 0,\,1,\,\dots,\,n-1
$$
:::

:::remarque Géométrie des racines
Les $n$ racines ont le même module $r^{1/n}$ et leurs arguments sont en progression arithmétique de raison $\dfrac{2\pi}{n}$ : ce sont les sommets d'un **polygone régulier** à $n$ côtés inscrit dans le cercle de rayon $r^{1/n}$.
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

:::remarque Toujours deux solutions
Dans $\mathbb{C}$, toute équation du second degré admet exactement deux solutions (confondues si $\Delta = 0$). Un trinôme à coefficients réels à discriminant négatif n'a **aucune** solution réelle, mais deux solutions complexes conjuguées.
:::

## Transformations du plan

:::formule $z \mapsto az + b$
Avec $a = \rho\,e^{i\varphi}$ ($\rho = |a|$, $\varphi = \operatorname{Arg}(a)$) :

- $z \mapsto e^{i\varphi}z$ : rotation d'angle $\varphi$ autour de $O$ ;
- $z \mapsto \rho z$ : homothétie de centre $O$, rapport $\rho$ ;
- $z \mapsto z + b$ : translation du vecteur d'affixe $b$.

Composition des trois : **similitude directe**. Si $a \neq 1$, son centre a pour affixe $\omega = \dfrac{b}{1-a}$ et $f(z) - \omega = a(z - \omega)$ : rapport $|a|$, angle $\operatorname{Arg}(a)$.
:::

:::formule Cas particuliers
$$
z \mapsto -z \text{ (symétrie centrale)}, \qquad z \mapsto \overline{z} \text{ (symétrie par rapport à } \mathbb{R}\text{)}
$$
:::

## À mémoriser absolument

- $\operatorname{Arg}(z) \in \,]\!-\pi\,;\,\pi]$ toujours.
- Multiplication $=$ modules multipliés + arguments **additionnés**.
- $(re^{i\theta})^n = r^ne^{in\theta}$ : calculs de puissances immédiats.
- $z^n = a$ admet $n$ solutions : ne jamais s'arrêter à la première.
- $\Delta < 0$ avec coefficients réels $= 2$ racines conjuguées dans $\mathbb{C}$.
- Dans $z \mapsto az+b$ ($a \neq 1$) : centre $\dfrac{b}{1-a}$, rapport $|a|$, angle $\operatorname{Arg}(a)$ ; pour $a = 1$, translation de vecteur $b$.
