---
titre: Systèmes d’équations et d’inéquations du premier degré à deux inconnues
accroche: Systèmes de 2 ou 3 équations à 2 inconnues · Régionnement du plan · Programmation linéaire
series: S1, S2, S3, S4, S5, STIDD
ordre: 21
duree: 45
demo: false
statut: publie
objectifs:
  - Systèmes de 2 ou 3 équations à 2 inconnues
  - Régionnement du plan
  - Programmation linéaire
partie: Activités numériques
source: https://samacours.com/programmes/seconde/mathematiques
---

:::remarque À quoi ça sert au BAC ?
La programmation linéaire et le regionnement figurent régulièrement au BAC de maths (souvent en partie C, avec interprétation économique). Savoir résoudre un système à deux inconnues et construire la région admissible sont des points méthodiques, accessibles et faciles à sécuriser si on suit la procédure.
:::

## Résolution d’un système à deux équations

:::definition Système du premier degré
Un système de deux équations à deux inconnues $x$ et $y$ s’écrit :

$$
\begin{cases}
a_1x+b_1y=c_1 \\
a_2x+b_2y=c_2
\end{cases}
$$

Une **solution** est un couple $(x\,;y)$ vérifiant les deux équations simultanément.
:::

:::methode Méthode de substitution
1. Isoler une inconnue dans la première équation (la plus simple).
2. Substituer cette expression dans la seconde équation.
3. Résoudre l’équation à une inconnue, puis revenir chercher l’autre inconnue.
4. Vérifier le couple dans les deux équations.
:::

:::methode Méthode d’addition (ou élimination)
1. Multiplier les équations par des coefficients convenables pour que la somme (ou la différence) élimine une inconnue.
2. Résoudre l’équation résultante à une inconnue.
3. Revenir chercher l’autre inconnue et vérifier.

Exemple :

$$
\begin{cases}
2x+y=7 \\
x-y=2
\end{cases}
$$

En additionnant membre à membre : $3x=9$, donc $x=3$, puis $y=1$.
:::

:::exemple Interprétation graphique
Chaque équation $ax+by=c$ est une droite. Le système revient à trouver le point d’intersection des deux droites :
- si les droites se coupent en un point → une solution unique ;
- si les droites sont parallèles → pas de solution ;
- si les droites sont confondues → une infinité de solutions.
:::

:::erreur Attention
Une équation du type $ax+by=c$ avec $a=b=0$ n’est pas une droite. Vérifie toujours que tu sais isoler une inconnue avant de te lancer dans le calcul.
:::

## Résolution graphique

:::methode Résoudre graphiquement un système
1. Tracer la première droite (deux points suffisent).
2. Tracer la seconde droite.
3. Lire les coordonnées du point d’intersection : c’est la solution.
4. Si les droites sont parallèles (mêmes pentes, ordonnées à l’origine différentes), le système n’a pas de solution.
:::

:::exemple Lecture
Si les deux droites passent par le point $(2\,;3)$, alors la solution est $x=2$, $y=3$.
:::

## Systèmes de trois équations

:::methode Système de 3 équations à 2 inconnues
On élimine successivement :
1. Utiliser la première équation pour exprimer $y$ en fonction de $x$ (ou l’inverse).
2. Substituer dans les deux autres : on obtient deux équations à une seule inconnue.
3. Vérifier que ces deux équations sont compatibles (même solution).

Une solution doit vérifier les trois équations : dans le cas « deux droites se coupent en un point », la troisième équation n’est satisfaite que si le point appartient aussi à la troisième droite.
:::

## Régionnement du plan

:::definition Inéquation et région
L’inéquation $ax+by\leq c$ (ou $<$, $\geq$, $>$) désigne une **région** du plan : l’ensemble des points situés d’un côté de la droite $ax+by=c$.
:::

:::methode Construire une région
1. Tracer la droite $ax+by=c$ (ferme si $\leq$ ou $\geq$, ouverte si $<$ ou $>$).
2. Choisir un point-test (souvent $O(0\,;0)$) et vérifier s’il vérifie l’inéquation.
3. Si oui, la région est le côté contenant $O$ ; sinon, c’est l’autre côté.
4. Pour un système d’inéquations, la région admissible est l’**intersection** des régions individuelles.
:::

:::exemple Région pour $x+y\leq6$
La droite $x+y=6$ passe par $(6\,;0)$ et $(0\,;6)$. Le point $O(0\,;0)$ vérifie $0+0\leq6$ : la région admissible est donc le côté de l’origine, y compris la droite (inégalité non stricte).
:::

:::piege Le piège classique
Oublier de préciser si la droite appartient à la région : avec $\leq$ ou $\geq$, on trace en **trait plein** ; avec $<$ ou $>$, en **trait discontinu**. Les frontières ouvertes coûtent des points au correcteur.
:::

## Programmation linéaire

:::definition Problème de programmation linéaire
On cherche à optimiser (maximiser ou minimiser) une **fonction objectif** $z=ax+by$ sous des contraintes linéaires (inéquations) : on appelle cela un programme linéaire.
:::

:::methode Méthode complète
1. Régionner le plan avec toutes les contraintes (dont $x\geq0$, $y\geq0$ dans la plupart des contextes économiques).
2. Identifier le **polygone admissible** (zone bornée par les droites).
3. Calculer les coordonnées des sommets du polygone (points d’intersection des droites frontières).
4. Calculer $z=ax+by$ en chaque sommet.
5. Le plus grand (ou plus petit) des $z$ donne l’optimum — c’est le **théorème fondamental** : l’optimum est atteint en un sommet.
:::

:::exemple Production d’une coopérative
Une coopérative de Saint-Louis fabrique deux produits, $x$ sacs de mil et $y$ sacs de niébé, avec :
$x\geq0$, $y\geq0$, $x+y\leq10$ (capacité d’atelier), $2x+y\leq16$ (matière première), et objectif $z=5x+3y$ (profit en milliers de FCFA). On teste $z$ aux sommets du rectangle admissible pour trouver le meilleur profit.
:::

:::remarque Lire un maximum sur un graphe
Si les contraintes définissent un polygone, le maximum de $z$ se trouve toujours à un sommet — même si l’objectif permet d’imaginer d’autres points candidats.
:::

## Vocabulaire du chapitre

- **Système** : ensemble d’équations à résoudre simultanément.
- **Solution du système** : couple vérifiant toutes les équations.
- **Substitution** : remplacer une inconnue par son expression.
- **Élimination** : faire disparaître une inconnue par combinaison.
- **Région admissible** : ensemble des points satisfaisant toutes les inéquations.
- **Fonction objectif** : fonction à optimiser.
- **Sommet** : point de rencontre des droites frontières.

## Ce qu’il faut retenir

- Deux équations à deux inconnues → substitution ou addition ; toujours vérifier le couple.
- Graphiquement : une solution = point d’intersection ; pas de solution = droites parallèles ; infinité = droites confondues.
- Région d’une inéquation : tracer la droite (pleine si non stricte), tester $O(0\,;0)$, intersection pour un système.
- Programmation linéaire : regionner, calculer les sommets, évaluer $z$ en chaque sommet, conclure.
- La plupart des contextes ajoutent $x\geq0$ et $y\geq0$ : ne pas les oublier quand on regionne.
