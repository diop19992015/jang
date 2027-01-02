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

:::remarque À quoi ça sert au BAC ?
Le dénombrement est le chapitre qui rapporte le plus de points pour l'effort fourni : les questions sont courtes, la méthode est fixe et les formules se résument à quelques lignes. On en trouve dans presque tous les sujets (souvent 2 à 4 points) : « combien de comités », « combien de mots », « combien de solutions », et le binôme de Newton dans les parties « algèbre ». La difficulté principale est de **choisir la bonne formule** : c'est exactement l'objet de ce chapitre.
:::

## Notions élémentaires sur les ensembles

:::formule Ensembles finis
Pour un ensemble $E$ à $n$ éléments :
- **parties de $E$** : $2^n$ (y compris l'ensemble vide et $E$ lui-même) ;
- **parties non vides** : $2^n - 1$ ;
- **parties à $p$ éléments** : $\dbinom{n}{p}$.
:::

:::formule Ensemble produit
Si $A$ a $m$ éléments et $B$ a $p$ éléments, alors $A \times B$ a $m \times p$ éléments (principe multiplicatif).
:::

:::remarque Cardinal d'une réunion
$\text{Card}(A \cup B) = \text{Card}(A) + \text{Card}(B) - \text{Card}(A \cap B)$ : c'est la formule d'inclusion-exclusion à deux ensembles, utile quand les ensembles se recouvrent.
:::

## Arbres et tableaux

:::methode Dénombrer avec un arbre
1. Construire l'arbre niveau par niveau (une branche = un choix).
2. Multiplier le nombre de branches **le long de chaque chemin**.
3. Additionner les chemins qui répondent à la condition demandée.

L'arbre convient quand il y a **peu d'étapes** et des choix successifs.
:::

:::methode Dénombrer avec un tableau
Quand deux caractéristiques sont à croiser (ligne = premier choix, colonne = second choix), remplir la grille : le total est le nombre de cas, et on additionne les cases qui répondent à la condition.

Le tableau est idéal pour les problèmes de **recouvrement** ou de contraintes sur deux critères.
:::

:::exemple Problème type
Trois chemins $A$, $B$, $C$ pour aller de $M$ à $N$, puis deux chemins $D$, $E$ de $N$ à $P$ : le nombre total de trajets $M \to P$ vaut $3 \times 2 = 6$ (principe multiplicatif).

Si l'on interdit de passer par $B$ : il reste $2 \times 2 = 4$ trajets.
:::

:::erreur Erreurs classiques
1. **Additionner** au lieu de multiplier (et inversement) : les choix **successifs** se multiplient, les choix **exclusifs** s'additionnent.
2. Compter deux fois un cas qui vérifie deux conditions simultanément (utiliser l'exclusion).
3. Oublier les contraintes (« distincts », « dans l'ordre », « au moins un de chaque »).
:::

## p-listes, arrangements, combinaisons

:::formule Les trois formules
Pour $n$ objets distincts, avec $0 \leq p \leq n$ :

| Objet dénombré | Formule | Ordre ? | Répétition ? |
| --- | --- | --- | --- |
| **p-listes** (suites à $p$ éléments) | $n^p$ | oui | oui |
| **Arrangements** $A_n^p$ | $\dfrac{n!}{(n-p)!} = n(n-1)\dots(n-p+1)$ | oui | non |
| **Combinaisons** $\dbinom{n}{p} = C_n^p$ | $\dbinom{n}{p} = \dfrac{n!}{p!(n-p)!}$ | **non** | non |
:::

:::methode Choisir la bonne formule — les 3 questions à se poser
1. **Ordre important ?** → oui : arrangement ou p-liste ; non : combinaison.
2. **Répétition autorisée ?** → oui : p-liste ($n^p$) ; non : arrangement.
3. Les objets sont-ils **distincts** ? Si non, traiter cas par cas (petits nombres, tableau).
:::

:::exemple Applications
- **p-liste** : mots de $5$ lettres avec répétition sur $26$ lettres : $26^5$ ; codes de $4$ chiffres : $10^4$.
- **Arrangement** : $3$ élèves rangés parmi $5$ : $A_5^3 = 5 \times 4 \times 3 = 60$.
- **Combinaison** : $3$ élèves parmi $5$ (sans les classer) : $\dbinom{5}{3} = \dfrac{5!}{3!\,2!} = 10$.
:::

:::formule Propriétés utiles
$$
\binom{n}{p} = \binom{n}{n-p} \qquad \binom{n}{0} = \binom{n}{n} = 1 \qquad \binom{n}{1} = n
$$

$$
A_n^p = \binom{n}{p} \times p! \qquad \text{(arrangement} = \text{combinaison} \times \text{classement des } p \text{ éléments)}
$$
:::

:::piege Le mot « sans ordre » n'apparaît pas toujours
Un problème peut cacher l'ordre : « former un comité de 3 personnes » → l'ordre n'a pas de sens → combinaison ; « les classer 1er, 2e, 3e » → arrangement. Lire attentivement ce qui est **dénombré**.
:::

## Binôme de Newton

:::formule Formule du binôme
$$
\boxed{(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^{k}}
$$

Développement :
$$
(a + b)^n = a^n + \binom{n}{1} a^{n-1}b + \binom{n}{2} a^{n-2}b^2 + \dots + b^n
$$
:::

:::exemple Applications numériques
$$
(a + b)^2 = a^2 + 2ab + b^2 \qquad (a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3
$$

Coefficient de $x^3$ dans $(1 + x)^5$ : $\dbinom{5}{3} = 10$.

$$
(a + b)^5 = a^5 + 5a^4b + 10a^3b^2 + 10a^2b^3 + 5ab^4 + b^5
$$
:::

:::methode Lire un coefficient dans le binôme
1. Identifier $a$, $b$ et $n$.
2. Pour le terme en $a^{n-k}b^k$, le coefficient est $\dbinom{n}{k}$.
3. Attention : l'exposant de $a$ **et** celui de $b$ doivent sommer $n$.
:::

:::erreur Erreurs classiques
1. Inverser $a$ et $b$ dans le développement (le terme $a^n$ est le **premier**).
2. Oublier que les coefficients sont **symétriques** : $\dbinom{n}{k} = \dbinom{n}{n-k}$ (c'est aussi un moyen de vérifier son développement).
3. Calculer $\dbinom{5}{3} = \dfrac{5}{3}$ : il faut utiliser les factorielles, $\dbinom{5}{3}=\dfrac{5!}{3!\,2!}=10$.
:::

## Ce qu'il faut retenir

- Parties d'un ensemble à $n$ éléments : $2^n$ ; parties à $p$ éléments : $\dbinom{n}{p}$.
- Choix **successifs** → **multiplier** (principe multiplicatif) ; cas **exclusifs** → **additionner**.
- p-liste : $n^p$ (ordre + répétition) ; arrangement $A_n^p = \dfrac{n!}{(n-p)!}$ (ordre, sans répétition) ; combinaison $\dbinom{n}{p}$ (**sans** ordre).
- $\dbinom{n}{p} = \dfrac{n!}{p!(n-p)!}$ et $\dbinom{n}{p} = \dbinom{n}{n-p}$.
- Binôme de Newton : $(a+b)^n = \sum \dbinom{n}{k} a^{n-k}b^k$, coefficients symétriques.
- Lire l'énoncé : « sans ordre » ? « avec répétition » ? Les trois questions du choix de formule.
