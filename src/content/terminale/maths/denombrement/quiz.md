---
titre: Quiz — Dénombrement
demo: false
---

## Question

Dans un groupe de $50$ personnes, $30$ connaissent le football, $25$ connaissent le basket et $15$ connaissent les deux. Combien de personnes connaissent au moins l'un des deux sports ?

- [ ] $55$
- [ ] $25$
- [ ] $15$
- [x] $40$

> $\mathrm{card}(A \cup B) = 30 + 25 - 15 = 40$. Les $15$ personnes qui connaissent les deux ont été comptées deux fois dans $30 + 25$ : on les retire une fois. Et $40 \leq 50$, ce qui est cohérent.

## Question

Sur $200$ lycéens, $90$ lisent le journal $H$, $70$ lisent le journal $F$ et $40$ lisent les deux. Combien ne lisent aucun des deux journaux ?

- [ ] $130$
- [ ] $60$
- [ ] $40$
- [x] $80$

> $\mathrm{card}(H \cup F) = 90 + 70 - 40 = 120$. Ceux qui lisent au moins un journal sont $120$ ; les autres sont $200 - 120 = 80$.

## Question

$A \cap B = \varnothing$, $\mathrm{card}(A \cup B) = 12$ et $\mathrm{card}(A) = 5$. Quel est $\mathrm{card}(B)$ ?

- [ ] $12$
- [ ] $17$
- [ ] $5$
- [x] $7$

> Les ensembles sont disjoints, donc $\mathrm{card}(A \cup B) = \mathrm{card}(A) + \mathrm{card}(B)$, soit $12 = 5 + \mathrm{card}(B)$ d'où $\mathrm{card}(B) = 7$.

## Question

Univers $E$ de cardinal $40$ et $A$ de cardinal $25$. Que vaut $\mathrm{card}(\overline{A})$ ?

- [ ] $40$
- [x] $15$
- [ ] $25$
- [ ] $65$

> Le complémentaire regroupe tous les éléments de $E$ qui ne sont pas dans $A$ : $\mathrm{card}(\overline{A}) = \mathrm{card}(E) - \mathrm{card}(A) = 40 - 25 = 15$.

## Question

Quelle est la formule du cardinal d'une réunion de deux ensembles ?

- [ ] $\mathrm{card}(A\cup B)=\mathrm{card}(A)+\mathrm{card}(B)$
- [x] $\mathrm{card}(A\cup B)=\mathrm{card}(A)+\mathrm{card}(B)-\mathrm{card}(A\cap B)$
- [ ] $\mathrm{card}(A\cup B)=\mathrm{card}(A)\times\mathrm{card}(B)$
- [ ] $\mathrm{card}(A\cup B)=\mathrm{card}(A\cap B)$

> Les éléments communs sont comptés deux fois dans $\mathrm{card}(A)+\mathrm{card}(B)$ : on les retire une fois. La première formule n'est vraie que pour des ensembles disjoints.

## Question

Dans le principe d'inclusion-exclusion à trois ensembles, quel signe précède $\mathrm{card}(A\cap B\cap C)$ ?

- [x] $+$
- [ ] $-$
- [ ] Il n'apparaît pas
- [ ] $\times$

> On ajoute les cardinaux simples, on retire les intersections deux à deux, puis on rajoute l'intersection des trois.

## Question

$\mathrm{card}(A)=30$, $\mathrm{card}(B)=25$, $\mathrm{card}(C)=20$, $\mathrm{card}(A\cap B)=15$, $\mathrm{card}(A\cap C)=10$, $\mathrm{card}(B\cap C)=8$, $\mathrm{card}(A\cap B\cap C)=5$. Que vaut $\mathrm{card}(A\cup B\cup C)$ ?

- [ ] $42$
- [x] $47$
- [ ] $52$
- [ ] $75$

> $30+25+20-15-10-8+5=47$.

## Question

Dans une classe de $40$ élèves, $26$ aiment le foot, $21$ le basket et $12$ les deux. Combien aiment le foot mais pas le basket ?

- [ ] $26$
- [x] $14$
- [ ] $9$
- [ ] $12$

> $\mathrm{card}(F\cap\overline{B})=\mathrm{card}(F)-\mathrm{card}(F\cap B)=26-12=14$.

## Question

Avec les mêmes données ($40$ élèves, $26$ foot, $21$ basket, $12$ les deux), combien n'aiment aucun des deux sports ?

