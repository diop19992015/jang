---
titre: Quiz — Probabilités
demo: false
---

## Question

Une urne contient $5$ rouges ($R$) et $5$ bleues ($B$). On tire deux boules **avec remise**. Que vaut la probabilité que les deux boules soient rouges ?

- [ ] $\dfrac{5}{10} = \dfrac{1}{2}$
- [x] $\dfrac{1}{4}$
- [ ] $\dfrac{1}{5}$
- [ ] $\dfrac{1}{10}$

> Avec remise, les tirages sont indépendants : $\mathbb{P}(R_1 \cap R_2) = \mathbb{P}(R_1) \times \mathbb{P}(R_2) = \dfrac{1}{2} \times \dfrac{1}{2} = \dfrac{1}{4}$ (soit aussi $\dfrac{5}{10} \times \dfrac{5}{10} = \dfrac{25}{100}$). La réponse $\dfrac{1}{2}$ correspond à la probabilité que la **première** boule soit rouge, sans condition sur la seconde.

## Question

$\mathbb{P}(A) = 0{,}4$, $\mathbb{P}(B) = 0{,}5$ et $\mathbb{P}(A \cap B) = 0{,}2$. $A$ et $B$ sont-ils indépendants ?

- [ ] Oui, car $\mathbb{P}(A \cap B) > 0$
- [ ] Non, car $0{,}2 < 0{,}4$
- [ ] Non, car $\mathbb{P}(A \mid B) = 0{,}2 \neq \mathbb{P}(A)$
- [x] Oui, car $\mathbb{P}(A) \times \mathbb{P}(B) = 0{,}4 \times 0{,}5 = 0{,}2 = \mathbb{P}(A \cap B)$

> Le critère est $\mathbb{P}(A \cap B) = \mathbb{P}(A)\,\mathbb{P}(B)$ : ici $0{,}4 \times 0{,}5 = 0{,}2$, l'égalité est vérifiée donc les événements sont indépendants. (Vérification : $\mathbb{P}(A \mid B) = 0{,}2/0{,}5 = 0{,}4 = \mathbb{P}(A)$ ✓.)

## Question

Un événement $B$ a pour probabilité $0{,}2$ et $\mathbb{P}(A \cap B) = 0{,}06$. Que vaut $\mathbb{P}(A \mid B)$ ?

- [x] $0{,}3$
- [ ] $0{,}012$
- [ ] $0{,}26$
- [ ] $0{,}6$

> Formule : $\mathbb{P}(A \mid B) = \dfrac{\mathbb{P}(A \cap B)}{\mathbb{P}(B)} = \dfrac{0{,}06}{0{,}2} = 0{,}3$. Le dénominateur est la probabilité de l'événement **donné** ($B$).

## Question

$2\,\%$ des objets produits par l'usine $U_1$ sont défectueux, $5\,\%$ ceux de $U_2$ ; $U_1$ fabrique $60\,\%$ des objets, $U_2$ les $40\,\%$ restants. Quelle formule donne la probabilité qu'un objet tiré au hasard soit défectueux ?

- [ ] $0{,}02 \times 0{,}05$
- [ ] $0{,}02 + 0{,}05$
- [x] $0{,}6 \times 0{,}02 + 0{,}4 \times 0{,}05$
- [ ] $\dfrac{0{,}02 + 0{,}05}{2}$

> C'est la **formule des probabilités totales** avec la partition $\{U_1\,;\,U_2\}$ : $\mathbb{P}(D) = \mathbb{P}(U_1)\,\mathbb{P}(D \mid U_1) + \mathbb{P}(U_2)\,\mathbb{P}(D \mid U_2) = 0{,}6 \times 0{,}02 + 0{,}4 \times 0{,}05 = 0{,}012 + 0{,}02 = 0{,}032$.

## Question

$\mathbb{P}(A) = 0{,}3$. Que vaut $\mathbb{P}(\overline{A})$ ?

- [ ] $0{,}3$
- [x] $0{,}7$
- [ ] $1{,}3$
- [ ] $0$

> $\mathbb{P}(\overline{A}) = 1 - \mathbb{P}(A)$.

## Question

$\mathbb{P}(A) = 0{,}5$, $\mathbb{P}(B) = 0{,}4$ et $\mathbb{P}(A \cap B) = 0{,}2$. Que vaut $\mathbb{P}(A \cup B)$ ?

- [ ] $0{,}9$
- [x] $0{,}7$
- [ ] $0{,}2$
- [ ] $1{,}1$

> $0{,}5 + 0{,}4 - 0{,}2$.

## Question

On lance deux dés équilibrés. Quelle est la probabilité d'obtenir deux six ?

- [ ] $\dfrac{1}{6}$
- [ ] $\dfrac{1}{12}$
- [x] $\dfrac{1}{36}$
- [ ] $\dfrac{2}{36}$

> Les deux lancers sont indépendants.

## Question

On lance trois fois un dé équilibré. Quelle est la probabilité d'obtenir au moins un six ?

- [ ] $\dfrac{1}{2}$
- [x] $1 - \left(\dfrac{5}{6}\right)^3 = \dfrac{91}{216}$
- [ ] $\dfrac{3}{6}$
- [ ] $\left(\dfrac{1}{6}\right)^3$

> On passe par l'événement contraire : aucun six.

## Question

