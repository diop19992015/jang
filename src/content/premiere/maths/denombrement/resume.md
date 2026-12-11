---
titre: Dénombrement
accroche: Notions élémentaires sur les ensembles · Arbres et tableaux · p-listes, arrangements, combinaisons · Binôme de Newton
series: L1a, L1b, L'1, L2, LA, S1, S2, S3, S4, S5, STEG, STIDD
ordre: 13
duree: 45
demo: false
objectifs:
  - Notions élémentaires sur les ensembles
  - Arbres et tableaux
  - p-listes, arrangements, combinaisons
  - Binôme de Newton
---

## L’essentiel du chapitre

:::formule Ensembles
$$
\text{Parties d'un ensemble à } n \text{ éléments} = 2^n \qquad \text{Parties à } p \text{ éléments} = \binom{n}{p}
$$

$$
\text{Card}(A \cup B) = \text{Card}(A) + \text{Card}(B) - \text{Card}(A \cap B)
$$
:::

:::formule Principe multiplicatif
Si un choix se décompose en étapes de $n_1$, $n_2$… possibilités :
$$
\text{Total} = n_1 \times n_2 \times \dots
$$

Cas exclusifs : on **additionne**.
:::

:::formule Les trois formules (sans répétition sauf p-liste)
| | Formule | Ordre |
| --- | --- | --- |
| p-liste de longueur $p$ sur $n$ objets | $n^p$ | oui (répétition autorisée) |
| Arrangements | $A_n^p = \dfrac{n!}{(n-p)!}$ | oui |
| Combinaisons | $\dbinom{n}{p} = \dfrac{n!}{p!(n-p)!}$ | **non** |
:::

:::formule Propriétés des combinaisons
$$
\binom{n}{p} = \binom{n}{n-p} \qquad \binom{n}{0} = 1 \qquad \binom{n}{1} = n \qquad A_n^p = \binom{n}{p} \cdot p!
$$
:::

:::formule Binôme de Newton
$$
(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k
$$

Ex. : $(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$ ; coefficient de $x^3$ dans $(1+x)^5$ : $\binom{5}{3} = 10$.
:::

## Méthode express

1. **Identifier** ce qui est dénombré (mots, comités, trajets, coefficients…).
2. **Lire les contraintes** : ordre ? répétition ? éléments distincts ?
3. **Choisir** : étapes successives → multiplication ; cas exclusifs → addition ; rangement → arrangement ; sélection → combinaison ; répétition → $n^p$.
4. **Construire** un arbre ou un tableau si les cas sont nombreux ou imbriqués.
5. **Calculer** avec factoriels simplifiés : $\dbinom{8}{3} = \dfrac{8 \times 7 \times 6}{3 \times 2 \times 1} = 56$.
6. **Vérifier** la cohérence : $\dbinom{n}{p} \leq A_n^p \leq n^p$, et le résultat doit être un entier.

:::erreur Les erreurs qui coûtent des points
1. Addition au lieu de multiplication (et inversement).
2. Utiliser un arrangement alors que l’ordre est sans objet (ou l’inverse).
3. Oublier $p!$ au dénominateur de la combinaison.
4. Développer $(a+b)^n$ en changeant l’ordre des termes ou en oubliant un coefficient.
5. Compter deux fois les cas où deux conditions sont vérifiées simultanément.
:::

## Vocabulaire

- **Ensemble fini** : ensemble dont le cardinal est un entier naturel.
- **Partie** : sous-ensemble (il y en a $2^n$).
- **Arbre de dénombrement** : schéma des choix successifs (chaque chemin = un cas).
- **p-liste** : suite ordonnée de $p$ objets **avec** répétition.
- **Arrangement** : rangement de $p$ objets distincts parmi $n$ (ordre compté).
- **Combinaison** : sélection de $p$ objets parmi $n$ **sans** les classer.
- **Factorielle** $n! = n(n-1)\dots 1$.
- **Binôme de Newton** : formule de développement de $(a+b)^n$.
- **Coefficient binomial** $\dbinom{n}{p}$ : nombre de combinaisons de $p$ objets parmi $n$.
