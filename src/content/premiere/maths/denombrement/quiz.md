---
titre: Quiz — Dénombrement
demo: false
---

## Question

Combien de parties a un ensemble qui contient exactement $4$ éléments ?

- [ ] $4$
- [ ] $8$
- [x] $16$
- [ ] $24$

> Le nombre de parties d’un ensemble à $n$ éléments est $2^n$. Ici $n = 4$ : $2^4 = 16$ parties (parmi elles : l’ensemble vide, les $4$ singletons, les $6$ paires, les $4$ triplets, et l’ensemble entier : $1 + 4 + 6 + 4 + 1 = 16$).

## Question

On doit classer $3$ élèves parmi $5$ (1er, 2e, 3e). Combien de classements possibles ?

- [ ] $\dbinom{5}{3} = 10$
- [x] $A_5^3 = 60$
- [ ] $5^3 = 125$
- [ ] $5! = 120$

> L’ordre compte (1er, 2e, 3e) et aucun élève ne peut être classé deux fois : c’est un arrangement sans répétition. $A_5^3 = 5 \times 4 \times 3 = 60$. ($\dbinom{5}{3} = 10$ ne compte que les **groupes** de 3 élèves, sans classement.)

## Question

Combien de comités de $3$ personnes peut-on former avec $7$ personnes différentes (l’ordre n’a pas d’importance) ?

- [x] $\dbinom{7}{3} = 35$
- [ ] $A_7^3 = 210$
- [ ] $7^3 = 343$
- [ ] $2^7 = 128$

> Former un comité, c’est **sélectionner** $3$ personnes sans les classer : combinaison. $\dbinom{7}{3} = \dfrac{7 \times 6 \times 5}{3 \times 2 \times 1} = 35$.

## Question

Quel est le coefficient de $x^3$ dans le développement de $(1 + x)^5$ ?

- [ ] $5$
- [ ] $15$
- [x] $10$
- [ ] $20$

> D’après la formule du binôme de Newton, le coefficient de $x^k$ dans $(1+x)^n$ est $\dbinom{n}{k}$. Ici $\dbinom{5}{3} = \dfrac{5 \times 4 \times 3}{3 \times 2 \times 1} = 10$.

## Question

Combien de codes à $4$ chiffres (de $0$ à $9$, répétitions autorisées) peut-on former ?

- [ ] $A_{10}^4=5\,040$
- [x] $10^4=10\,000$
- [ ] $\dbinom{10}{4}=210$
- [ ] $4^{10}$

> Chaque position peut recevoir l’un des $10$ chiffres, avec répétition et ordre : c’est une $4$-liste, $10^4$.

## Question

Que vaut $5!$ ?

- [ ] $25$
- [ ] $15$
- [x] $120$
- [ ] $60$

> $5!=5\times4\times3\times2\times1=120$.

## Question

Que vaut $\dbinom{8}{3}$ ?

- [ ] $336$
- [x] $56$
- [ ] $24$
- [ ] $40$

> $\dbinom{8}{3}=\dfrac{8\times7\times6}{3\times2\times1}=\dfrac{336}{6}=56$.

## Question

Combien de parties non vides a un ensemble à $5$ éléments ?

- [ ] $32$
- [x] $31$
- [ ] $25$
- [ ] $5$

> Il y a $2^5=32$ parties en tout, dont l’ensemble vide : $32-1=31$ parties non vides.

## Question

Quelle égalité est toujours vraie ?

- [x] $\dbinom{n}{p}=\dbinom{n}{n-p}$
- [ ] $\dbinom{n}{p}=\dbinom{n}{p+1}$
- [ ] $\dbinom{n}{p}=A_n^p$
- [ ] $\dbinom{n}{0}=0$

> Choisir les $p$ éléments retenus revient à choisir les $n-p$ éléments laissés de côté. Par ailleurs $\dbinom{n}{0}=1$.

## Question

