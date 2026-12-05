---
titre: Quiz — Dénombrement
demo: false
---

## Question

Combien de parties a un ensemble qui contient exactement $4$ éléments ?

- [ ] $4$
- [x] $16$
- [ ] $8$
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

- [ ] $A_7^3 = 210$
- [ ] $7^3 = 343$
- [x] $\dbinom{7}{3} = 35$
- [ ] $2^7 = 128$

> Former un comité, c’est **sélectionner** $3$ personnes sans les classer : combinaison. $\dbinom{7}{3} = \dfrac{7 \times 6 \times 5}{3 \times 2 \times 1} = 35$.

## Question

Quel est le coefficient de $x^3$ dans le développement de $(1 + x)^5$ ?

- [ ] $5$
- [ ] $15$
- [x] $10$
- [ ] $20$

> D’après la formule du binôme de Newton, le coefficient de $x^k$ dans $(1+x)^n$ est $\dbinom{n}{k}$. Ici $\dbinom{5}{3} = \dfrac{5 \times 4 \times 3}{3 \times 2 \times 1} = 10$.
