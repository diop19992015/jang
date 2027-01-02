---
titre: Listes, arrangements et combinaisons
difficulte: 1
type: entrainement
indices:
  - Pour chaque question, pose-toi : l’ordre compte-t-il ? la répétition est-elle autorisée ?
  - Pour les comités, utilise $\dbinom{n}{p} = \dfrac{n!}{p!(n-p)!}$.
  - Pour les mots, distingue le cas « lettres distinctes » du cas « répétition autorisée ».
---

## Énoncé

Une école organise un concours avec $8$ élèves finalistes.

1. Combien de **médailles** (or, argent, bronze) peut-on distribuer si chaque élève peut recevoir au plus une médaille ? (L’ordre or/argent/bronze compte.)
2. Combien de **comités de $4$ personnes** peut-on former parmi ces $8$ élèves, si l’ordre dans le comité n’a pas d’importance ?
3. Combien de **mots de 3 lettres** peut-on former avec les lettres $A$, $B$, $C$, $D$, $E$ si les répétitions sont autorisées ?
4. Combien de **mots de 3 lettres** peut-on former avec les lettres $A$, $B$, $C$, $D$, $E$ si les lettres doivent être **distinctes** et l’ordre compte ?
5. Combien de **groupes de 3 lettres distinctes** (sans ordre) peut-on former avec les lettres $A$, $B$, $C$, $D$, $E$ ? Comparer au résultat précédent.
6. Parmi les $8$ finalistes, on choisit $2$ élèves pour une mission. Combien de paires possibles ?

## Solution

**1. Distribution des médailles.**

Il faut classer $3$ élèves distincts parmi $8$ (1er = or, 2e = argent, 3e = bronze) : l’ordre compte et un élève ne peut pas recevoir deux médailles. C’est un **arrangement** :
$$
A_8^3 = 8 \times 7 \times 6 = \boxed{336}
$$

*Interprétation :* 8 choix pour l’or, puis 7 pour l’argent (l’or n’est plus disponible), puis 6 pour le bronze : $8 \times 7 \times 6 = 336$ (principe multiplicatif).

**2. Comités de 4 personnes.**

Un comité est un groupe **sans classement** : c’est une **combinaison** de 4 personnes parmi 8 :
$$
\binom{8}{4} = \frac{8!}{4!\,4!} = \frac{8 \times 7 \times 6 \times 5}{4 \times 3 \times 2 \times 1} = \frac{1680}{24} = \boxed{70}
$$

**3. Mots de 3 lettres avec répétition.**

Chaque position peut être remplie par l’une des $5$ lettres, et les répétitions sont autorisées : c’est une **p-liste** de longueur $3$ sur $5$ lettres :
$$
5^3 = \boxed{125}
$$

*Exemples :* $AAA$, $ABC$, $EEE$… Chaque mot est un chemin de 3 étapes à 5 branches.

**4. Mots de 3 lettres sans répétition, ordre compté.**

Les lettres sont distinctes et l’ordre compte : c’est un **arrangement** de $3$ lettres parmi $5$ :
$$
A_5^3 = 5 \times 4 \times 3 = \boxed{60}
$$

**5. Groupes de 3 lettres (sans ordre).**

Un groupe sans classement : **combinaison** :
$$
\binom{5}{3} = \frac{5!}{3!\,2!} = \frac{5 \times 4}{2 \times 1} = \boxed{10}
$$

*Comparaison :* on trouve $60$ mots (ordre compté) contre $10$ groupes (sans ordre) : le rapport est $60 = 10 \times 3!$, ce qui est cohérent puisque chaque groupe de 3 lettres se classe de $3! = 6$ manières différentes.

**6. Paires parmi 8 élèves.**

Choisir $2$ personnes parmi $8$ sans les classer : combinaison de $2$ parmi $8$ :
$$
\binom{8}{2} = \frac{8 \times 7}{2 \times 1} = \boxed{28}
$$

:::remarque La question de méthode
Avant tout calcul, écris sur ta copie : « ordre : oui/non ; répétition : oui/non ». Cela suffit à choisir entre $n^p$, $A_n^p$ et $\dbinom{n}{p}$ — et c'est souvent un point de barème.
:::
