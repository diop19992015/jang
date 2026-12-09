---
titre: Quiz — BAC 2024 Mathématiques (S1, S3)
demo: false
---

## Question

Dans le cube $OABCGDEF$ d'arête 1 du repère $(O\,;\,\overrightarrow{OA},\overrightarrow{OC},\overrightarrow{OG})$, quelle est l'équation cartésienne du plan $(AGC)$ ?

- [ ] $x - y + z - 1 = 0$
- [x] $x + y + z - 1 = 0$
- [ ] $x + y + z + 1 = 0$
- [ ] $2x + 2y + 2z = 0$

> On a $\overrightarrow{AG}(-1;0;1)$ et $\overrightarrow{AC}(-1;1;0)$, d'où $\overrightarrow{AG}\wedge\overrightarrow{AC} = (-1;-1;-1)$, un vecteur normal au plan. En prenant $A(1;0;0)$, la condition $\overrightarrow{AM}\cdot\overrightarrow{n}=0$ donne $x+y+z-1=0$. Les autres équations ne vérifient pas $A$, ou bien leur vecteur normal n'est pas colinéaire à $(-1;-1;-1)$.

## Question

Quel est le PGCD de $a = 57370$ et $b = 104275$, et que permet-il de conclure pour $57370x + 104275y = 5$ ?

- [ ] PGCD = 1 : l'équation n'admet aucune solution dans $\mathbb{Z}\times\mathbb{Z}$
- [ ] PGCD = 57370 : l'équation admet une unique solution
- [x] PGCD = 5 : l'équation admet des solutions dans $\mathbb{Z}\times\mathbb{Z}$, car 5 est multiple du PGCD
- [ ] PGCD = 5 : l'équation n'admet aucune solution, car 5 n'est pas premier avec 57370

> L'algorithme d'Euclide donne $\text{PGCD}(57370\,;\,104275) = 5$. D'après le théorème de Bézout, $ax+by=5$ est résoluble dans $\mathbb{Z}\times\mathbb{Z}$ si et seulement si le PGCD divise 5 : c'est le cas. Les autres réponses inversent le sens de Bézout ou confondent PGCD et plus petit des deux nombres.

## Question

Deux commerçantes paient des articles à 5 francs avec $S_1 = \overline{1x00y2}_8$ et $S_2 = \overline{x1y003}_7$. Quelles sont les valeurs de $x$ et $y$ qui permettent de dépenser tout le montant ?

- [ ] $x = 1$ et $y = 8$
- [ ] $x = 3$ et $y = 6$
- [x] $x = 6$ et $y = 3$
- [ ] $x = 5$ et $y = 0$

> Dépenser tout le montant impose $S_1 \equiv 0 \pmod{5}$ et $S_2 \equiv 0 \pmod{5}$, soit le système $x+3y \equiv 0$ et $2x+3y+4 \equiv 0$ modulo 5, dont le corrigé officiel tire $x=6$ et $y=3$ : alors $S_1 = 57370$ et $S_2 = 104275$, montants multiples de 5. Les autres couples ne vérifient pas les deux congruences simultanément.

## Question

Pour la partie C, $F_n(\theta) = \displaystyle\int_{0}^{1+\sin\theta}\varphi_n(t)\,dt$ avec $\varphi_n(t) = t^n\sqrt{t(2-t)}$. Quelle est $F_n'(\theta)$ ?

- [ ] $F_n'(\theta) = \sin\theta \times \varphi_n(1+\sin\theta)$
- [ ] $F_n'(\theta) = \cos\theta \times \varphi_n(\theta)$
- [x] $F_n'(\theta) = \cos\theta \times \varphi_n(1+\sin\theta)$
- [ ] $F_n'(\theta) = \cos\theta \times \varphi_n(1+\sin\theta) + \varphi_n(\theta)$

> On écrit $F_n = \psi_n \circ U$ avec $\psi_n(x)=\int_0^x\varphi_n(t)\,dt$ et $U(\theta)=1+\sin\theta$ : la formule de dérivation d'une intégrale à borne variable (ou la dérivée d'une composée) donne $F_n'(\theta)=U'(\theta)\,\psi_n'(U(\theta))=\cos\theta \times \varphi_n(1+\sin\theta)$. Les autres options oublient $U'=\cos\theta$, évaluent mal la borne ou ajoutent un terme parasite.
