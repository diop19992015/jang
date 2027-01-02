---
titre: Arithmétique
accroche: Diviseurs, nombres premiers, PGCD et PPCM · Théorème de Gauss, identité de Bezout · Systèmes de numération · Congruences
series: S1, S3, STIDD
ordre: 18
duree: 45
demo: false
statut: publie
objectifs:
  - Diviseurs, nombres premiers, PGCD et PPCM
  - Théorème de Gauss, identité de Bezout
  - Systèmes de numération
  - Congruences
partie: Algèbre
source: https://samacours.com/programmes/terminale/mathematiques
---

:::remarque À quoi ça sert au BAC ?
L'arithmétique apparaît chaque année dans une question « courte » : décomposer un nombre en facteurs premiers, calculer un PGCD ou un PPCM, justifier une divisibilité avec le théorème de Gauss ou Bézout, convertir un nombre d'une base à une autre, résoudre une congruence. Ce sont des points **rapides et sûrs** : on ne peut pas les rater quand on connaît les propriétés par cœur.
:::

## Diviseurs et décomposition en facteurs premiers

:::definition Diviseur
Soient $a$ et $b$ deux entiers. On dit que $b$ **divise** $a$, et on note $b \mid a$, s'il existe un entier $k$ tel que $a = b \times k$. On dit aussi que $b$ est un **diviseur** de $a$, ou que $a$ est un **multiple** de $b$.
:::

:::formule Division euclidienne
Soient $a \in \mathbb{Z}$ et $b \in \mathbb{N}^*$. Il existe un **unique** couple d'entiers $(q\,;\,r)$ tel que
$$
a = b\,q + r \qquad \text{avec} \qquad 0 \leq r < b.
$$
$q$ est le **quotient** et $r$ le **reste**. $b$ divise $a$ si et seulement si $r = 0$.

Exemple : $-17 = 5 \times (-4) + 3$, donc le reste de $-17$ par $5$ est $3$ (et non $-2$).
:::

:::exemple Diviseurs de 36
$36 = 1 \times 36 = 2 \times 18 = 3 \times 12 = 4 \times 9 = 6 \times 6$.

Les diviseurs positifs de $36$ sont : $1, 2, 3, 4, 6, 9, 12, 18, 36$. Il y en a $9$.
:::

:::formule Décomposition en facteurs premiers (théorème fondamental)
Tout entier supérieur à $1$ s'écrit de **façon unique** (à l'ordre près) comme produit de facteurs premiers :

$$
n = p_1^{\alpha_1} \times p_2^{\alpha_2} \times \dots \times p_k^{\alpha_k}
$$

où $p_1 < p_2 < \dots < p_k$ sont des nombres premiers et $\alpha_i \geq 1$.
:::

:::methode Décomposer un nombre
1. Diviser par le plus petit facteur premier possible ($2$, puis $3$, puis $5$, $7$…).
2. Recommencer avec le quotient tant qu'il est supérieur à $1$.
3. Écrire le résultat en puissances.

Exemple : $360 = 36 \times 10 = (2^2 \times 3^2) \times (2 \times 5) = 2^3 \times 3^2 \times 5$.
:::

:::erreur Attention
$1$ n'est **pas** un nombre premier : il n'a qu'un seul diviseur. Un nombre premier a exactement deux diviseurs positifs : $1$ et lui-même.
:::

## Nombres premiers

:::definition Nombre premier
Un entier $p \geq 2$ est **premier** s'il n'a comme diviseurs que $1$ et $p$.

Les premiers nombres premiers sont : $2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, \dots$
:::

:::remarque Un seul pair
$2$ est le **seul** nombre premier pair : tout nombre pair supérieur à $2$ est divisible par $2$, donc composé.
:::

:::methode Tester si $n$ est premier
1. Si $n$ est pair et $n \neq 2$ : composé.
2. Sinon, on teste la divisibilité par tous les nombres premiers $p$ tels que $p^2 \leq n$.
3. Si aucun ne divise $n$, alors $n$ est premier.

