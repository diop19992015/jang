---
titre: Systèmes d’équations et d’inéquations
accroche: Systèmes de 3 ou 4 équations (pivot de Gauss) · Systèmes d’inéquations à 2 inconnues · Problèmes d’optimisation
series: L1a, L1b, L'1, L2, LA, STEG
ordre: 1
duree: 45
demo: false
objectifs:
  - Systèmes de 3 ou 4 équations (pivot de Gauss)
  - Systèmes d’inéquations à 2 inconnues
  - Problèmes d’optimisation
---

:::remarque À quoi ça sert au BAC ?
Résoudre un système linéaire par le pivot de Gauss et exploiter un système d’inéquations à deux inconnues sont des compétences attendues dans presque tous les sujets de maths au BAC : elles servent en algèbre, en géométrie (système d’équations de droites ou de plans) et en gestion (programmation linéaire, problème d’optimisation). Un exercice de systèmes est un « point facile » qu’il faut gagner à tous les coups.
:::

## Rappels : solution d’un système

:::definition Solution d’un système
Un **système d’équations** est un ensemble d’équations à vérifier simultanément. Un **couple** $(x\,;\,y)$ (ou un $n$-uplet) est une **solution** du système s’il vérifie toutes les équations à la fois.

Système à deux équations et deux inconnues :
$$
\begin{cases}
2x + y = 5 \\
x - y = 1
\end{cases}
$$
:::

:::methode Les trois cas possibles
1. **Un seul couple solution** : le système est *compatible déterminé* (les droites se coupent en un point).
2. **Une infinité de solutions** : le système est *compatible indéterminé* (les équations sont équivalentes, les droites sont confondues).
3. **Aucune solution** : le système est *incompatible* (droites parallèles distinctes).
:::

:::exemple Résolution par combinaison linéaire
$$
\begin{cases}
2x + y = 5 & (1) \\
x - y = 1 & (2)
\end{cases}
$$

On additionne (1) et (2) : $3x = 6$, donc $x = 2$. En remplaçant dans (2) : $2 - y = 1$, donc $y = 1$. Solution : $(2\,;\,1)$.
:::

## Le pivot de Gauss

Le pivot de Gauss est la méthode systématique pour résoudre un système de 3 ou 4 équations. On transforme le système en un système équivalent de forme *échelonnée*, en effectuant uniquement des opérations élémentaires.

:::formule Opérations élémentaires autorisées
- **Permuter** deux équations.
- **Multiplier** une équation par un réel non nul.
- **Ajouter** à une équation un multiple d’une autre équation.

Ces trois opérations ne changent **jamais** l’ensemble des solutions.
:::

:::methode Méthode du pivot de Gauss
1. Écrire le **tableau augmenté** du système (coefficients + second membre).
2. Choisir un **pivot** (un coefficient non nul) et utiliser les opérations élémentaires pour avoir $1$ en position de pivot.
3. Annuler les coefficients situés **sous** le pivot (élimination vers le bas).
4. Recommencer avec le pivot suivant (colonne suivante, ligne suivante).
5. Une fois la forme triangulaire obtenue, **remonter** : calculer la dernière inconnue, puis les autres par substitution.
6. Relire le système : on obtient les valeurs des inconnues une par une, ou bien on constate une contradiction ($0 = c$ avec $c \neq 0$) ou une liberté (variable libre).
:::

:::exemple Système de 3 équations
$$
\begin{cases}
x + y + z = 6 & (1) \\
2x - y + z = 3 & (2) \\
x + 2y - z = 2 & (3)
\end{cases}
$$