- [ ] $0$
- [x] $5$
- [ ] $7$
- [ ] $35$

> $\mathrm{card}(F\cup B)=26+21-12=35$, donc $40-35=5$ élèves n'aiment aucun des deux.

## Question

Que signifie « $A$ et $B$ sont disjoints » ?

- [ ] $A=B$
- [x] $A\cap B=\varnothing$
- [ ] $A\cup B=E$
- [ ] $A\subset B$

> Deux ensembles disjoints n'ont aucun élément commun.

## Question

Que représente $\overline{A\cup B}$ ?

- [ ] Les éléments qui sont dans $A$ et dans $B$
- [x] Les éléments qui ne sont ni dans $A$ ni dans $B$
- [ ] Les éléments qui sont dans $A$ ou dans $B$
- [ ] Les éléments qui sont dans un seul des deux

> C'est le complémentaire de la réunion : « ni l'un ni l'autre ».

## Question

Si $B\subset A$, que vaut $\mathrm{card}(A\cup B)$ ?

- [ ] $\mathrm{card}(A)+\mathrm{card}(B)$
- [x] $\mathrm{card}(A)$
- [ ] $\mathrm{card}(B)$
- [ ] $0$

> Tous les éléments de $B$ sont déjà dans $A$, donc $A\cup B=A$.

## Question

Dans un tableau $2\times2$ croisant $A$ et $B$, quelle vérification est indispensable ?

- [ ] Les quatre cases sont égales
- [x] La somme des quatre cases vaut $\mathrm{card}(E)$
- [ ] La case $A\cap B$ est la plus grande
- [ ] Les totaux de lignes sont égaux aux totaux de colonnes, case par case

> Chaque élément de l'univers est dans une et une seule des quatre cases.

## Question

Un restaurant propose $3$ entrées et $4$ plats. Combien de menus « entrée + plat » peut-on composer ?

- [ ] $7$
- [x] $12$
- [ ] $34$
- [ ] $81$

> Principe multiplicatif : $3\times4=12$ chemins dans l'arbre.

## Question

$\mathrm{card}(A)=5$ et $\mathrm{card}(B)=6$. Que vaut $\mathrm{card}(A\times B)$ ?

- [ ] $11$
- [x] $30$
- [ ] $56$
- [ ] $65$

> $\mathrm{card}(A\times B)=\mathrm{card}(A)\times\mathrm{card}(B)=5\times6=30$.

## Question

Dans un diagramme de Venn à deux ensembles, quelle zone remplit-on en premier ?

- [x] L'intersection $A\cap B$
- [ ] Le complémentaire $\overline{A\cup B}$
- [ ] La partie « $A$ seul »
- [ ] Peu importe

> On part de l'intersection, puis on en déduit les parties « seul » par différence, et enfin le complémentaire.

## Question

Sur $250$ lycéens, $200$ possèdent au moins un appareil et $80$ en possèdent au moins deux. Combien en possèdent exactement un ?

- [ ] $80$
- [x] $120$
- [ ] $200$
- [ ] $50$

> Exactement un $=$ au moins un $-$ au moins deux $=200-80=120$.

## Question

Sur $250$ lycéens, $110$ possèdent un smartphone mais pas d'ordinateur. Quelle est la proportion correspondante ?

- [ ] $0{,}11$
- [x] $0{,}44$
- [ ] $0{,}55$
- [ ] $0{,}25$

> $\dfrac{110}{250}=0{,}44$, soit $44\,\%$.

## Question

Un calcul donne $\mathrm{card}(A\cup B)=55$ alors que l'univers compte $50$ éléments. Que faut-il en conclure ?

- [ ] Le résultat est possible
- [x] Il y a une erreur : un cardinal de partie ne peut pas dépasser celui de l'univers
- [ ] L'univers a $55$ éléments
- [ ] $A$ et $B$ sont disjoints

> $A\cup B\subset E$, donc $\mathrm{card}(A\cup B)\leq\mathrm{card}(E)$. Souvent, on a oublié de soustraire l'intersection.

## Question

Combien de façons y a-t-il de choisir deux élèves différents parmi $35$, sans tenir compte de l'ordre ?

- [ ] $1190$
- [x] $595$
- [ ] $70$
- [ ] $35$

> Avec ordre : $35\times34=1190$ ; chaque groupe est compté deux fois, d'où $\dfrac{1190}{2}=595$.
