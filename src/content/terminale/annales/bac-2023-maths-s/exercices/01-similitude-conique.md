---
titre: Sujet type BAC — Similitude et conique transformée dans le plan complexe (d'après BAC 2023)
difficulte: 3
type: bac
annee: 2023
indices:
  - Écris f(z) = αz + β et résous le système à deux équations pour trouver α puis β.
  - Dans une ellipse, repère d'abord la plus grande des deux dénominateurs : c'est a².
  - Pour (Γ), exprime x et y en fonction des coordonnées transformées et porte-les dans l'équation de l'ellipse.
---

## Énoncé

**Sujet type BAC — Exercice 1 (04 points).**

Dans le plan complexe rapporté à un repère orthonormé direct $(O\,;\,\vec{u}\,,\,\vec{v})$ d'unité graphique 1 cm, on considère les points $A$, $B$, $C$ et $D$ d'affixes respectives :
$$
Z_A = 2, \qquad Z_B = 2 + 2i\sqrt{3}, \qquad Z_C = \frac{1}{2} + \frac{i\sqrt{3}}{2}, \qquad Z_D = 8.
$$

1. Soit f la similitude plane directe qui transforme A en C et D en B.
   a. Déterminer les éléments géométriques caractéristiques de f. **(0,5 pt)**
   b. Déterminer l'image $(C')$ du cercle $(C)$ de centre D et de rayon 4 par f. **(0,25 pt)**
2. On considère la courbe $(\mathcal{E})$ d'équation :
$$
x^{2} + 4y^{2} = 16
$$
   a. Déterminer la nature et les éléments caractéristiques (excentricité, axes, directrices, foyers et sommets) de $(\mathcal{E})$. **(0,75 pt)**
   b. Déterminer l'équation de la tangente $(T)$ à $(\mathcal{E})$ au point $E(2\,;\,\sqrt{3})$. **(0,25 pt)**
   c. Tracer soigneusement $(\mathcal{E})$ et $(T)$. **(0,5 pt)**
3. On considère la courbe $(\Gamma)$ d'équation :
$$
13x^{2} + 7y^{2} + 6xy\sqrt{3} - 256 = 0
$$
   a. Montrer que $(\Gamma)$ est l'image réciproque de $(\mathcal{E})$ par f. **(0,75 pt)**
   b. En déduire que $(\Gamma)$ est une conique dont on déterminera la nature et les éléments caractéristiques (excentricité, axes, directrices, foyers et sommets). **(0,75 pt)**
   c. Tracer soigneusement $(\Gamma)$ sur la même figure que $(\mathcal{E})$. **(0,25 pt)**

## Solution

**1.a.** f est une similitude directe : $f(z) = \alpha z + \beta$ avec $\alpha = k\,e^{i\theta}$ et $k > 0$.

$$
f(Z_A) = Z_C \;\Longrightarrow\; 2\alpha + \beta = \frac{1 + i\sqrt{3}}{2}
$$

$$
f(Z_D) = Z_B \;\Longrightarrow\; 8\alpha + \beta = 2 + 2i\sqrt{3}
$$

En retranchant la première équation de la seconde :
$$
6\alpha = \left(2 + 2i\sqrt{3}\right) - \frac{1 + i\sqrt{3}}{2} = \frac{4 + 4i\sqrt{3} - 1 - i\sqrt{3}}{2} = \frac{3 + 3i\sqrt{3}}{2}
$$

$$
\alpha = \frac{3 + 3i\sqrt{3}}{12} = \frac{1 + i\sqrt{3}}{4}
$$

Puis $\beta = \dfrac{1 + i\sqrt{3}}{2} - 2\alpha = \dfrac{1 + i\sqrt{3}}{2} - \dfrac{1 + i\sqrt{3}}{2} = 0$.

Comme $|1 + i\sqrt{3}| = 2$ :
$$
\alpha = \frac{2\,e^{i\pi/3}}{4} = \frac{1}{2}\,e^{i\pi/3}
$$

Donc $f(z) = \dfrac{1 + i\sqrt{3}}{4}\,z$ et les éléments caractéristiques de f sont :

$$
\boxed{\text{Centre } O(0\,;\,0),\quad \text{rapport } k = \frac{1}{2},\quad \text{angle } \theta = +\frac{\pi}{3}\ (60°)}
$$

*c'est-à-dire la rotation d'axe O et d'angle $+\dfrac{\pi}{3}$, combinée à l'homothétie de centre O et de rapport $\dfrac{1}{2}$.*

**1.b.** L'image d'un cercle par une similitude est un cercle :

- de centre l'image du centre D : $f(D) = Z_B$ ;
- de rayon $4 \times k = 4 \times \dfrac{1}{2} = 2$.

