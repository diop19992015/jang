---
titre: Quiz — Probabilité
demo: false
---

## Question

On lance un dé non truqué une fois. Que vaut la probabilité d'obtenir un nombre premier ?

- [ ] $\dfrac{1}{3}$
- [ ] $\dfrac{2}{3}$
- [ ] $\dfrac{1}{6}$
- [x] $\dfrac{1}{2}$

> Les issues sont $\{1\,;\,2\,;\,3\,;\,4\,;\,5\,;\,6\}$, soit $6$ issues équiprobables. Les nombres premiers parmi elles sont $2$, $3$ et $5$ : $\mathrm{card}(A) = 3$. Donc $\mathbb{P}(A) = \dfrac{3}{6} = \dfrac{1}{2}$.

## Question

Deux dés sont lancés. Quelle est la probabilité que la somme soit égale à $7$ ?

- [ ] $\dfrac{1}{11}$
- [x] $\dfrac{1}{6}$
- [ ] $\dfrac{1}{36}$
- [ ] $\dfrac{6}{11}$

> L'univers est l'ensemble des $36$ couples $(d_1\,;\,d_2)$ équiprobables. Les issues donnant la somme $7$ sont $(1\,;6), (2\,;5), (3\,;4), (4\,;3), (5\,;2), (6\,;1)$ : soit $6$ issues. Donc $\mathbb{P} = \dfrac{6}{36} = \dfrac{1}{6}$.

## Question

$\mathbb{P}(A) = 0{,}3$ et $\mathbb{P}(B) = 0{,}5$, avec $A \cap B = \varnothing$. Que vaut $\mathbb{P}(A \cup B)$ ?

- [x] $0{,}8$
- [ ] $1{,}5$
- [ ] $0{,}2$
- [ ] $0{,}15$

> Les événements sont disjoints (intersection vide), donc leurs probabilités s'ajoutent : $\mathbb{P}(A \cup B) = 0{,}3 + 0{,}5 = 0{,}8$. Sans la condition $A \cap B = \varnothing$, il faudrait soustraire $\mathbb{P}(A \cap B)$.

## Question

Une urne contient $4$ boules rouges et $6$ boules bleues. On tire une boule au hasard. Que vaut la probabilité de ne pas tirer une boule rouge ?

- [ ] $\dfrac{2}{5}$
- [x] $\dfrac{3}{5}$
- [ ] $\dfrac{1}{2}$
- [ ] $\dfrac{4}{10}$

> $\mathbb{P}(\text{rouge}) = \dfrac{4}{10} = \dfrac{2}{5}$, donc $\mathbb{P}(\text{pas rouge}) = 1 - \dfrac{2}{5} = \dfrac{3}{5}$, ce qui correspond aux $6$ boules bleues : $\dfrac{6}{10} = \dfrac{3}{5}$.

## Question

Qu'appelle-t-on l'univers d'une expérience aléatoire ?

- [ ] L'issue la plus probable
- [x] L'ensemble de toutes les issues possibles
- [ ] Un événement impossible
- [ ] La probabilité de l'événement certain

> On le note souvent $E$ (ou $\Omega$) ; ses éléments sont les issues.

## Question

On lance deux dés. Combien l'univers comporte-t-il d'issues équiprobables ?

- [ ] $11$
- [ ] $12$
- [x] $36$
- [ ] $6$

> On décrit les couples $(d_1\,;d_2)$ : $6\times6=36$. Les $11$ sommes possibles ne sont pas équiprobables.

## Question

Quelle formule donne $\mathbb{P}(A)$ dans une situation d'équiprobabilité ?

- [ ] $\mathrm{card}(A)\times\mathrm{card}(E)$
- [x] $\dfrac{\mathrm{card}(A)}{\mathrm{card}(E)}$
- [ ] $\dfrac{\mathrm{card}(E)}{\mathrm{card}(A)}$
- [ ] $1-\mathrm{card}(A)$

> Nombre de cas favorables divisé par nombre de cas possibles.

## Question

Que vaut la probabilité de l'événement impossible ?

- [x] $0$
- [ ] $1$
- [ ] $\dfrac12$
- [ ] Elle n'existe pas

> $\mathbb{P}(\varnothing)=0$ et $\mathbb{P}(E)=1$.

## Question

Si $\mathbb{P}(A)=0{,}35$, que vaut $\mathbb{P}(\overline A)$ ?

- [ ] $0{,}35$
- [x] $0{,}65$
- [ ] $1{,}35$
- [ ] $0$

> $\mathbb{P}(\overline A)=1-\mathbb{P}(A)=1-0{,}35=0{,}65$.

## Question

