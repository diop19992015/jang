---
titre: "Nombres complexes : argument, forme exponentielle et applications"
accroche: Argument et notation r e^(iθ) · Formule de Moivre, racines n-ièmes · Équations du second degré dans ℂ · Applications z ↦ az + b en géométrie
series: S1, S3, STIDD
ordre: 17
duree: 45
demo: false
statut: publie
objectifs:
  - Argument et notation r e^(iθ)
  - Formule de Moivre, racines n-ièmes
  - Équations du second degré dans ℂ
  - Applications z ↦ az + b en géométrie
partie: Algèbre
source: https://samacours.com/programmes/terminale/mathematiques
---

:::remarque À quoi ça sert au BAC ?
L'argument et la forme exponentielle sont l'outil qui rend les **produits et puissances** de complexes triviaux : multiplier, c'est multiplier les modules et **additionner les arguments**. Au BAC, on les retrouve dans les calculs de puissances, la résolution de $z^n = a$, les équations du second degré à discriminant négatif, et les **transformations du plan** $z \mapsto az+b$ (rotations et homothéties), qui font souvent la deuxième partie des sujets de géométrie complexe.
:::

## Argument d'un nombre complexe

:::definition Argument
Pour tout complexe non nul $z = r(\cos\theta + i\sin\theta)$, un **argument** de $z$ est tout réel $\theta$ tel que $\cos\theta = \dfrac{x}{r}$ et $\sin\theta = \dfrac{y}{r}$. L'ensemble des arguments est $\operatorname{Arg}(z) + 2k\pi$ ($k \in \mathbb{Z}$).

L'**argument principal** est la valeur $\operatorname{Arg}(z)$ prise dans l'intervalle $]\!-\pi\,;\,\pi]$.

Le nombre complexe nul n'a pas d'argument.
:::

:::methode Calculer $\operatorname{Arg}(z)$
1. Calculer $r = |z|$ et les réels $\cos\theta = \dfrac{x}{r}$, $\sin\theta = \dfrac{y}{r}$.
2. Repérer le quadrant du point $(x\,;\,y)$ pour choisir l'angle dans $]\!-\pi\,;\,\pi]$.
3. Vérifier avec le signe du cosinus et du sinus.

Exemple : $z = 1+i$ donne $r = \sqrt{2}$, $\cos\theta = \sin\theta = \dfrac{\sqrt{2}}{2}$, donc $\operatorname{Arg}(z) = \dfrac{\pi}{4}$.
:::

:::formule Propriétés de l'argument
Pour $z_1, z_2 \neq 0$ :

$$
\arg(z_1 z_2) = \arg(z_1) + \arg(z_2) \quad (\text{mod } 2\pi), \qquad \arg\left(\frac{z_1}{z_2}\right) = \arg(z_1) - \arg(z_2) \quad (\text{mod } 2\pi),
$$

$$
\arg(z^n) = n\,\arg(z) \quad (\text{mod } 2\pi), \qquad \arg(\overline{z}) = -\arg(z) \quad (\text{mod } 2\pi).
$$
:::

:::erreur Attention à l'intervalle
$\operatorname{Arg}(z)$ se lit toujours dans $]\!-\pi\,;\,\pi]$. Pour $z = -1-i$ (troisième quadrant), $\operatorname{Arg}(z) = -\dfrac{3\pi}{4}$ et **pas** $+\dfrac{5\pi}{4}$ : c'est la même direction, mais la valeur principale est celle de $]\!-\pi\,;\,\pi]$.
:::

## Formes trigonométrique et exponentielle

:::formule Formes de $z \neq 0$
Avec $r = |z|$ et $\theta$ un argument de $z$ :

$$
z = r(\cos\theta + i\sin\theta) \qquad \text{(forme trigonométrique)}
$$

$$
z = r\,e^{i\theta} \qquad \text{(forme exponentielle)}
$$

