---
titre: Quiz — Systèmes d’équations et d’inéquations
demo: false
---

## Question

Combien de solutions possibles admet le système $\begin{cases} 2x + y = 6 \\ 4x + 2y = 12 \end{cases}$ ?

- [ ] Aucune solution
- [ ] Une seule solution $(3\,;\,0)$
- [ ] Exactement deux solutions
- [x] Une infinité de solutions

> La deuxième équation est exactement $2$ fois la première : les deux droites sont confondues. Le système admet donc une infinité de solutions, de la forme $(x\,;\,6-2x)$ pour tout réel $x$.

## Question

Après une application du pivot de Gauss, une ligne du tableau s’écrit « $0 \quad 0 \quad 0 \mid 5$ ». Que faut-il en conclure ?

- [ ] Le système admet une infinité de solutions
- [ ] On a fait une erreur de calcul
- [ ] La solution est $x = 5$
- [x] Le système est incompatible : aucune solution

> Cette ligne signifie $0 = 5$, ce qui est impossible : aucune affectation des inconnues ne peut vérifier ce système. C’est le signe d’un système incompatible, sans solution.

## Question

Quelle opération est autorisée lors du pivot de Gauss ?

- [ ] Ajouter un nombre au seul membre de droite d’une équation
- [ ] Supprimer une équation qui ne sert pas
- [x] Ajouter à une équation un multiple d’une autre équation
- [ ] Changer le signe d’une seule inconnue

> Les trois opérations élémentaires sont : permuter deux équations, multiplier une équation par un réel non nul, ajouter à une équation un multiple d’une autre. Elles ne modifient pas l’ensemble des solutions.

## Question

Pour une fonction objectif $S(x\,;\,y) = 3x + 5y$ sur un polygone convexe, où l’extremum est-il atteint ?

- [ ] Toujours à l’origine
- [ ] En tout point de l’intérieur de la zone
- [ ] Sur toute la frontière en même temps
- [x] À un sommet du polygone

> Un théorème fondamental de la programmation linéaire garantit que l’extremum d’une fonction linéaire sur un polygone convexe non vide est atteint à l’un de ses sommets : il suffit donc de comparer $S$ en chaque sommet.

## Question

Quelle est la solution du système $\begin{cases}2x+y=5\\x-y=1\end{cases}$ ?

- [ ] $(1\,;3)$
- [x] $(2\,;1)$
- [ ] $(3\,;-1)$
- [ ] $(2\,;-1)$

> En additionnant les deux équations : $3x=6$, donc $x=2$ ; puis $2-y=1$, donc $y=1$.

## Question

Combien de solutions a le système $\begin{cases}x+2y=3\\2x+4y=7\end{cases}$ ?

- [x] Aucune
- [ ] Une seule
- [ ] Deux
- [ ] Une infinité

> En multipliant la première équation par $2$ : $2x+4y=6$, ce qui contredit $2x+4y=7$. Les droites sont parallèles et distinctes.

## Question

Le système $\begin{cases}a_1x+b_1y=c_1\\a_2x+b_2y=c_2\end{cases}$ a une solution unique lorsque :

- [x] $a_1b_2-a_2b_1\neq0$
- [ ] $a_1b_2-a_2b_1=0$
- [ ] $c_1=c_2$
- [ ] $a_1=a_2$

> Si $a_1b_2-a_2b_1\neq0$, les deux droites ne sont pas parallèles : elles se coupent en un seul point.

## Question

Géométriquement, un système de deux équations linéaires à deux inconnues sans solution correspond à deux droites :

- [ ] sécantes
- [x] parallèles et distinctes
- [ ] confondues
- [ ] perpendiculaires

> Aucun point n’appartient aux deux droites à la fois.

## Question

Dans le système $\begin{cases}x+y+z=6\ (1)\\2x-y+z=3\ (2)\end{cases}$, quelle opération élimine $x$ de l’équation (2) ?

- [ ] $(2)+(1)$
- [x] $(2)-2\times(1)$
- [ ] $(2)-(1)$
- [ ] $2\times(2)-(1)$

> $(2x-y+z)-2(x+y+z)=-3y-z$ : le terme en $x$ disparaît.

## Question

Lors du pivot de Gauss, une ligne devient « $0\quad0\quad0\mid0$ ». Que peut-on en conclure (les autres lignes étant sans contradiction) ?