$\mathbb{P}(A)=0{,}5$, $\mathbb{P}(B)=0{,}4$ et $\mathbb{P}(A\cap B)=0{,}2$. Que vaut $\mathbb{P}(A\cup B)$ ?

- [ ] $0{,}9$
- [x] $0{,}7$
- [ ] $0{,}2$
- [ ] $1{,}1$

> $\mathbb{P}(A\cup B)=0{,}5+0{,}4-0{,}2=0{,}7$.

## Question

On tire une carte dans un jeu de $52$ cartes. Quelle est la probabilité de tirer un as ou un pique ?

- [ ] $\dfrac{17}{52}$
- [x] $\dfrac{4}{13}$
- [ ] $\dfrac{1}{52}$
- [ ] $\dfrac{1}{4}$

> $\dfrac{4}{52}+\dfrac{13}{52}-\dfrac{1}{52}=\dfrac{16}{52}=\dfrac4{13}$ : l'as de pique ne doit être compté qu'une fois.

## Question

Une urne contient $3$ boules rouges, $5$ bleues et $2$ vertes. Quelle est la probabilité de tirer une boule rouge ?

- [ ] $\dfrac13$
- [x] $\dfrac{3}{10}$
- [ ] $\dfrac35$
- [ ] $\dfrac{1}{10}$

> On compte les boules ($3$ sur $10$), pas les couleurs.

## Question

Que signifient deux événements **incompatibles** ?

- [ ] Ils ont la même probabilité
- [x] Ils ne peuvent pas se réaliser en même temps : $A\cap B=\varnothing$
- [ ] Leur réunion est l'univers
- [ ] Ils sont contraires l'un de l'autre

> Deux événements contraires sont incompatibles, mais la réciproque est fausse.

## Question

On lance un dé non truqué. Quelle est la probabilité d'obtenir un nombre au moins égal à $5$ ?

- [ ] $\dfrac12$
- [x] $\dfrac13$
- [ ] $\dfrac16$
- [ ] $\dfrac23$

> Les issues favorables sont $5$ et $6$ : $\dfrac26=\dfrac13$.

## Question

On lance deux dés. Quelle est la probabilité que la somme soit supérieure ou égale à $10$ ?

- [ ] $\dfrac{1}{12}$
- [x] $\dfrac16$
- [ ] $\dfrac{3}{11}$
- [ ] $\dfrac14$

> Les couples favorables sont $(4;6),(5;5),(6;4),(5;6),(6;5),(6;6)$ : $\dfrac{6}{36}=\dfrac16$.

## Question

On tire deux boules avec remise dans une urne où la probabilité de tirer une rouge est $\dfrac12$. Quelle est la probabilité de tirer deux rouges ?

- [ ] $1$
- [x] $\dfrac14$
- [ ] $\dfrac12$
- [ ] $\dfrac18$

> Avec remise, les tirages se font dans les mêmes conditions : $\dfrac12\times\dfrac12=\dfrac14$.

## Question

On lance deux fois une pièce équilibrée. Quelle est la probabilité d'obtenir au moins un pile ?

- [ ] $\dfrac12$
- [x] $\dfrac34$
- [ ] $\dfrac14$
- [ ] $1$

> Par le complémentaire : $1-\mathbb{P}(FF)=1-\dfrac14=\dfrac34$.

## Question

Dans une classe, $40\,\%$ des élèves sont des filles, dont $30\,\%$ portent des lunettes ; $20\,\%$ des garçons portent des lunettes. Quelle est la probabilité qu'un élève tiré au hasard porte des lunettes ?

- [ ] $0{,}5$
- [x] $0{,}24$
- [ ] $0{,}12$
- [ ] $0{,}25$

> $0{,}4\times0{,}3+0{,}6\times0{,}2=0{,}12+0{,}12=0{,}24$.

## Question

Une urne contient $3$ rouges sur $10$ boules. On tire deux boules **sans remise**. Quelle est la probabilité d'obtenir deux rouges ?

- [ ] $\dfrac{9}{100}$
- [x] $\dfrac{1}{15}$
- [ ] $\dfrac{3}{10}$
- [ ] $\dfrac{6}{10}$

> Après une rouge, il reste $2$ rouges sur $9$ boules : $\dfrac3{10}\times\dfrac29=\dfrac{6}{90}=\dfrac1{15}$.

## Question

Sous quelle forme faut-il donner une probabilité exacte au BAC ?

- [ ] Toujours en pourcentage
- [x] De préférence en fraction irréductible (une valeur décimale peut suivre)
- [ ] Toujours arrondie à l'unité
- [ ] Sous forme d'un nombre supérieur à $1$

> Par exemple, on simplifie $\dfrac{12}{36}$ en $\dfrac13$.