Une urne contient 3 boules rouges et 2 bleues. On tire deux boules **sans remise**. Quelle est la probabilité de tirer deux rouges ?

- [ ] $\dfrac{9}{25}$
- [x] $\dfrac{3}{10}$
- [ ] $\dfrac{3}{5}$
- [ ] $\dfrac{1}{2}$

> $\dfrac{3}{5} \times \dfrac{2}{4}$.

## Question

Sur un arbre, $\mathbb{P}(A) = 0{,}6$ et $\mathbb{P}(B \mid A) = 0{,}5$. Que vaut $\mathbb{P}(A \cap B)$ ?

- [ ] $1{,}1$
- [x] $0{,}3$
- [ ] $0{,}5$
- [ ] $0{,}83$

> On multiplie les probabilités le long d'un chemin.

## Question

Dans l'exemple des deux usines ($60\,\%$ à $2\,\%$ de défauts, $40\,\%$ à $5\,\%$), un objet est défectueux. Quelle est la probabilité qu'il vienne de $U_1$ ?

- [ ] $0{,}6$
- [x] $0{,}375$
- [ ] $0{,}012$
- [ ] $0{,}02$

> $\dfrac{0{,}6 \times 0{,}02}{0{,}032}$ : c'est la formule de Bayes.

## Question

$A$ et $B$ sont indépendants avec $\mathbb{P}(A) = 0{,}3$ et $\mathbb{P}(B) = 0{,}5$. Que vaut $\mathbb{P}(A \cap B)$ ?

- [ ] $0{,}8$
- [x] $0{,}15$
- [ ] $0{,}2$
- [ ] $0$

> $\mathbb{P}(A \cap B) = \mathbb{P}(A)\,\mathbb{P}(B)$.

## Question

Si $A$ et $B$ sont indépendants, que peut-on dire de $\overline{A}$ et $B$ ?

- [ ] Ils sont incompatibles
- [x] Ils sont aussi indépendants
- [ ] Ils sont dépendants
- [ ] $\mathbb{P}(\overline{A} \cap B) = 0$

> $\mathbb{P}(\overline{A} \cap B) = \mathbb{P}(B) - \mathbb{P}(A)\mathbb{P}(B) = \mathbb{P}(\overline{A})\mathbb{P}(B)$.

## Question

On tire une carte d'un jeu de 52 cartes. Quelle est la probabilité de tirer un as ?

- [ ] $\dfrac{1}{52}$
- [x] $\dfrac{1}{13}$
- [ ] $\dfrac{1}{4}$
- [ ] $\dfrac{4}{13}$

> Il y a 4 as : $\dfrac{4}{52}$.

## Question

Dans une classe de 30 élèves, 18 sont des filles, dont 6 portent des lunettes. On choisit une fille au hasard. Quelle est la probabilité qu'elle porte des lunettes ?

- [ ] $\dfrac{1}{5}$
- [x] $\dfrac{1}{3}$
- [ ] $\dfrac{6}{30}$
- [ ] $\dfrac{3}{5}$

> $\mathbb{P}(L \mid F) = \dfrac{6}{18}$.

## Question

Si $A \subset B$ et $\mathbb{P}(B) > 0$, que vaut $\mathbb{P}(A \mid B)$ ?

- [ ] $\mathbb{P}(A)$
- [x] $\dfrac{\mathbb{P}(A)}{\mathbb{P}(B)}$
- [ ] $\mathbb{P}(B)$
- [ ] $1$

> $A \cap B = A$.

## Question

Sur un arbre pondéré, un nœud a deux branches ; l'une porte $0{,}35$. Que porte l'autre ?

- [ ] $0{,}35$
- [x] $0{,}65$
- [ ] $1{,}35$
- [ ] On ne peut pas savoir

> Les probabilités des branches issues d'un même nœud ont une somme égale à $1$.

## Question

On sait que $\mathbb{P}(A \mid B) = 0{,}8$. Que vaut $\mathbb{P}(\overline{A} \mid B)$ ?

- [ ] $0{,}8$
- [x] $0{,}2$
- [ ] $1{,}8$
- [ ] Il faut connaître $\mathbb{P}(B)$

> Sachant $B$, on a toujours $\mathbb{P}(\overline{A} \mid B) = 1 - \mathbb{P}(A \mid B)$.

## Question

$\mathbb{P}(B) = 0{,}3$, $\mathbb{P}(A \mid B) = 0{,}5$ et $\mathbb{P}(A \mid \overline{B}) = 0{,}2$. Que vaut $\mathbb{P}(A)$ ?

- [ ] $0{,}7$
- [x] $0{,}29$
- [ ] $0{,}35$
- [ ] $0{,}15$

> Probabilités totales : $0{,}3 \times 0{,}5 + 0{,}7 \times 0{,}2 = 0{,}15 + 0{,}14 = 0{,}29$.

## Question

$A$ et $B$ sont deux événements incompatibles de probabilités non nulles. Que peut-on affirmer ?

- [ ] Ils sont indépendants
- [x] Ils ne sont pas indépendants
- [ ] $\mathbb{P}(A \cup B) = \mathbb{P}(A)\,\mathbb{P}(B)$
- [ ] $\mathbb{P}(A \mid B) = \mathbb{P}(A)$

> $\mathbb{P}(A \cap B) = 0$ alors que $\mathbb{P}(A)\,\mathbb{P}(B) > 0$.
