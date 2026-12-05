---
titre: Forme algébrique, module, argument et Moivre
difficulte: 1
type: entrainement
indices:
  - Pour diviser deux complexes, multiplie numérateur et dénominateur par le conjugué du dénominateur.
  - Pour Arg(z), calcule d'abord r = |z| puis repère le quadrant du point (x ; y).
  - En forme exponentielle, une puissance élève le module au rang n et multiplie l'argument par n.
---

## Énoncé

**Partie A — Forme algébrique et module**

1. Écrire sous forme algébrique :
   - $(3 + 2i)(2 - i)$ ;
   - $\dfrac{2}{1 + i}$ ;
   - $\dfrac{1 + i}{i}$.

2. Soit $z = 2 - 2i\sqrt{3}$.
   - Calculer $|z|$ et vérifier la relation $z\,\overline{z} = |z|^2$ ;
   - Déterminer l'argument principal $\operatorname{Arg}(z)$, puis écrire $z$ sous forme trigonométrique.

3. Déterminer la valeur de $w = \dfrac{1 + i}{1 - i}$, puis montrer que $w$ est purement imaginaire.

**Partie B — Puissances et équations**

4. Calculer $(1 + i\sqrt{3})^6$ en utilisant la forme exponentielle.

5. Résoudre dans $\mathbb{C}$ l'équation $z^2 - 6z + 25 = 0$.

6. Résoudre dans $\mathbb{C}$ l'équation $z^3 = 1 + i\sqrt{3}$.

## Solution

**Partie A**

**1.** On développe puis on utilise $i^2 = -1$ :

$$
(3 + 2i)(2 - i) = 6 - 3i + 4i - 2i^2 = 6 + i + 2 = 8 + i.
$$

Pour la division, on multiplie par le conjugué du dénominateur $1+i$, qui est $1-i$ :

$$
\frac{2}{1+i} = \frac{2(1-i)}{(1+i)(1-i)} = \frac{2(1-i)}{1+1} = \frac{2(1-i)}{2} = 1 - i.
$$

Enfin, pour $\dfrac{1+i}{i}$, on multiplie par $\overline{i} = -i$ :

$$
\frac{1+i}{i} = \frac{(1+i)(-i)}{i(-i)} = \frac{-i - i^2}{-i^2} = \frac{-i + 1}{1} = 1 - i.
$$

**2.** Module :

$$
|z| = \sqrt{2^2 + (-2\sqrt{3})^2} = \sqrt{4 + 12} = \sqrt{16} = 4.
$$

Vérification avec le conjugué $\overline{z} = 2 + 2i\sqrt{3}$ :

$$
z\,\overline{z} = (2 - 2i\sqrt{3})(2 + 2i\sqrt{3}) = 4 + 4i\sqrt{3} - 4i\sqrt{3} - 4i^2 \cdot 3 = 4 + 12 = 16 = 4^2 = |z|^2.
$$

Argument : $\cos\theta = \dfrac{x}{r} = \dfrac{2}{4} = \dfrac{1}{2}$ et $\sin\theta = \dfrac{y}{r} = \dfrac{-2\sqrt{3}}{4} = -\dfrac{\sqrt{3}}{2}$. Le point $(2\,;\,-2\sqrt{3})$ est dans le **quatrième quadrant**, donc

$$
\operatorname{Arg}(z) = -\frac{\pi}{3} \quad \text{(bien dans } ]\!-\pi\,;\,\pi]\text{)}.
$$

Forme trigonométrique :

$$
z = 4\left(\cos\left(-\frac{\pi}{3}\right) + i\sin\left(-\frac{\pi}{3}\right)\right).
$$

**3.** On multiplie numérateur et dénominateur par le conjugué du dénominateur :

$$
w = \frac{1+i}{1-i} = \frac{(1+i)(1+i)}{(1-i)(1+i)} = \frac{1 + 2i + i^2}{1 + 1} = \frac{1 + 2i - 1}{2} = \frac{2i}{2} = i.
$$

La partie réelle de $w$ est nulle : $w = i$ est **purement imaginaire**, donc $w$ **n'est pas un réel** (on a d'ailleurs $\overline{w} = -i \neq w$).

**Partie B**

**4.** Module et argument de $1 + i\sqrt{3}$ : $r = \sqrt{1 + 3} = 2$, $\cos\theta = \dfrac{1}{2}$, $\sin\theta = \dfrac{\sqrt{3}}{2}$ avec le point dans le premier quadrant, donc $\theta = \dfrac{\pi}{3}$ et $1 + i\sqrt{3} = 2\,e^{i\pi/3}$.

Par la formule de Moivre :

$$
(1 + i\sqrt{3})^6 = 2^6\,e^{i \cdot 6 \cdot \pi/3} = 64\,e^{i2\pi} = 64.
$$

(Le résultat est un réel positif, ce qui se devine : l'argument $6 \times \dfrac{\pi}{3} = 2\pi$ est un multiple de $2\pi$.)

**5.** Le trinôme $z^2 - 6z + 25$ a des coefficients réels, de discriminant

$$
\Delta = 36 - 100 = -64 < 0.
$$

Les deux solutions sont conjuguées :

$$
z = \frac{6 \pm i\sqrt{64}}{2} = \frac{6 \pm 8i}{2} = 3 \pm 4i.
$$

Vérification pour $z = 3 + 4i$ : $z^2 = (3+4i)^2 = 9 + 24i + 16i^2 = -7 + 24i$, donc

$$
z^2 - 6z + 25 = (-7 + 24i) - 6(3 + 4i) + 25 = -7 + 24i - 18 - 24i + 25 = 0. \checkmark
$$

Les solutions sont $z = 3 + 4i$ et $z = 3 - 4i$.

**6.** On écrit $1 + i\sqrt{3} = 2\,e^{i\pi/3}$ (module $2$, argument $\dfrac{\pi}{3}$, cf. question 4). Les trois racines cubiques ont pour module $2^{1/3}$ et pour arguments $\dfrac{\pi/3 + 2k\pi}{3}$ avec $k = 0, 1, 2$ :

- $k = 0$ : $u_0 = 2^{1/3}\,e^{i\pi/9}$ ;
- $k = 1$ : $u_1 = 2^{1/3}\,e^{i(\pi/3 + 2\pi)/3} = 2^{1/3}\,e^{i7\pi/9}$ ;
- $k = 2$ : $u_2 = 2^{1/3}\,e^{i(\pi/3 + 4\pi)/3} = 2^{1/3}\,e^{i13\pi/9}$.

L'équation $z^3 = 1 + i\sqrt{3}$ admet donc les trois solutions ci-dessus, de module commun $2^{1/3} \approx 1{,}26$, dont le premier argument vaut $\dfrac{\pi}{9} = 20°$.