**Étape 1** : on élimine $x$ dans (2) et (3) :
- $(2) - 2 \times (1)$ donne $-3y - z = -9$, soit $3y + z = 9$ $(2')$
- $(3) - (1)$ donne $y - 2z = -4$ $(3')$

**Étape 2** : on traite le petit système $(2')$, $(3')$. On multiplie $(3')$ par $3$ : $3y - 6z = -12$, puis on soustrait $(2')$ : $-7z = -21$, donc $z = 3$.

**Étape 3** : remontée. Dans $(2')$ : $3y + 3 = 9$, donc $y = 2$. Dans (1) : $x + 2 + 3 = 6$, donc $x = 1$.

Solution unique : $(1\,;\,2\,;\,3)$.
:::

:::piege Le cas d’échec à repérer
Si une étape produit une ligne « $0 \quad 0 \quad 0 \mid c$ » avec $c \neq 0$, cela signifie $0 = c$ : le système est **incompatible**, il n’a aucune solution. Si la dernière ligne devient « $0 \quad 0 \quad 0 \mid 0$ », une inconnue reste libre : il y a **une infinité** de solutions, qu’on exprime avec un paramètre $t$.
:::

:::erreur Erreurs qui coûtent des points
1. Effectuer une opération sur un seul membre de l’équation (il faut agir sur la **ligne entière** du tableau).
2. Oublier de modifier le second membre quand on remplace une équation.
3. Conclure « une infinité de solutions » sans préciser le paramètre $t$ et son domaine.
:::

## Systèmes de 4 équations

La démarche est identique : on avance colonne par colonne, on obtient un tableau triangulaire, puis on remonte. Par exemple, avec les inconnues $x_1$, $x_2$, $x_3$, $x_4$ (une colonne chacune), le tableau augmenté triangulaire

$$
\left(
\begin{array}{cccc|c}
1 & 2 & -1 & 1 & 3 \\
0 & 1 & 3 & -1 & 2 \\
0 & 0 & 1 & 4 & 1 \\
0 & 0 & 0 & 1 & -2
\end{array}
\right)
$$

se lit en remontant : $x_4 = -2$ ; puis $x_3 = 1 - 4x_4 = 9$ ; puis $x_2 = 2 - 3x_3 + x_4 = -27$ ; enfin $x_1 = 3 - 2x_2 + x_3 - x_4 = 68$. Un système de 4 équations « bien » posé dans un sujet de BAC est souvent choisi pour admettre une solution unique : la vérification du résultat dans les équations initiales est un réflexe à acquérir.

:::remarque Vérification obligatoire
Une fois le candidat solution trouvé, remplace $x$, $y$, $z$ (etc.) dans les équations **initiales**. C’est à ce moment que les fautes de calcul apparaissent — et qu’on peut les corriger avant le correcteur.
:::

## Systèmes d’inéquations à deux inconnues

:::definition Ensemble de solutions
L’ensemble des solutions d’un système d’inéquations est l’**intersection** des ensembles de solutions de chaque inéquation : on garde les points qui vérifient **toutes** les inéquations à la fois.
:::

:::methode Méthode graphique en 4 étapes
1. Tracer la droite frontière $ax + by = c$ (trait **plein** si l’inéquation est $\leq$ ou $\geq$, trait **pointillé** si elle est strictement $<$ ou $>$).
2. Déterminer de quel côté se trouve la zone : tester un point simple, par exemple $O(0\,;\,0)$, dans l’inéquation.
3. Répéter pour chaque inéquation.
4. L’ensemble des solutions est la partie commune à toutes les zones (la **zone admissible**), en tenant compte des contraintes $x \geq 0$, $y \geq 0$ si l’énoncé les donne.
:::

:::exemple Deux inéquations
$$
\begin{cases}
x + y \leq 4 \\
x - y \geq 0
\end{cases}
$$

La droite $x + y = 4$ est en trait plein ; le point $O(0\,;\,0)$ vérifie $0 \leq 4$ : la zone est le demi-plan **sous** cette droite, du côté de $O$.

La droite $x - y = 0$ (soit $y = x$) est en trait plein, mais elle **passe par $O$** : on teste un autre point, par exemple $(1\,;\,0)$. Comme $1 - 0 = 1 \geq 0$, la zone est le demi-plan **sous** la droite $y = x$.

La zone admissible est la partie du plan située sous les deux droites. Si l’on ajoute la contrainte $y \geq 0$, c’est le triangle de sommets $O(0\,;\,0)$, $(4\,;\,0)$ et $(2\,;\,2)$.
:::

:::piege Frontières incluses ou exclues
Si l’énoncé écrit $x + y < 4$, la droite est **pointillée** et les points de cette droite n’appartiennent pas à la solution. Un croisement de zones n’est admissible que si toutes les frontières strictes sont respectées.
:::

## Problèmes d’optimisation (programmation linéaire)

De nombreux sujets de BAC demandent de **maximiser** ou **minimiser** une grandeur $S$ (profit, coût, aire…) sous des contraintes linéaires.

:::methode Méthode en 5 étapes
1. **Poser les variables** : nommer les inconnues avec leur unité.
2. **Écrire les contraintes** : traduire chaque phrase de l’énoncé en inéquation (souvent $x \geq 0$, $y \geq 0$).
3. **Construire la zone admissible** : méthode graphique.
4. **Écrire la fonction objectif** $S(x\,;\,y)$ à optimiser.
5. **Tester les sommets** : un théorème fondamental garantit que l’extremum d’une fonction linéaire sur un polygone convexe est **atteint à un sommet**. On compare les valeurs de $S$ en tous les sommets et on conclut.
:::

:::exemple Production maximale
Une entreprise fabrique deux produits $A$ et $B$. Chaque unité de $A$ rapporte $3$ millions, chaque unité de $B$ rapporte $5$ millions. Les contraintes d’atelier donnent :
$$
\begin{cases}
x + 2y \leq 10 \\
2x + y \leq 8 \\
x \geq 0,\ y \geq 0
\end{cases}
$$

Les sommets de la zone sont $(0\,;\,0)$, $(4\,;\,0)$, $(0\,;\,5)$ et le point d’intersection de $x + 2y = 10$ et $2x + y = 8$ : on résout le système et l’on trouve $(2\,;\,4)$.

Profit $S = 3x + 5y$ :
- $S(0\,;\,0) = 0$
- $S(4\,;\,0) = 12$
- $S(0\,;\,5) = 25$
- $S(2\,;\,4) = 6 + 20 = 26$

Le profit maximal est $26$ millions, obtenu pour $x = 2$ et $y = 4$.
:::

:::remarque Le sommet optimal se vérifie
Même si le théorème est acquis, le correcteur attend le **tableau comparatif** des valeurs de $S$ en chaque sommet : c’est lui qui justifie la réponse finale.
:::

## Écriture rigoureuse d’une solution

Pour un sujet de BAC, la rédaction attendue comprend toujours :
- le système posé à partir de l’énoncé (variables, unités) ;
- la méthode annoncée (« on applique le pivot de Gauss » ou « méthode graphique ») ;
- les calculs intermédiaires justifiés (opérations élémentaires effectuées) ;
- la conclusion **phrase complète** avec unités.

:::exemple Formulation de conclusion
« Le profit maximal est de 26 millions, atteint pour la fabrication de 2 unités du produit A et 4 unités du produit B. »
:::

## Ce qu’il faut retenir

- Un système se résout par **combinaison linéaire** (petits systèmes) ou par le **pivot de Gauss** (3 ou 4 équations).
- Trois opérations élémentaires seulement : permuter, multiplier par un réel non nul, ajouter un multiple d’une ligne.
- Une ligne « $0 \mid c$ » avec $c \neq 0$ : **incompatible**, aucune solution ; une ligne « $0 \mid 0$ » : **infinité** de solutions.
- Un système d’inéquations à deux inconnues se résout **graphiquement** : tracer chaque frontière (pleine ou pointillée), tester un point, intersection des zones.
- En optimisation, l’extremum d’une fonction linéaire est toujours atteint à **un sommet** de la zone admissible : tester tous les sommets et conclure avec une phrase et des unités.