où $e^{i\theta} = \cos\theta + i\sin\theta$ (relation d'Euler).
:::

:::exemple Passer d'une forme à l'autre
- $z = 1+i$ : $r = \sqrt{2}$, $\operatorname{Arg}(z) = \dfrac{\pi}{4}$, donc $z = \sqrt{2}\,e^{i\pi/4}$.
- $z = 2e^{-i\pi/3} = 2\left(\dfrac{1}{2} - i\dfrac{\sqrt{3}}{2}\right) = 1 - i\sqrt{3}$, de module $2$ et d'argument $-\dfrac{\pi}{3}$.
:::

:::methode Écrire un produit sous forme exponentielle
$$
z_1 z_2 = (r_1 e^{i\theta_1})(r_2 e^{i\theta_2}) = r_1 r_2\, e^{i(\theta_1+\theta_2)} : \text{ les modules se multiplient, les arguments s'additionnent}.
$$

Exemple : $(\sqrt{2}e^{i\pi/4})(\sqrt{8}e^{i\pi/4}) = \sqrt{16}\,e^{i\pi/2} = 4i$.
:::

## Formule de Moivre et puissances

:::formule Formule de Moivre
Pour tout réel $\theta$ et tout entier relatif $n$ :

$$
\big(\cos\theta + i\sin\theta\big)^n = \cos(n\theta) + i\sin(n\theta),
$$

soit, en forme exponentielle :

$$
\big(r\,e^{i\theta}\big)^n = r^n\,e^{i n\theta}.
$$
:::

:::exemple Puissance d'un complexe
Soit $z = 1+i = \sqrt{2}\,e^{i\pi/4}$. Alors

$$
z^8 = (\sqrt{2})^8\,e^{i \cdot 8 \cdot \pi/4} = 16\,e^{i2\pi} = 16.
$$

Calcul vérifié autrement : $z^2 = 2i$, $z^4 = (2i)^2 = -4$, $z^8 = 16$.
:::

:::methode Calculer $z^n$ efficacement
1. Écrire $z$ sous forme exponentielle $r\,e^{i\theta}$.
2. Appliquer $(r e^{i\theta})^n = r^n e^{in\theta}$.
3. Si besoin, revenir à la forme algébrique avec $e^{in\theta} = \cos n\theta + i\sin n\theta$.
:::

## Racines $n$-ièmes

:::formule Racines $n$-ièmes
Les $n$ racines $n$-ièmes d'un complexe non nul $z_0 = r\,e^{i\theta}$ sont les $n$ complexes distincts :

$$
u_k = r^{1/n}\,e^{i(\theta + 2k\pi)/n}, \qquad k = 0, 1, \dots, n-1.
$$

Ils ont **même module** $r^{1/n}$ et leurs arguments forment une progression arithmétique de raison $\dfrac{2\pi}{n}$ : ils sont les sommets d'un **polygone régulier** inscrit dans le cercle de rayon $r^{1/n}$.
:::

:::exemple Racines cubiques de $8$
Résoudre $z^3 = 8$. Ici $r = 8$, $\theta = 0$, donc $r^{1/3} = 2$ et

$$
u_k = 2\,e^{i \cdot 2k\pi/3}, \quad k = 0, 1, 2,
$$

soit $u_0 = 2$, $u_1 = 2e^{i2\pi/3} = -1 + i\sqrt{3}$ et $u_2 = 2e^{i4\pi/3} = -1 - i\sqrt{3}$. Les trois solutions sont les sommets d'un triangle équilatéral.
:::

:::erreur Oublier une racine
Une équation $z^n = a$ admet **toujours** $n$ solutions dans $\mathbb{C}$. En écrivant les $n$ racines, pense à faire varier $k$ de $0$ à $n-1$ : se limiter à $k = 0$ fait perdre la moitié des solutions.
:::

## Équations du second degré dans $\mathbb{C}$

:::formule Solutions dans $\mathbb{C}$
Pour $a \neq 0$, l'équation $az^2 + bz + c = 0$ a **toujours** deux solutions dans $\mathbb{C}$ (qui coïncident si $\Delta = 0$), données par $z = \dfrac{-b \pm \delta}{2a}$, où $\delta$ est une racine carrée complexe de $\Delta$ ($\delta^2 = \Delta$). Pour $\Delta > 0$, $\delta = \sqrt{\Delta}$ ; pour $\Delta < 0$, $\delta = i\sqrt{-\Delta}$ ; si $\Delta$ n'est pas réel, on cherche $\delta = x + iy$ avec $x^2 - y^2 = \operatorname{Re}\Delta$, $x^2 + y^2 = |\Delta|$ et $2xy = \operatorname{Im}\Delta$.

Si $a$, $b$, $c$ sont des **réels** et $\Delta < 0$, les deux solutions sont **conjuguées** :

$$
z = \frac{-b \pm i\sqrt{-\Delta}}{2a}.
$$
:::

:::exemple Résolution avec $\Delta < 0$
Résoudre $z^2 - 2z + 5 = 0$.

Discriminant : $\Delta = 4 - 20 = -16 < 0$. Les solutions sont conjuguées :

$$
z = \frac{2 \pm i\sqrt{16}}{2} = \frac{2 \pm 4i}{2} = 1 \pm 2i.
$$

Vérification : $(1+2i)^2 - 2(1+2i) + 5 = 1 + 4i - 4 - 2 - 4i + 5 = 0$ ✓.
:::

:::remarque $\Delta < 0$ : pas d'erreur, un changement d'ensemble
Dans $\mathbb{R}$, $z^2 - 2z + 5 = 0$ n'a pas de solution. Dans $\mathbb{C}$, elle en a deux, conjuguées. C'est toujours le cas pour un trinôme à coefficients **réels** : les solutions non réelles viennent par paires $z$ et $\overline{z}$.
:::

## Applications géométriques : $z \mapsto az + b$

:::formule Interprétation de $z \mapsto az + b$
Écrivons $a = \rho\,e^{i\varphi}$ (avec $\rho = |a| > 0$ et $\varphi = \operatorname{Arg}(a)$). Alors la transformation $z \mapsto az + b$ se décompose en :

1. $z \mapsto e^{i\varphi}z$ : **rotation** d'angle $\varphi$ autour de l'origine ;
2. $z \mapsto \rho z$ : **homothétie** de centre $O$ et de rapport $\rho$ ;
3. $z \mapsto z + b$ : **translation** du vecteur d'affixe $b$.

C'est donc une **similitude directe** : rotation, homothétie et translation composées.
:::

:::formule Centre, rapport et angle
Si $a \neq 1$, la transformation $f : z \mapsto az + b$ a un unique point fixe $\Omega$, d'affixe

$$
\omega = \frac{b}{1 - a} \qquad (\text{solution de } \omega = a\omega + b),
$$

et elle s'écrit $f(z) - \omega = a(z - \omega)$ : c'est la similitude de **centre** $\Omega$, de **rapport** $|a|$ et d'**angle** $\operatorname{Arg}(a)$.

- $|a| = 1$, $a \neq 1$ : **rotation** de centre $\Omega$ et d'angle $\operatorname{Arg}(a)$ ;
- $a$ réel, $a \neq 1$ : **homothétie** de centre $\Omega$ et de rapport $a$ (symétrie centrale de centre $\Omega$ si $a = -1$) ;
- $a = 1$ : **translation** de vecteur d'affixe $b$.
:::

:::formule Cas particuliers
- $z \mapsto e^{i\varphi}z$ : rotation d'angle $\varphi$ autour de $O$.
- $z \mapsto -z$ : symétrie centrale par rapport à $O$ (rotation de $\pi$).
- $z \mapsto \rho z$ : homothétie de centre $O$ et rapport $\rho$.
- $z \mapsto z + b$ : translation du vecteur d'affixe $b$.
- $z \mapsto \overline{z}$ : symétrie par rapport à l'axe des réels (transformation non directe).
:::

:::exemple Image d'un point
Quel est l'image de $z_0 = 1$ par $z \mapsto 2i\,z + (1+i)$ ?

Ici $a = 2i = 2e^{i\pi/2}$ : rotation d'angle $\dfrac{\pi}{2}$ autour de $O$ puis homothétie de rapport $2$, puis translation $1+i$. Le calcul donne

$$
z_1 = 2i \times 1 + 1 + i = 1 + 3i.
$$

Géométriquement : $1$ est tourné de $\dfrac{\pi}{2}$ en $i$, multiplié par $2$ en $2i$, puis translaté en $1+3i$. Cette transformation est la similitude de rapport $2$, d'angle $\dfrac{\pi}{2}$ et de centre d'affixe $\dfrac{1+i}{1 - 2i} = \dfrac{(1+i)(1+2i)}{5} = \dfrac{-1 + 3i}{5}$.
:::

:::methode Repérer une transformation
1. Identifier $a$ et $b$ dans $z \mapsto az+b$.
2. Donner $|a|$ (rapport d'homothétie) et $\operatorname{Arg}(a)$ (angle de rotation).
3. Si $a = 1$ : translation de vecteur d'affixe $b$.
4. Sinon, calculer le centre $\omega = \dfrac{b}{1 - a}$ ; si $|a| = 1$, c'est une rotation de centre $\Omega$ ; si $a$ est réel, une homothétie de centre $\Omega$ ; dans le cas général, une similitude de centre $\Omega$, de rapport $|a|$ et d'angle $\operatorname{Arg}(a)$.
:::

## Ce qu'il faut retenir

- $z \neq 0$ : $r = |z|$ et $\operatorname{Arg}(z) \in \,]\!-\pi\,;\,\pi]$ ; tous les arguments sont $\operatorname{Arg}(z) + 2k\pi$.
- Formes : $z = r(\cos\theta + i\sin\theta) = r\,e^{i\theta}$, avec $e^{i\theta} = \cos\theta + i\sin\theta$.
- Produits et puissances : les modules se multiplient, les arguments s'additionnent — $(r e^{i\theta})^n = r^n e^{in\theta}$ (Moivre).
- $z^n = a$ ($a \neq 0$) : exactement $n$ racines, mêmes modules, arguments en progression de raison $\dfrac{2\pi}{n}$.
- Trinôme du second degré à coefficients réels avec $\Delta < 0$ : deux solutions conjuguées $z = \dfrac{-b \pm i\sqrt{-\Delta}}{2a}$.
- $z \mapsto az+b$ avec $a = \rho e^{i\varphi}$ : une similitude directe ; si $a \neq 1$, de centre $\omega = \dfrac{b}{1-a}$, de rapport $\rho$ et d'angle $\varphi$ ; si $a = 1$, une translation.
