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

## L’essentiel du chapitre

:::formule Système du premier degré
$$
\begin{cases}
a_1x+b_1y=c_1 \\
a_2x+b_2y=c_2
\end{cases}
$$

Deux méthodes : **substitution** (isoler puis remplacer) et **addition** (éliminer par combinaison).
:::

:::formule Interprétation graphique
- Deux droites qui se coupent → une solution unique (le point d’intersection).
- Deux droites parallèles → pas de solution.
- Deux droites confondues → une infinité de solutions.
:::

:::formule Inéquation $ax+by\leq c$
La région est un demi-plan. Droite **pleine** si $\leq$ ou $\geq$, **discontinue** si $<$ ou $>$. On teste $O(0\,;0)$ pour choisir le côté.
:::

:::formule Programmation linéaire
Optimiser $z=ax+by$ sous des contraintes :
1. Représenter la région admissible dans le plan.
2. Trouver les sommets du polygone admissible.
3. Calculer $z$ en chaque sommet.
4. Lire le maximum (ou minimum).
:::

## Méthode express

1. **Système algébrique** : isoler une inconnue, substituer, résoudre, revenir sur l’autre, vérifier.
2. **Système graphique** : tracer les deux droites avec deux points chacune, lire l’intersection.
3. **Région d’une inéquation** : tracer $ax+by=c$, tester $(0\,;0)$, colorier le bon côté.
4. **Système d’inéquations** : intersection des régions → polygone admissible.
5. **Programmation linéaire** : calculer tous les sommets, évaluer $z$ en chacun, conclure.

:::erreur Les erreurs qui coûtent des points
1. Oublier de vérifier la solution dans les deux équations.
2. Traiter un système de 3 équations en ignorant qu’une équation peut être redondante ou incompatible.
3. Tracer en trait plein une inégalité stricte (ou l’inverse).
4. Oublier les contraintes $x\geq0$, $y\geq0$ dans un problème économique.
5. Chercher le maximum « en plein milieu » de la région : il est toujours à un sommet.
:::

## Vocabulaire

- **Système** : plusieurs équations à résoudre ensemble.
- **Substitution / élimination** : les deux méthodes de résolution.
- **Région admissible** : zone satisfaisant toutes les contraintes.
- **Polygone admissible** : région bornée par les droites frontières.
- **Fonction objectif** : $z=ax+by$ à maximiser ou minimiser.
- **Sommet** : intersection de deux frontières ; c’est là que se trouve l’optimum.