Justification : si $n = a \times b$ avec $1 < a \leq b$, alors $a^2 \leq a \times b = n$, donc $a \leq \sqrt{n}$. Il suffit donc de tester jusqu'à $\sqrt{n}$.

Pour obtenir **tous** les nombres premiers jusqu'à un entier $N$, on utilise le **crible d'Ératosthène** : on écrit les entiers de $2$ à $N$, puis on barre les multiples de $2$ (sauf $2$), de $3$ (sauf $3$), de $5$…, jusqu'aux nombres premiers $p \leq \sqrt{N}$ ; les nombres non barrés sont premiers.
:::

:::formule Infinité des nombres premiers
Il existe une **infinité** de nombres premiers. Tout entier $n \geq 2$ admet au moins un diviseur premier.
:::

:::exemple $97$ est-il premier ?
$\sqrt{97} \approx 9{,}8$ : il suffit de tester les nombres premiers inférieurs ou égaux à $9$. On teste $2$ (97 impair), $3$ (somme des chiffres $=17$, pas divisible par $3$), $5$ (ne finit pas par $0$ ou $5$), $7$ ($97 = 7 \times 13 + 6$). Aucun diviseur : $97$ est premier.
:::

## PGCD et PPCM

:::definition PGCD et PPCM
Le **PGCD** (plus grand commun diviseur) de deux entiers $a$ et $b$ non tous deux nuls est le plus grand entier qui divise $a$ et $b$.
Le **PPCM** (plus petit commun multiple) de $a$ et $b$ est le plus petit entier non nul divisible à la fois par $a$ et $b$.
:::

:::formule Calcul par décomposition
Soit $n = p_1^{\alpha_1} \cdots p_k^{\alpha_k}$ et $m = p_1^{\beta_1} \cdots p_k^{\beta_k}$ (même facteurs, exposants nuls admis). Alors :

$$
\mathrm{PGCD}(n\,;\,m) = p_1^{\min(\alpha_1\,;\,\beta_1)} \times \dots \times p_k^{\min(\alpha_k\,;\,\beta_k)}
$$

$$
\mathrm{PPCM}(n\,;\,m) = p_1^{\max(\alpha_1\,;\,\beta_1)} \times \dots \times p_k^{\max(\alpha_k\,;\,\beta_k)}
$$

Et la relation fondamentale :

$$
\mathrm{PGCD}(n\,;\,m) \times \mathrm{PPCM}(n\,;\,m) = n \times m
$$
:::

:::exemple Calcul de $\mathrm{PGCD}(360\,;\,294)$
$360 = 2^3 \times 3^2 \times 5$ et $294 = 2 \times 3 \times 7^2$.

$\mathrm{PGCD} = 2^1 \times 3^1 = 6$.

Par la relation : $\mathrm{PPCM} = \dfrac{360 \times 294}{6} = 60 \times 294 = 17\,640$.
:::

:::remarque Propriétés
- $\mathrm{PGCD}(a\,;\,b) = \mathrm{PGCD}(a-b\,;\,b)$ : on peut remplacer un nombre par sa différence.
- $\mathrm{PGCD}(k \times a\,;\,k \times b) = k \times \mathrm{PGCD}(a\,;\,b)$ pour tout entier $k \geq 1$.
- $a$ et $b$ sont **premiers entre eux** si $\mathrm{PGCD}(a\,;\,b) = 1$.
- Les diviseurs communs à $a$ et $b$ sont exactement les diviseurs de $\mathrm{PGCD}(a\,;\,b)$.
:::

:::methode Algorithme d'Euclide
Si $a = b\,q + r$ (division euclidienne), alors $\mathrm{PGCD}(a\,;\,b) = \mathrm{PGCD}(b\,;\,r)$. On recommence avec $(b\,;\,r)$ : le **dernier reste non nul** est le PGCD.