$$
\boxed{(C') \text{ est le cercle de centre } Z_B(2\,;\,2\sqrt{3}) \text{ et de rayon } 2}
$$

**2.a.** En divisant par 16 :
$$
\frac{x^{2}}{16} + \frac{y^{2}}{4} = 1
$$

C'est une **ellipse** de centre O, de grand axe **l'axe $Ox$** (car $16 > 4$) :

| Élément | Valeur |
| --- | --- |
| Demi-grand axe (sur $Ox$) | $a = \sqrt{16} = 4$ |
| Demi-petit axe (sur $Oy$) | $b = \sqrt{4} = 2$ |
| Demi-focale | $c = \sqrt{a^2 - b^2} = \sqrt{16 - 4} = 2\sqrt{3}$ |
| Excentricité | $e = \dfrac{c}{a} = \dfrac{2\sqrt{3}}{4} = \dfrac{\sqrt{3}}{2}$ |
| Axes | axe focal $Ox$, axe indirect $Oy$ |
| Foyers | $F(-2\sqrt{3}\,;\,0)$ et $F'(2\sqrt{3}\,;\,0)$ |
| Directrices | $x = \pm\dfrac{a}{e} = \pm\dfrac{4}{\sqrt{3}/2} = \pm\dfrac{8\sqrt{3}}{3}$ |
| Sommets | $(\pm 4\,;\,0)$ et $(0\,;\,\pm 2)$ |

**2.b.** Vérification : $2^2 + 4 \times (\sqrt{3})^2 = 4 + 12 = 16$ ✓ — le point $E(2\,;\,\sqrt{3})$ appartient bien à $(\mathcal{E})$.

L'équation de la tangente en $E(x_E\,;\,y_E)$ à l'ellipse $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$ est $\dfrac{x_E x}{a^2} + \dfrac{y_E y}{b^2} = 1$ :

$$
\frac{2x}{16} + \frac{\sqrt{3}\,y}{4} = 1 \;\Longrightarrow\; \frac{x}{8} + \frac{\sqrt{3}\,y}{4} = 1 \;\Longrightarrow\; \boxed{x + 2\sqrt{3}\,y = 8}
$$

soit $(T) : y = -\dfrac{1}{2\sqrt{3}}x + \dfrac{4}{\sqrt{3}}$, de coefficient directeur $-\dfrac{\sqrt{3}}{6} \approx -0{,}29$.

**2.c. Tracé (0,5 pt).** Ellipse de centre O, de sommets $(\pm 4\,;\,0)$ et $(0\,;\,\pm 2)$, de foyers $(\pm 2\sqrt{3}\,;\,0) \approx (\pm 3{,}46\,;\,0)$ ; droite $(T)$ passant par $E(2\,;\,\sqrt{3}) \approx (2\,;\,1{,}73)$, presque horizontale, tangente à l'ellipse en ce point.

**3.a.** Soit $M(x\,;\,y)$ un point d'affixe $z = x + iy$ et $M'(x'\,;\,y') = f(M)$ d'affixe $z' = \alpha z$ avec $\alpha = \dfrac{1 + i\sqrt{3}}{4}$ :

$$
z' = \left(\frac{1}{4} + \frac{i\sqrt{3}}{4}\right)(x + iy) = \left(\frac{x - y\sqrt{3}}{4}\right) + i\left(\frac{x\sqrt{3} + y}{4}\right)
$$

$$
x' = \frac{x - y\sqrt{3}}{4}, \qquad y' = \frac{x\sqrt{3} + y}{4}
$$

$M$ appartient à $(\Gamma)$ si et seulement si $f(M) \in (\mathcal{E})$, c'est-à-dire $x'^2 + 4y'^2 = 16$ :

$$
\frac{(x - y\sqrt{3})^2}{16} + 4 \cdot \frac{(x\sqrt{3} + y)^2}{16} = 16
$$

En multipliant par 16 :
$$
\left(x^2 - 2\sqrt{3}xy + 3y^2\right) + 4\left(3x^2 + 2\sqrt{3}xy + y^2\right) = 256
$$

$$
x^2 - 2\sqrt{3}xy + 3y^2 + 12x^2 + 8\sqrt{3}xy + 4y^2 = 256
$$

$$
\boxed{13x^2 + 7y^2 + 6\sqrt{3}\,xy = 256 \quad\text{c'est-à-dire}\quad 13x^2 + 7y^2 + 6xy\sqrt{3} - 256 = 0}
$$

C'est exactement l'équation de $(\Gamma)$ : donc $(\Gamma) = f^{-1}\big((\mathcal{E})\big)$, **l'image réciproque de $(\mathcal{E})$ par f**. $\blacksquare$

**3.b.** f étant une similitude directe de centre O, de rapport $\dfrac{1}{2}$ et d'angle $+\dfrac{\pi}{3}$, son image réciproque $f^{-1}$ est une similitude directe de centre O, de rapport $2$ et d'angle $-\dfrac{\pi}{3}$.

$(\Gamma) = f^{-1}\big((\mathcal{E})\big)$ est donc l'image de $(\mathcal{E})$ par cette similitude : c'est une **ellipse**, de même excentricité, dont on multiplie toutes les longueurs par 2 et qu'on tourne de $-\dfrac{\pi}{3}$.

- **Centre** : $O$.
- **Axes** : le grand axe de $(\mathcal{E})$ (l'axe $Ox$) est transformé en la droite faisant un angle de $-60°$ avec $Ox$, soit $\boxed{y = -\sqrt{3}\,x}$ ; l'axe indirect devient la droite perpendiculaire passant par O (angle $+30°$).
- **Demi-grand axe** : $a' = 2a = 8$ ; **demi-petit axe** : $b' = 2b = 4$ ; **demi-focale** : $c' = 2c = 4\sqrt{3}$.
- **Excentricité** : $e' = \dfrac{c'}{a'} = \dfrac{4\sqrt{3}}{8} = \boxed{\dfrac{\sqrt{3}}{2}}$ (invariante par similitude).
- **Foyers** : images de $(\pm 2\sqrt{3}\,;\,0)$ :
$$
\pm\, 2\sqrt{3} \times 2\left(\cos(-60°)\,;\,\sin(-60°)\right) = \pm\, 4\sqrt{3}\left(\frac{1}{2}\,;\,-\frac{\sqrt{3}}{2}\right) = \pm\,(2\sqrt{3}\,;\,-6)
$$
$$
\boxed{F_1(-2\sqrt{3}\,;\,6) \quad\text{et}\quad F_2(2\sqrt{3}\,;\,-6)}
$$
- **Sommets** : sur le grand axe,
$$
\pm\, 8\left(\cos(-60°)\,;\,\sin(-60°)\right) = \pm\,(4\,;\,-4\sqrt{3})
$$
sur le petit axe (angle $+30°$) :
$$
\pm\, 4\left(\cos 30°\,;\,\sin 30°\right) = \pm\,(2\sqrt{3}\,;\,2)
$$
$$
\boxed{(4\,;\,-4\sqrt{3}),\ (-4\,;\,4\sqrt{3}),\ (2\sqrt{3}\,;\,2),\ (-2\sqrt{3}\,;\,-2)}
$$
- **Directrices** : droites perpendiculaires au grand axe, à distance $\dfrac{a'}{e'} = \dfrac{8}{\sqrt{3}/2} = \dfrac{16\sqrt{3}}{3}$ du centre. Elles ont pour normale $\left(\dfrac{1}{2}\,;\,-\dfrac{\sqrt{3}}{2}\right)$ et passent par les points $\pm\,\dfrac{16}{\sqrt{3}}\left(\dfrac{1}{2}\,;\,-\dfrac{\sqrt{3}}{2}\right) = \pm\left(\dfrac{8}{\sqrt{3}}\,;\,-8\right)$ :
$$
\frac{1}{2}x - \frac{\sqrt{3}}{2}y = \pm\frac{16}{\sqrt{3}} \quad\text{soit}\quad \boxed{x - \sqrt{3}\,y = \pm\frac{32\sqrt{3}}{3}}
$$

*Contrôle* : la distance du foyer $F_2(2\sqrt{3}\,;\,-6)$ à la droite $x - \sqrt{3}y = \frac{32\sqrt{3}}{3}$ vaut $\left|2\sqrt{3} + 6\sqrt{3} - \frac{32\sqrt{3}}{3}\right| \div 2 = \left|\frac{24\sqrt{3} - 32\sqrt{3}}{3}\right| \div 2 = \frac{4\sqrt{3}}{3} = \frac{a'}{e'} - c'$ ✓.

**3.c. Tracé (0,25 pt).** Sur la même figure : ellipse de centre O, de grand axe le long de la droite $y = -\sqrt{3}x$, de sommets $(4\,;\,-4\sqrt{3})$ et $(-4\,;\,4\sqrt{3})$ ; elle est **2 fois plus grande** que $(\mathcal{E})$ et tournée de $-60°$.

> **Point de vigilance** — le cœur de l'exercice tient en trois gestes : (1) écrire $f(z) = \alpha z + \beta$ et résoudre le système ; (2) lire le rapport et l'argument de $\alpha$ ; (3) pour la conique transformée, **remplacer $(x'\,;\,y')$ par leurs expressions en $(x\,;\,y)$** dans l'équation de départ. Vérifie toujours ton résultat sur un point connu (un sommet, par exemple) : $(4\,;\,-4\sqrt{3})$ donné bien $13\times16 + 7\times48 + 6\sqrt{3}\times 4 \times (-4\sqrt{3}) = 208 + 336 - 288 = 256$ ✓.
