---
titre: Forme exponentielle, puissances et transformations
difficulte: 1
type: entrainement
indices:
  - Écris d'abord chaque complexe sous la forme r e^(iθ) avec r = |z| et θ = Arg(z).
  - En exponentielle, un produit devient r₁r₂ e^{i(θ₁+θ₂)} et une puissance rⁿ e^{inθ}.
  - Pour zⁿ = a, fais varier k de 0 à n−1 : il y a toujours n solutions.
---

## Énoncé

**Partie A — Forme exponentielle et calculs**

1. Écrire sous forme exponentielle les complexes $z_1 = -1+i$ et $z_2 = -1-i$.
2. Calculer le produit $z_1 z_2$ en utilisant les formes exponentielles, puis vérifier le résultat en développant.
3. Calculer $(1+i)^8$ à l'aide de la forme exponentielle.

**Partie B — Équation du second degré**

4. Résoudre dans $\mathbb{C}$ l'équation $z^2 + 4z + 13 = 0$.

**Partie C — Racines et transformation**

5. Résoudre dans $\mathbb{C}$ l'équation $z^3 = -8$.
6. Déterminer l'affixe du point image de $z_0 = 1+i$ par la transformation $f$ définie par $f(z) = e^{i\pi/2}\,z + 2$, et préciser ce qu'est $f$ géométriquement.

## Solution

**Partie A**

**1.** Pour $z_1 = -1+i$ : module $r_1 = \sqrt{1+1} = \sqrt{2}$, et $\cos\theta = -\dfrac{1}{\sqrt{2}} = -\dfrac{\sqrt{2}}{2}$, $\sin\theta = \dfrac{\sqrt{2}}{2}$, avec le point $(-1\,;\,1)$ dans le deuxième quadrant, donc $\operatorname{Arg}(z_1) = \dfrac{3\pi}{4}$. Ainsi

$$
z_1 = \sqrt{2}\,e^{i3\pi/4}.
$$

De même, $z_2 = -1-i$ a pour module $\sqrt{2}$ et, le point $(-1\,;\,-1)$ étant dans le troisième quadrant, $\operatorname{Arg}(z_2) = -\dfrac{3\pi}{4}$ :

$$
z_2 = \sqrt{2}\,e^{-i3\pi/4}.
$$

**2.** En forme exponentielle, les modules se multiplient et les arguments s'additionnent :

$$
z_1 z_2 = \sqrt{2} \times \sqrt{2}\; e^{i(3\pi/4 - 3\pi/4)} = 2\,e^{i0} = 2.
$$

Vérification en développant :

$$
(-1+i)(-1-i) = 1 + i - i - i^2 = 1 + 1 = 2. \checkmark
$$

Le résultat est bien le même : $z_1 z_2 = 2$ est un réel positif, ce qui se devinait puisque $z_2 = \overline{z_1}$ et que $z\overline{z} = |z|^2 = 2$.

**3.** On écrit $1+i = \sqrt{2}\,e^{i\pi/4}$. Par la formule de Moivre :

$$
(1+i)^8 = \big(\sqrt{2}\big)^8\,e^{i \cdot 8 \cdot \pi/4} = 2^4\,e^{i2\pi} = 16 \times 1 = 16.
$$

(Contrôle : $(1+i)^2 = 2i$, donc $(1+i)^4 = (2i)^2 = -4$ et $(1+i)^8 = (-4)^2 = 16$.)

**Partie B**

**4.** Le discriminant du trinôme $z^2+4z+13$ (coefficients réels) vaut

$$
\Delta = 16 - 4 \times 13 = 16 - 52 = -36 < 0.
$$

Les deux solutions sont conjuguées :

$$
z = \frac{-4 \pm i\sqrt{36}}{2} = \frac{-4 \pm 6i}{2} = -2 \pm 3i.
$$

Vérification pour $z = -2+3i$ : $z^2 = 4 - 12i - 9 = -5 - 12i$, donc $z^2 + 4z + 13 = -5 - 12i - 8 + 12i + 13 = 0$. $\checkmark$

**Partie C**

**5.** On écrit $-8 = 8\,e^{i\pi}$ (module $8$, argument $\pi$). Les trois racines cubiques ont pour module $8^{1/3} = 2$ et pour arguments $\dfrac{\pi + 2k\pi}{3}$ avec $k = 0, 1, 2$ :

- $k = 0$ : $u_0 = 2\,e^{i\pi/3} = 2\left(\dfrac{1}{2} + i\dfrac{\sqrt{3}}{2}\right) = 1 + i\sqrt{3}$ ;
- $k = 1$ : $u_1 = 2\,e^{i\pi} = -2$ ;
- $k = 2$ : $u_2 = 2\,e^{i5\pi/3} = 2\left(\dfrac{1}{2} - i\dfrac{\sqrt{3}}{2}\right) = 1 - i\sqrt{3}$.

L'équation $z^3 = -8$ admet donc les trois solutions $z = -2$, $z = 1+i\sqrt{3}$ et $z = 1-i\sqrt{3}$.

**6.** On a $e^{i\pi/2} = \cos\dfrac{\pi}{2} + i\sin\dfrac{\pi}{2} = i$, donc $f(z) = iz + 2$ :

$$
f(z_0) = i(1+i) + 2 = i + i^2 + 2 = i - 1 + 2 = 1 + i.
$$

L'image de $z_0 = 1+i$ a pour affixe $1+i$ : ce point est un point **fixe** de $f$, puisque $f(z_0) = z_0$.

Géométriquement, $f$ est la composée de la **rotation d'angle $\dfrac{\pi}{2}$ autour de $O$** (car $|i| = 1$, il n'y a pas d'homothétie) et de la **translation de vecteur d'affixe $2$**. Comme $a = i \neq 1$, c'est une **rotation** d'angle $\dfrac{\pi}{2}$ dont le centre est le point fixe $\omega = \dfrac{2}{1 - i} = \dfrac{2(1+i)}{2} = 1 + i$ : on retrouve que $z_0 = 1 + i$ est invariant.

:::remarque Lire une transformation $z \mapsto az + b$
Le module de $a$ donne le rapport ($|i| = 1$ : aucune dilatation), l'argument de $a$ donne l'angle ($\operatorname{Arg}(i) = \dfrac{\pi}{2}$), et, si $a \neq 1$, le centre est le point fixe d'affixe $\dfrac{b}{1-a}$.
:::
