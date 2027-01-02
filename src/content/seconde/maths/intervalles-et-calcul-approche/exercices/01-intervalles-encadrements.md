---
titre: Intervalles et encadrements
difficulte: 1
type: entrainement
indices:
  - Centre = moyenne des bornes, rayon = moitié de la longueur.
  - Pour encadrer une racine, cherche deux carrés parfaits voisins.
  - La racine carrée est croissante : elle conserve les inégalités.
---

## Énoncé

**1.** Pour chaque intervalle, donner le centre, le rayon et réécrire sous la forme $[c-r\,;c+r]$ :

a) $I=[2\,;10]$

b) $J=[-3\,;5]$

c) $K=[0{,}4\,;1{,}6]$

**2.** Écrire sous forme d’ensemble avec valeur absolue les intervalles du point 1.

**3.** Encadrer les nombres suivants par deux entiers consécutifs :

a) $\sqrt{30}$ ; b) $\sqrt{60}$ ; c) $\sqrt{200}$

**4.** Affiner l’encadrement de $\sqrt{10}$ à une décimale près (on pourra utiliser $3{,}1^2=9{,}61$ et $3{,}2^2=10{,}24$).

**5.** Donner les encadrements de $\sqrt{7}$ et $\sqrt{8}$, puis en déduire un encadrement de $\sqrt{7}+\sqrt{8}$.

**6.** Un nombre réel $x$ vérifie $|x-5|\leq 3$. Déterminer l’intervalle auquel appartient $x$.

## Solution

**1.** a) $I=[2\,;10]$ :

$$
\text{centre}=\frac{2+10}{2}=6, \qquad \text{rayon}=\frac{10-2}{2}=4.
$$

Donc $I=[6-4\,;6+4]$.

b) $J=[-3\,;5]$ :

$$
\text{centre}=\frac{-3+5}{2}=1, \qquad \text{rayon}=\frac{5-(-3)}{2}=4.
$$

Donc $J=[1-4\,;1+4]$.

c) $K=[0{,}4\,;1{,}6]$ :

$$
\text{centre}=\frac{0{,}4+1{,}6}{2}=1, \qquad \text{rayon}=\frac{1{,}6-0{,}4}{2}=0{,}6.
$$

Donc $K=[1-0{,}6\,;1+0{,}6]$.

**2.** L’ensemble des $x$ tels que $|x-c|\leq r$ :

a) $I=\{x\,;\,|x-6|\leq4\}$

b) $J=\{x\,;\,|x-1|\leq4\}$

c) $K=\{x\,;\,|x-1|\leq0{,}6\}$

Vérification pour a) : $|x-6|\leq4 \iff -4\leq x-6\leq4 \iff 2\leq x\leq10$. ✔

**3.** On cherche les carrés parfaits voisins :

a) $25<30<36$, donc $\sqrt{25}<\sqrt{30}<\sqrt{36}$, soit :

$$
5<\sqrt{30}<6.
$$

b) $49<60<64$, donc :

$$
7<\sqrt{60}<8.
$$

c) $196<200<224$… plus précisément $14^2=196$ et $15^2=225$, donc $196<200<225$, soit :

$$
14<\sqrt{200}<15.
$$

**4.** On a $9{,}61<10<10{,}24$, donc en prenant les racines (fonction croissante) :

$$
3{,}1<\sqrt{10}<3{,}2.
$$

L’encadrement à une décimale près est donc $3{,}1<\sqrt{10}<3{,}2$, et une valeur approchée est $\sqrt{10}\approx3{,}1$ ou $3{,}2$ selon l’arrondi (au plus proche : $3{,}2$ car $10$ est plus proche de $10{,}24$ que de $9{,}61$… en fait $\sqrt{10}\approx3{,}16$, donc au plus proche : $3{,}2$).

**5.** $4<7<9$ donne $2<\sqrt{7}<3$ ; $4<8<9$ donne également $2<\sqrt{8}<3$. En additionnant les inégalités :

$$
4<\sqrt{7}+\sqrt{8}<6.
$$

En affinant : $2{,}6^2=6{,}76<7<7{,}29=2{,}7^2$ donc $2{,}6<\sqrt{7}<2{,}7$ ; $2{,}8^2=7{,}84<8<8{,}41=2{,}9^2$ donc $2{,}8<\sqrt{8}<2{,}9$. D’où :

$$
5{,}4<\sqrt{7}+\sqrt{8}<5{,}6.
$$

**6.** $|x-5|\leq3$ s’écrit $-3\leq x-5\leq3$, donc en ajoutant $5$ partout :

$$
2\leq x\leq8.
$$

L’intervalle est $I=[2\,;8]$, de centre $5$ et rayon $3$ — on retrouve bien la forme $|x-5|\leq3$.
