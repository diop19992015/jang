---
titre: Sujet type BAC — Intervalles et calcul approché
difficulte: 3
type: bac
indices:
  - Encadre chaque radical par des carrés parfaits avant de calculer.
  - Propage les inégalités en respectant le sens des opérations.
  - Pour la dichotomie, vérifie le changement de signe aux bornes.
---

## Énoncé

**Partie A — Intervalles et centre-rayon**

1. Déterminer le centre et le rayon de l’intervalle $I=[-2\,;14]$, puis écrire $I$ sous la forme $[c-r\,;c+r]$ et sous forme d’ensemble avec valeur absolue.

2. Un nombre $x$ vérifie $|x-3|<5$. Écrire l’intervalle des valeurs possibles de $x$.

**Partie B — Encadrements**

3. Encadrer $\sqrt{40}$ par deux entiers consécutifs.

4. On donne $6{,}3<\sqrt{40}<6{,}4$.
   a) Encadrer $\sqrt{40}+3$ puis en déduire une valeur approchée à une décimale près.
   b) Encadrer $2\sqrt{40}$.

5. Un terrain carré a une surface de $40$ m². Encadrer sa longueur de côté entre deux valeurs approchées à une décimale près, puis conclure sur la longueur du câble nécessaire pour l’encercler (périmètre).

**Partie C — Dichotomie**

6. On considère $f(x)=x^2-3$.
   a) Calculer $f(1)$ et $f(2)$, puis conclure sur l’existence d’une solution de $f(x)=0$ dans $[1\,;2]$.
   b) Calculer $f(1{,}5)$ et déterminer l’intervalle $[a\,;b]$ contenant la solution après la première itération.
   c) Calculer le milieu du nouvel intervalle et donner l’intervalle après la seconde itération.

## Solution

**Partie A**

**1.** Centre et rayon de $I=[-2\,;14]$ :

$$
c=\frac{-2+14}{2}=6, \qquad r=\frac{14-(-2)}{2}=8.
$$

Donc $I=[6-8\,;6+8]$, et sous forme d’ensemble :

$$
I=\{x\,;\,|x-6|\leq8\}.
$$

Vérification : $|x-6|\leq8 \iff -8\leq x-6\leq8 \iff -2\leq x\leq14$. ✔

**2.** $|x-3|<5$ s’écrit $-5<x-3<5$, donc en ajoutant $3$ :

$$
-2<x<8.
$$

L’intervalle est $]-2\,;8[$ (bornes ouvertes, car l’inégalité est stricte).

**Partie B**

**3.** $36<40<49$, donc $\sqrt{36}<\sqrt{40}<\sqrt{49}$, soit :

$$
6<\sqrt{40}<7.
$$

**4.** a) En ajoutant $3$ aux trois termes de $6{,}3<\sqrt{40}<6{,}4$ :

$$
9{,}3<\sqrt{40}+3<9{,}4.
$$

Une valeur approchée à une décimale près est donc $\sqrt{40}+3\approx9{,}3$ ou $9{,}4$ (au plus proche : $9{,}4$, car $\sqrt{40}\approx6{,}32$).

b) En multipliant par $2$ (nombre positif, le sens est conservé) :

$$
12{,}6<2\sqrt{40}<12{,}8.
$$

**5.** Le côté du carré vaut $\sqrt{40}$ m, donc d’après l’encadrement donné :

$$
6{,}3<\sqrt{40}<6{,}4.
$$

Le côté est compris entre **6,3 m et 6,4 m**. Le périmètre $P=4\times\sqrt{40}$ vérifie :

$$
4\times6{,}3<P<4\times6{,}4 \iff 25{,}2\text{ m}<P<25{,}6\text{ m}.
$$

Il faut donc prévoir environ **25,4 m de câble** (au plus proche), en prévoyant une petite marge.

**Partie C**

**6.** a) 

$$
f(1)=1-3=-2<0, \qquad f(2)=4-3=1>0.
$$

$f$ est continue et $f(1)\times f(2)=-2<0$ : les signes sont opposés, donc il existe **au moins une solution** de $f(x)=0$ dans $[1\,;2]$ (théorème des valeurs intermédiaires).

b) Milieu de $[1\,;2]$ :

$$
m=\frac{1+2}{2}=1{,}5, \qquad f(1{,}5)=2{,}25-3=-0{,}75<0.
$$

Or $f(1)=-2<0$ et $f(1{,}5)<0$ : mêmes signes. En revanche $f(1{,}5)<0<f(2)$ : signes opposés entre $1{,}5$ et $2$. La solution est donc dans :

$$
[1{,}5\,;2].
$$

c) Milieu du nouvel intervalle :

$$
m'=\frac{1{,}5+2}{2}=1{,}75, \qquad f(1{,}75)=3{,}0625-3=0{,}0625>0.
$$

Comme $f(1{,}5)=-0{,}75<0$ et $f(1{,}75)>0$, les signes sont opposés sur $[1{,}5\,;1{,}75]$ : la solution est dans :

$$
[1{,}5\,;1{,}75].
$$

L’intervalle a été divisé par 2 à chaque itération : la précision est maintenant $0{,}25$ sur $[1\,;2]$, et on peut continuer jusqu’à la précision demandée (par exemple 7 itérations pour $0{,}01$ près).

:::remarque Ce que le correcteur attend
- Centre et rayon avec formules et vérification (1 point).
- Encadrement par des carrés parfaits (1 point).
- Propagation des inégalités avec le sens des opérations (1,5 points).
- Application au périmètre avec conclusion en mètres (1,5 points).
- Dichotomie : signes aux bornes, puis choix de l’intervalle à chaque étape (1,5 points).
:::