Exemple : $\mathrm{PGCD}(360\,;\,294)$ : $360 = 294 \times 1 + 66$ ; $294 = 66 \times 4 + 30$ ; $66 = 30 \times 2 + 6$ ; $30 = 6 \times 5 + 0$. Le dernier reste non nul est $6$.
:::

## Divisibilité : le théorème de Gauss

:::formule Théorème de Gauss
Soient $a$, $b$, $c$ trois entiers tels que :

- $a$ divise $b \times c$ **et** $a$ est premier avec $b$ (c'est-à-dire $\mathrm{PGCD}(a\,;\,b)=1$),

alors $a$ divise $c$.

Symétriquement, si $a \mid b \times c$ et $\mathrm{PGCD}(a\,;\,c)=1$, alors $a \mid b$.
:::

:::exemple Application
Un entier $n$ vérifie $7 \mid 4n$. Comme $\mathrm{PGCD}(7\,;\,4) = 1$, le théorème de Gauss donne $7 \mid n$.

Conséquence importante (lemme d'Euclide) : si un nombre **premier** $p$ divise un produit $b \times c$, alors $p$ divise $b$ ou $p$ divise $c$. Cas typique du BAC : $3 \mid n^2 = n \times n$, donc $3 \mid n$.
:::

:::formule Corollaire de Gauss
Si $a \mid c$, $b \mid c$ et $\mathrm{PGCD}(a\,;\,b) = 1$, alors $a \times b \mid c$.

Exemple : un nombre divisible par $4$ et par $9$ est divisible par $36$. Attention : divisible par $4$ et par $6$ n'entraîne **pas** divisible par $24$ ($12$ en est un contre-exemple).
:::

:::erreur Erreur fréquente
Le théorème de Gauss **exige** l'hypothèse de premier entre eux. Sans elle, c'est faux : $6$ divise $4 \times 9 = 36$ mais $6$ ne divise ni $4$ ni $9$.
:::

## Identité de Bézout

:::formule Identité de Bézout
Soient $a$ et $b$ deux entiers non nuls. Il existe deux entiers $u$ et $v$ tels que :

$$
a \times u + b \times v = \mathrm{PGCD}(a\,;\,b)
$$

**Théorème de Bézout :** $a$ et $b$ sont premiers entre eux **si et seulement si** il existe deux entiers $u$ et $v$ tels que $a u + b v = 1$.

Exemple : $(n+1) \times 1 + n \times (-1) = 1$, donc deux entiers consécutifs sont toujours premiers entre eux.
:::

:::methode Trouver $u$ et $v$ (algorithme d'Euclide étendu)
1. Écrire $\mathrm{PGCD}$ par divisions euclidiennes successives (algorithme d'Euclide).
2. Remonter en substituant : chaque reste s'exprime comme combinaison linéaire de $a$ et $b$.
3. Simplifier par le PGCD si nécessaire.

Exemple : $17u + 5v = 1$. On a $17 = 3 \times 5 + 2$, puis $5 = 2 \times 2 + 1$. Donc $1 = 5 - 2 \times 2 = 5 - 2 \times (17 - 3 \times 5) = 7 \times 5 - 2 \times 17$. Ainsi $u = -2$ et $v = 7$.
:::

:::remarque Utilité au BAC
Bézout sert à justifier qu'une équation $au + bv = 1$ admet une solution, à résoudre des équations diophantiennes, et à trouver l'inverse d'un entier modulo $n$ dans les congruences.
:::

## Équations diophantiennes $ax + by = c$

:::formule Existence de solutions
Soit $d = \mathrm{PGCD}(a\,;\,b)$. L'équation $ax + by = c$ admet des solutions entières **si et seulement si** $d$ divise $c$.
:::

:::methode Résoudre $ax + by = c$ (avec $a$ et $b$ premiers entre eux)
1. Trouver une **solution particulière** $(x_0\,;\,y_0)$ (à vue, ou par Bézout multiplié par $c$).
2. Soustraire : $a(x - x_0) = b(y_0 - y)$.
3. $a$ divise $b(y_0 - y)$ et $\mathrm{PGCD}(a\,;\,b) = 1$ : par Gauss, $a \mid y_0 - y$, donc $y = y_0 - ak$ ; en reportant, $x = x_0 + bk$.
4. Vérifier que ces couples conviennent et conclure : $S = \{(x_0 + bk\,;\,y_0 - ak),\ k \in \mathbb{Z}\}$.

Si $d = \mathrm{PGCD}(a\,;\,b) > 1$ divise $c$, on commence par tout diviser par $d$.
:::

:::exemple Résoudre $5x + 3y = 1$
Solution particulière : $(2\,;\,-3)$, car $10 - 9 = 1$. Alors $5(x-2) = 3(-3-y)$ ; $5$ divise $3(-3-y)$ et $\mathrm{PGCD}(5\,;\,3)=1$, donc $-3 - y = 5k$. On obtient $y = -3 - 5k$ et $x = 2 + 3k$, $k \in \mathbb{Z}$.
:::

## Congruences

:::definition Congruence modulo $n$
Soient $a$, $b$ et $n \geq 2$ des entiers. On dit que $a$ est **congru** à $b$ modulo $n$, et on note $a \equiv b \pmod{n}$, si $n$ divise $a - b$, c'est-à-dire s'il existe $k$ tel que :

$$
a = b + k \times n
$$

Autrement dit : $a$ et $b$ ont le **même reste** dans la division euclidienne par $n$.
:::

:::exemple Congruences de base
- $17 \equiv 2 \pmod{5}$ car $17 - 2 = 15 = 3 \times 5$.
- $-3 \equiv 4 \pmod{7}$ car $-3 - 4 = -7$.
- Tout entier est congru à $0$, $1$, $2$, $3$ ou $4$ modulo $5$.
:::

:::formule Propriétés des congruences
Si $a \equiv b \pmod{n}$ et $c \equiv d \pmod{n}$, alors :

- $a + c \equiv b + d \pmod{n}$ ;
- $a \times c \equiv b \times d \pmod{n}$ ;
- $a^k \equiv b^k \pmod{n}$ pour tout entier $k \geq 1$.

La congruence se « transporte » dans les opérations : on peut remplacer un nombre par un congru dans tout calcul.
:::

:::methode Résoudre $a x \equiv b \pmod{n}$
1. Si un entier $d$ divise à la fois $a$, $b$ **et** $n$, on peut tout diviser par $d$ : $ax \equiv b \pmod{n} \iff \dfrac{a}{d}x \equiv \dfrac{b}{d} \pmod{\dfrac{n}{d}}$. Si $\mathrm{PGCD}(a\,;\,n)$ ne divise pas $b$, il n'y a **aucune** solution.
2. Chercher un nombre $u$ tel que $a \times u \equiv 1 \pmod{n}$ (inverse de $a$ modulo $n$) : c'est Bézout qui le fournit, $a u + n v = 1$.
3. Multiplier la congruence par $u$ : $x \equiv b \times u \pmod{n}$.
:::

:::exemple Résoudre $5x \equiv 3 \pmod{7}$
On cherche $u$ tel que $5u \equiv 1 \pmod{7}$ : $5 \times 3 = 15 \equiv 1 \pmod{7}$, donc $u = 3$.

$x \equiv 3 \times 3 \equiv 9 \equiv 2 \pmod{7}$.

L'ensemble des solutions est $\{\, 2 + 7k \,/\, k \in \mathbb{Z} \,\}$, soit $\dots, -5, 2, 9, 16, \dots$
:::

:::piege Confondre reste et congruence
$-3 \equiv 4 \pmod{7}$ : le reste de $-3$ dans la division par $7$ est bien $4$ (car $-3 = (-1) \times 7 + 4$). On garde toujours un reste compris entre $0$ et $n-1$.
:::

## Systèmes de numération

:::definition Écriture en base $b$
Tout entier $N \geq 0$ s'écrit de façon **unique** sous la forme :

$$
N = d_k b^k + d_{k-1} b^{k-1} + \dots + d_1 b + d_0
$$

avec $0 \leq d_i \leq b-1$ et $d_k \neq 0$. On note $N = (d_k d_{k-1} \dots d_0)_b$.
:::

:::methode Convertir en base $b$ (décomposition successive)
1. Diviser $N$ par $b$ : le reste est le **chiffre des unités** $d_0$.
2. Diviser le quotient par $b$ : le reste donne $d_1$, et ainsi de suite.
3. S'arrêter quand le quotient vaut $0$ ; lire les restes **de l'unité vers les plus hauts rangs**.

Exemple : $45$ en base $2$ : $45 = 2 \times 22 + 1$, $22 = 2 \times 11 + 0$, $11 = 2 \times 5 + 1$, $5 = 2 \times 2 + 1$, $2 = 2 \times 1 + 0$, $1 = 2 \times 0 + 1$.

Donc $45 = (101101)_2$.
:::

:::methode Lire une écriture en base $b$
Développer : $(101101)_2 = 32 + 8 + 4 + 1 = 45$.

En base $16$ : les chiffres vont de $0$ à $9$ puis $A = 10$, $B = 11$, $C = 12$, $D = 13$, $E = 14$, $F = 15$.
:::

:::exemple Conversions croisées
- $(1011)_2 = 8 + 2 + 1 = 11$ en base $10$.
- $100$ en base $10$ en base $2$ : $100 = 2 \times 50 + 0$, $50 = 2 \times 25 + 0$, $25 = 2 \times 12 + 1$, $12 = 2 \times 6 + 0$, $6 = 2 \times 3 + 0$, $3 = 2 \times 1 + 1$. Donc $100 = (1100100)_2$.
- $(2F)_{16} = 2 \times 16 + 15 = 47$.
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier que la conversion s'écrit **dans l'autre sens** : les restes se lisent de l'unité vers la gauche.
2. Utiliser un chiffre $\geq b$ dans une écriture en base $b$ (par exemple le chiffre $2$ en base $2$).
3. Appliquer le théorème de Gauss sans vérifier $\mathrm{PGCD}(a\,;\,b) = 1$.
4. Simplifier une congruence sans précaution : on ne divise par $d$ que si $d$ divise $a$, $b$ **et** le modulo $n$ (ou, sans toucher au modulo, si $d$ est premier avec $n$).
:::

## Ce qu'il faut retenir

- Décomposition **unique** en facteurs premiers : $n = p_1^{\alpha_1} \cdots p_k^{\alpha_k}$.
- $\mathrm{PGCD}$ = exposants **minimaux**, $\mathrm{PPCM}$ = exposants **maximaux**, et $\mathrm{PGCD} \times \mathrm{PPCM} = a \times b$.
- Pour tester si $n$ est premier, il suffit d'essayer les nombres premiers $p \leq \sqrt{n}$.
- **Euclide** : le dernier reste non nul des divisions successives est le PGCD.
- **Gauss** : $a \mid bc$ avec $\mathrm{PGCD}(a\,;\,b) = 1$ $\Rightarrow$ $a \mid c$.
- **Bézout** : $a$ et $b$ premiers entre eux $\iff$ il existe $u, v$ tels que $au + bv = 1$.
- $ax + by = c$ a des solutions $\iff \mathrm{PGCD}(a\,;\,b) \mid c$.
- $a \equiv b \pmod{n}$ signifie $n \mid (a-b)$ ; les congruences se conservent par addition et multiplication.
- Conversion en base $b$ : divisions successives, restes lus de l'unité vers les plus hauts rangs.