- [ ] Le système n’a aucune solution
- [x] Une inconnue est libre : le système a une infinité de solutions
- [ ] La solution est $(0\,;0\,;0)$
- [ ] On a forcément fait une erreur

> Cette ligne traduit l’égalité $0=0$, toujours vraie : une équation était redondante et il reste une inconnue libre.

## Question

Quelle est la solution du système $\begin{cases}x+y+z=6\\2x-y+z=3\\x+2y-z=2\end{cases}$ ?

- [ ] $(2\,;1\,;3)$
- [x] $(1\,;2\,;3)$
- [ ] $(3\,;2\,;1)$
- [ ] $(1\,;3\,;2)$

> On vérifie : $1+2+3=6$, $2-2+3=3$ et $1+4-3=2$.

## Question

Pourquoi faut-il vérifier la solution trouvée dans les équations initiales ?

- [ ] Parce que la méthode de Gauss est fausse
- [x] Pour détecter une éventuelle erreur de calcul
- [ ] Parce que le correcteur l’interdit
- [ ] Pour trouver une deuxième solution

> Une erreur de signe dans une étape donne une fausse solution : la vérification permet de la repérer.

## Question

On représente l’inéquation $x+y<4$. La droite $x+y=4$ est tracée :

- [ ] en trait plein, car elle fait partie des solutions
- [x] en pointillés, car ses points ne sont pas solutions
- [ ] en rouge obligatoirement
- [ ] on ne la trace pas

> L’inégalité est stricte : la frontière est exclue, on la trace en pointillés.

## Question

Le point $O(0\,;0)$ vérifie-t-il l’inéquation $2x+3y\leq6$ ?

- [x] Oui, car $0\leq6$
- [ ] Non, car $0<6$
- [ ] Oui, car $O$ est sur la droite
- [ ] On ne peut pas savoir

> $2\times0+3\times0=0\leq6$ : le demi-plan solution est celui qui contient l’origine.

## Question

On veut savoir de quel côté de la droite $y=x$ se trouvent les solutions de $x-y\geq0$. Pourquoi ne peut-on pas tester le point $O$ ?

- [x] Parce que $O$ est sur la droite $y=x$
- [ ] Parce que $O$ ne vérifie jamais une inéquation
- [ ] Parce que l’inéquation est stricte
- [ ] On peut toujours tester $O$

> Un point de la frontière ne permet pas de choisir le demi-plan : on teste par exemple $(1\,;0)$.

## Question

L’ensemble des solutions d’un système d’inéquations est :

- [ ] la réunion des zones de chaque inéquation
- [x] l’intersection des zones de chaque inéquation
- [ ] la première zone seulement
- [ ] toujours un triangle

> Un point est solution s’il vérifie toutes les inéquations à la fois.

## Question

Dans un problème d’optimisation, comment appelle-t-on la grandeur à maximiser ou minimiser ?

- [ ] La contrainte
- [x] La fonction objectif
- [ ] La zone admissible
- [ ] Le pivot

> Les contraintes définissent la zone admissible ; la fonction objectif (profit, coût…) est la quantité à optimiser.

## Question

La zone admissible a pour sommets $O(0\,;0)$, $(4\,;0)$, $(2\,;4)$ et $(0\,;5)$. Où le profit $S=3x+5y$ est-il maximal ?

- [ ] En $(4\,;0)$
- [ ] En $(0\,;5)$
- [x] En $(2\,;4)$
- [ ] En $O$

> $S(4\,;0)=12$, $S(0\,;5)=25$ et $S(2\,;4)=6+20=26$ : le maximum vaut $26$.

## Question

Quel est le point d’intersection des droites $4x+2y=40$ et $2x+6y=60$ ?

- [ ] $(8\,;6)$
- [x] $(6\,;8)$
- [ ] $(10\,;0)$
- [ ] $(0\,;10)$

> On vérifie : $4\times6+2\times8=40$ et $2\times6+6\times8=60$.

## Question

Dans un problème où $x$ représente un nombre de centaines de poulets, quelle contrainte écrit-on presque toujours ?

- [ ] $x\leq0$
- [x] $x\geq0$
- [ ] $x=0$
- [ ] $x\geq100$

> Un effectif ne peut pas être négatif : on ajoute les contraintes $x\geq0$ et $y\geq0$.
