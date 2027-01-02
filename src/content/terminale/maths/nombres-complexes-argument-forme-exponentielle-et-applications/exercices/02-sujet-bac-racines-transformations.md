---
titre: Sujet type BAC — Racines, trinôme et transformations du plan
difficulte: 3
type: bac
indices:
  - Mets z₀ = 1 + i√3 sous forme exponentielle avant d'utiliser la formule de Moivre.
  - Pour z³ = −8, écris −8 = 8 e^{iπ} puis fais varier k de 0 à 2.
  - Dans z ↦ az + b, Arg(a) est l'angle de rotation, |a| le rapport d'homothétie et b le vecteur de translation.
---

## Énoncé

On considère le complexe $z_0 = 1 + i\sqrt{3}$.

**Partie A — Forme exponentielle, puissances et racines**

1. Déterminer le module et un argument de $z_0$, puis écrire $z_0$ sous forme exponentielle.
2. Calculer $z_0^3$ à l'aide de la formule de Moivre.
3. Résoudre dans $\mathbb{C}$ l'équation $z^3 = -8$.

**Partie B — Équation du second degré**

4. Résoudre dans $\mathbb{C}$ l'équation $z^2 - 4z + 13 = 0$.

**Partie C — Transformations du plan**

5. On considère la transformation $f$ définie par $f(z) = iz + (1+i)$. Déterminer la nature de $f$ et ses éléments caractéristiques, puis l'affixe du point image de $A$ d'affixe $z_A = 1$.

6. Soit $\mathcal{C}$ le lieu des points $M$ d'affixe $z$ vérifiant $|z - (1+i)| = 2$. Déterminer l'équation du lieu $\mathcal{C}'$ des images des points de $\mathcal{C}$ par la transformation $g$ définie par $g(z) = -z + 4$.

## Solution

**Partie A**

**1.** Le module de $z_0$ est

$$
|z_0| = \sqrt{1^2 + (\sqrt{3})^2} = \sqrt{1+3} = 2.
$$

Un argument $\theta$ vérifie $\cos\theta = \dfrac{1}{2}$ et $\sin\theta = \dfrac{\sqrt{3}}{2}$ : le point $(1\,;\,\sqrt{3})$ est dans le premier quadrant, donc $\theta = \dfrac{\pi}{3}$ convient et $\operatorname{Arg}(z_0) = \dfrac{\pi}{3}$ (bien dans $]\!-\pi\,;\,\pi]$). Ainsi

$$
z_0 = 2\,e^{i\pi/3}.
$$

**2.** Par la formule de Moivre, les puissances élèvent le module au rang $3$ et multiplient l'argument par $3$ :

$$
z_0^3 = 2^3\,e^{i \cdot 3 \cdot \pi/3} = 8\,e^{i\pi} = 8(\cos\pi + i\sin\pi) = -8.
$$

**3.** L'équation $z^3 = -8$ s'écrit $z^3 = 8\,e^{i\pi}$. Les trois racines ont pour module $8^{1/3} = 2$ et pour arguments $\dfrac{\pi + 2k\pi}{3}$ avec $k = 0, 1, 2$ :

- $k = 0$ : $u_0 = 2\,e^{i\pi/3} = 2\left(\dfrac{1}{2} + i\dfrac{\sqrt{3}}{2}\right) = 1 + i\sqrt{3}$ (c'est $z_0$, cohérent avec la question 2) ;
- $k = 1$ : $u_1 = 2\,e^{i\pi} = -2$ ;
- $k = 2$ : $u_2 = 2\,e^{i5\pi/3} = 2\left(\dfrac{1}{2} - i\dfrac{\sqrt{3}}{2}\right) = 1 - i\sqrt{3}$.

Les trois solutions sont donc $z = 1+i\sqrt{3}$, $z = -2$ et $z = 1-i\sqrt{3}$.

**Partie B**

**4.** Le trinôme $z^2 - 4z + 13$ a des coefficients réels, de discriminant

$$
\Delta = 16 - 4 \times 13 = 16 - 52 = -36 < 0.
$$

Les deux solutions sont conjuguées :

$$
z = \frac{4 \pm i\sqrt{36}}{2} = \frac{4 \pm 6i}{2} = 2 \pm 3i.
$$

Vérification pour $z = 2+3i$ : $z^2 = 4 + 12i - 9 = -5 + 12i$, donc

$$
z^2 - 4z + 13 = -5 + 12i - 8 - 12i + 13 = 0. \checkmark
$$

Les solutions sont $z = 2+3i$ et $z = 2-3i$.

**Partie C**

**5.** On écrit $a = i = e^{i\pi/2}$ (module $1$, argument $\dfrac{\pi}{2}$) et $b = 1+i$. La transformation $f(z) = az+b$ se décompose en :

1. une **rotation d'angle $\dfrac{\pi}{2}$ autour de l'origine** (car $|a| = 1$, il n'y a pas d'homothétie : le rapport est $1$) ;
2. une **translation du vecteur d'affixe $b = 1+i$**.

Comme $a \neq 1$, $f$ a un unique point fixe, d'affixe $\omega = \dfrac{b}{1 - a} = \dfrac{1+i}{1-i} = \dfrac{(1+i)^2}{2} = i$. Donc $f$ est la **rotation de centre $\Omega(0\,;\,1)$ et d'angle $\dfrac{\pi}{2}$** : $f(z) - i = i(z - i)$.

Image de $A$ :

$$
f(1) = i \times 1 + (1+i) = 1 + 2i.
$$

L'image de $A$ est donc le point $A'$ de coordonnées $(1\,;\,2)$. Contrôle : $\Omega A = |1 - i| = \sqrt{2}$ et $\Omega A' = |1 + 2i - i| = |1 + i| = \sqrt{2}$.

**6.** $\mathcal{C}$ est le cercle de centre $C$ d'affixe $z_C = 1+i$ et de rayon $2$. La transformation $g(z) = -z + 4$ s'écrit $g(z) = a z + b$ avec $a = -1 = e^{i\pi}$ et $b = 4$ : c'est la composée de la symétrie centrale de centre $O$ et d'une translation. Son point fixe a pour affixe $\dfrac{4}{1 - (-1)} = 2$ : $g$ est la **symétrie centrale de centre $\Omega'(2\,;\,0)$**.

Une symétrie centrale est une isométrie : elle transforme un cercle en un cercle de **même rayon**, de centre l'image du centre.

Centre image : $g(z_C) = -(1+i) + 4 = 3 - i$.

Le lieu $\mathcal{C}'$ est donc le cercle de centre $C'(3\,;\,-1)$ et de rayon $2$ :

$$
|z - (3-i)| = 2.
$$

Vérification directe : si $w = g(z)$, alors $z = 4 - w$ et l'équation $|z - (1+i)| = 2$ devient $|4 - w - 1 - i| = 2$, c'est-à-dire $|w - (3-i)| = 2$. $\checkmark$

:::remarque Barème indicatif (10 points)
Partie A : 4 points ($1{,}5 + 1 + 1{,}5$). Partie B : 2 points. Partie C : 4 points ($2 + 2$).
:::