Quelle relation lie arrangements et combinaisons ?

- [ ] $A_n^p=\dbinom{n}{p}+p!$
- [x] $A_n^p=\dbinom{n}{p}\times p!$
- [ ] $\dbinom{n}{p}=A_n^p\times p!$
- [ ] $A_n^p=n^p$

> Un arrangement, c’est choisir $p$ éléments (combinaison) puis les classer ($p!$ façons).

## Question

Il y a $3$ chemins de $M$ à $N$, puis $2$ chemins de $N$ à $P$. Combien de trajets de $M$ à $P$ passent par $N$ ?

- [ ] $5$
- [x] $6$
- [ ] $9$
- [ ] $8$

> Les choix sont successifs : on multiplie, $3\times2=6$ (principe multiplicatif).

## Question

Un restaurant propose $4$ entrées ou $3$ soupes en début de repas (on en prend une seule). Combien de choix de début de repas ?

- [ ] $12$
- [x] $7$
- [ ] $1$
- [ ] $24$

> On prend une entrée **ou** une soupe : les cas sont exclusifs, on additionne, $4+3=7$.

## Question

Dans une classe, $20$ élèves font de l’anglais, $15$ de l’espagnol et $8$ font les deux. Combien d’élèves font au moins l’une des deux langues ?

- [ ] $35$
- [x] $27$
- [ ] $43$
- [ ] $23$

> $\text{Card}(A\cup B)=20+15-8=27$ : on retire ceux qui sont comptés deux fois.

## Question

Quel est le développement de $(a+b)^3$ ?

- [ ] $a^3+b^3$
- [ ] $a^3+2ab+b^3$
- [x] $a^3+3a^2b+3ab^2+b^3$
- [ ] $a^3+3ab+b^3$

> Les coefficients sont $\dbinom{3}{0}=1$, $\dbinom{3}{1}=3$, $\dbinom{3}{2}=3$, $\dbinom{3}{3}=1$.

## Question

Quelle est la somme des coefficients du développement de $(a+b)^6$ ?

- [ ] $36$
- [ ] $6$
- [x] $64$
- [ ] $720$

> On remplace $a$ et $b$ par $1$ : $(1+1)^6=2^6=64$.

## Question

Quel est le coefficient de $x^4$ dans le développement de $(2+x)^6$ ?

- [ ] $15$
- [x] $60$
- [ ] $240$
- [ ] $30$

> Le terme est $\dbinom{6}{4}\times2^{2}\times x^4=15\times4\,x^4=60x^4$ : il ne faut pas oublier la puissance de $2$.

## Question

Combien de segments peut-on tracer entre $6$ points dont trois ne sont jamais alignés ?

- [ ] $30$
- [x] $15$
- [ ] $36$
- [ ] $12$

> Un segment est une paire de points, sans ordre : $\dbinom{6}{2}=\dfrac{6\times5}{2}=15$.

## Question

De combien de façons peut-on ranger $4$ livres différents sur une étagère ?

- [ ] $16$
- [ ] $4$
- [x] $24$
- [ ] $256$

> On classe les $4$ livres : $4!=4\times3\times2\times1=24$ rangements.

## Question

Parmi $8$ finalistes, combien de façons de distribuer les médailles d’or, d’argent et de bronze (une par élève au plus) ?

- [ ] $56$
- [x] $336$
- [ ] $512$
- [ ] $24$

> L’ordre compte et il n’y a pas de répétition : $A_8^3=8\times7\times6=336$.

## Question

Quelle situation se dénombre avec une combinaison ?

- [ ] Former des mots de $3$ lettres distinctes
- [ ] Élire un président et un trésorier
- [x] Tirer simultanément $5$ cartes dans un jeu de $32$
- [ ] Composer un code de carte bancaire

> Un tirage **simultané** ne tient pas compte de l’ordre et n’a pas de répétition : $\dbinom{32}{5}$. Les autres situations font intervenir l’ordre.
