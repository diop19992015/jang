---
titre: Sujet type BAC — Loterie, transformations du plan et cercle image (d'après BAC 2026)
difficulte: 3
type: bac
annee: 2026
indices:
  - Traduis chaque type de transformation par une condition sur α et β avant de calculer.
  - Avec remise, les deux tirages sont indépendants : les probabilités se multiplient.
  - Pour l'image d'un cercle par z' = az + b, le centre est transformé et le rayon est multiplié par |a|.
---

## Énoncé

**Sujet type BAC — Exercice 2 (5 points).**

Une loterie organisée à Dakar procède de la manière suivante. On tire successivement et **avec remise** deux boules dans une urne $\mathcal{U}$ contenant deux boules marquées 0, trois boules marquées 2 et une boule marquée 4 (six boules au total). Le nombre marqué sur la première boule est noté $\alpha$, celui de la deuxième $\beta$.

À chaque résultat $(\alpha\,;\,\beta)$, on associe l'application $\Psi_{\alpha,\beta}$ du plan complexe muni du repère orthonormé direct $(O\,;\,\vec{e_1},\,\vec{e_2})$ dans lui-même, qui, à tout point $M(z)$ associe le point $M'(z')$ tel que :

$$
z' = \frac{\alpha}{2}\,e^{i\frac{\pi\beta}{6}}\,z + i
$$

#### Partie I : (3 points)

Déterminer la probabilité de chacun des cas suivants. On admet qu'une application constante n'est ni une homothétie, ni une translation, ni une rotation, ni une isométrie.

1. $\Psi_{\alpha,\beta}$ est une **isométrie**. — **0,5 pt**
2. $\Psi_{\alpha,\beta}$ est une **translation**. — **0,5 pt**
3. $\Psi_{\alpha,\beta}$ est une **homothétie**. — **0,5 pt**
4. $\Psi_{\alpha,\beta}$ est une **rotation**. — **0,5 pt**
5. $\Psi_{\alpha,\beta}$ est une **application constante**. — **0,5 pt**
6. On effectue cette épreuve $n$ fois de suite et de manière indépendante. Déterminer la plus petite valeur de $n$ pour être sûr à au moins 95 % d'obtenir au moins une fois une isométrie. — **0,5 pt**

#### Partie II : (2 points)

Soit $S = \Psi_{4,0}$ et soit $(\mathcal{C})$ le cercle de centre $A(4\,;\,0)$ et de rayon 2.

1. Déterminer la nature de $S$, puis son centre et son rapport. — **0,75 pt**
2. Déterminer une équation de $(\mathcal{C}')$, image de $(\mathcal{C})$ par $S$. — **1 pt**
3. Calculer l'aire du disque image de $(\mathcal{C})$. — **0,25 pt**

## Solution

#### Partie I

**Données.** Les tirages sont effectués avec remise dans une urne de 6 boules :

$$
P(\alpha = 0) = \frac{2}{6} = \frac{1}{3}, \qquad P(\alpha = 2) = \frac{3}{6} = \frac{1}{2}, \qquad P(\alpha = 4) = \frac{1}{6}
$$

et les mêmes valeurs pour $\beta$ ; les deux tirages sont indépendants.

L'application s'écrit $z' = az + i$ avec $a = \dfrac{\alpha}{2}e^{i\frac{\pi\beta}{6}}$. Les valeurs possibles de $\beta$ sont $0$, $2$, $4$, donc $\dfrac{\pi\beta}{6} \in \left\{0\,;\,\dfrac{\pi}{3}\,;\,\dfrac{2\pi}{3}\right\}$ : l'exponentielle vaut 1 **si et seulement si** $\beta = 0$.

**1. Isométrie.**

$z' = az + i$ est une isométrie $\Longleftrightarrow |a| = 1 \Longleftrightarrow \left|\dfrac{\alpha}{2}\right| = 1 \Longleftrightarrow \alpha = 2$ (les valeurs possibles de $\alpha$ sont $0$, $2$, $4$). Le facteur $e^{i\frac{\pi\beta}{6}}$ a toujours pour module 1, quelle que soit la valeur de $\beta$.

$$
P(\text{isométrie}) = P(\alpha = 2) = \boxed{\frac{1}{2}}
$$

**2. Translation.**

$z' = az + i$ est une translation $\Longleftrightarrow a = 1 \Longleftrightarrow \alpha = 2$ et $\beta = 0$ :

$$
P(\text{translation}) = \frac{1}{2} \times \frac{1}{3} = \boxed{\frac{1}{6}}
$$

**3. Homothétie.**

$z' = az + i$ est une homothétie $\Longleftrightarrow a$ est réel et non nul, et $a \neq 1$ (le cas $a = 1$ est une translation). Comme $\dfrac{\pi\beta}{6} \in \left\{0\,;\,\dfrac{\pi}{3}\,;\,\dfrac{2\pi}{3}\right\}$, on a $a \in \mathbb{R} \Longleftrightarrow \beta = 0$, auquel cas $a = \dfrac{\alpha}{2}$. Il reste $\alpha = 4$ (le cas $\alpha = 2$ est une translation, le cas $\alpha = 0$ donne une application constante) :

$$
P(\text{homothétie}) = P(\alpha = 4) \times P(\beta = 0) = \frac{1}{6} \times \frac{1}{3} = \boxed{\frac{1}{18}}
$$

**4. Rotation.**

$z' = az + i$ est une rotation $\Longleftrightarrow |a| = 1$ et $a \neq 1$, c'est-à-dire $\alpha = 2$ et $\beta \neq 0$ :

$$
P(\text{rotation}) = \frac{1}{2} \times \frac{2}{3} = \boxed{\frac{1}{3}}
$$

*(Vérification : $P(\text{translation}) + P(\text{rotation}) = \frac{1}{6} + \frac{1}{3} = \frac{1}{2} = P(\text{isométrie})$ ✓)*

**5. Application constante.**

$z'$ ne dépend pas de $z \Longleftrightarrow a = 0 \Longleftrightarrow \alpha = 0$ (alors $z' = i$) :

$$
P(\text{constante}) = P(\alpha = 0) = \boxed{\frac{1}{3}}
$$

**6. Nombre $n$ d'épreuves.**

La probabilité d'obtenir au moins une isométrie en $n$ épreuves indépendantes est :

$$
p_n = 1 - \left(1 - \frac{1}{2}\right)^{n} = 1 - \frac{1}{2^{n}}
$$

On veut $p_n \geqslant 0{,}95$, soit :

$$
\frac{1}{2^{n}} \leqslant 0{,}05 \;\\Longleftrightarrow\\; 2^{n} \geqslant 20 \;\\Longleftrightarrow\\; n \geqslant \frac{\ln 20}{\ln 2} \simeq 4{,}32
$$

La plus petite valeur entière est donc :

$$
\boxed{n = 5}
$$

*(Vérification : $\frac{1}{2^4} = 0{,}0625 > 0{,}05$ et $\frac{1}{2^5} = 0{,}03125 \leqslant 0{,}05$ ✓)*

#### Partie II

**1. Nature de $S$.**

$S = \Psi_{4,0}$, donc $\alpha = 4$ et $\beta = 0$ :

$$
S(z) = \frac{4}{2}e^{i \times 0}\,z + i = 2z + i
$$

$S$ est la composition d'une homothétie de rapport 2 et d'une translation : c'est une **similitude directe**. Pour trouver son centre, on cherche le point fixe $z_0$ :

$$
z_0 = 2z_0 + i \;\\Longrightarrow\\; z_0 = -i
$$

$$
\boxed{S \text{ est l'homothétie de centre } O'(0\,;\,-1) \text{ et de rapport } 2}
$$

*(Vérification : $2(z + i) - 2i + i = 2z + 2i - i = 2z + i$ ✓)*

**2. Équation de $(\mathcal{C}')$.**

L'image d'un cercle par une homothétie de rapport $k$ est un cercle de centre l'image du centre et de rayon $k$ fois le rayon.

- Centre : $S(A) = 2 \times 4 + i = 8 + i$, soit le point $A'(8\,;\,1)$ ;
- rayon : $r' = 2 \times 2 = 4$.

$$
\boxed{(\mathcal{C}') : (x - 8)^{2} + (y - 1)^{2} = 16}
$$

**3. Aire du disque image.**

$$
\mathcal{A} = \pi r'^{2} = \pi \times 16 = \boxed{16\pi \;\text{cm}^2 \simeq 50{,}27 \;\text{cm}^2}
$$
