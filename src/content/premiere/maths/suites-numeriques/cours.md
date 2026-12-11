---
titre: Suites numériques
accroche: Généralités et sens de variation · Raisonnement par récurrence · Suites arithmétiques et géométriques · Convergence
series: S1, S2, S3, S4, S5, STIDD
ordre: 29
duree: 45
demo: false
objectifs:
  - Généralités et sens de variation
  - Raisonnement par récurrence
  - Suites arithmétiques et géométriques
  - Convergence
---

:::remarque À quoi ça sert au BAC ?
Les suites sont un chapitre majeur du BAC de Première pour toutes les séries : le raisonnement par récurrence y est presque toujours demandé (« montrer que pour tout $n$… »), la convergence se traite avec les limites, et les suites arithmétiques et géométriques servent de support aux problèmes d'intérêts composés et de modélisation. Un exercice complet de suites vaut souvent 4 à 6 points. La méthode est stable : définir, démontrer par récurrence, calculer, conclure sur la convergence.

:::

## Généralités

:::definition Suite numérique
Une **suite numérique** est une fonction définie sur un ensemble d'entiers de la forme $\{n_0\,;\,n_0 + 1\,;\dots\}$ à valeurs dans $\mathbb{R}$. On la note $(u_n)_{n \geq n_0}$ et $u_n$ est le **terme d'indice** $n$.
:::

:::remarque Deux modes de définition
- **Explicite** : $u_n$ donné directement en fonction de $n$ (ex. $u_n = 3n + 1$) ;
- **Par récurrence** : donner $u_{n_0}$ et la relation reliant $u_{n+1}$ à $u_n$ (ex. $u_0 = 2$, $u_{n+1} = u_n + 5$).
:::

:::exemple Une suite définie par récurrence
$(u_n)$ avec $u_0 = 1$ et $u_{n+1} = 2u_n + 1$ :
$$
u_0 = 1, \quad u_1 = 3, \quad u_2 = 7, \quad u_3 = 15, \quad u_4 = 31.
$$
On remarque $u_n = 2^{n+1} - 1$ : c'est le terme général (à démontrer si nécessaire).
:::

## Sens de variation

:::formule Définitions
- $(u_n)$ est **croissante** : $\forall n, \ u_{n+1} \geq u_n$ ;
- $(u_n)$ est **strictement croissante** : $\forall n, \ u_{n+1} > u_n$ ;
- $(u_n)$ est **décroissante** : $\forall n, \ u_{n+1} \leq u_n$ ;
- $(u_n)$ est **constante** : $\forall n, \ u_{n+1} = u_n$.
:::

:::methode Étudier le sens de variation
1. Calculer $u_{n+1} - u_n$ ;
2. étudier son **signe** (factoriser, utiliser les signes connus) ;
3. conclure : si $u_{n+1} - u_n \geq 0$ pour tout $n$, la suite est croissante.

*Exemple :* $u_n = \dfrac{n}{n+1}$ : $u_{n+1} - u_n = \dfrac{n+1}{n+2} - \dfrac{n}{n+1} = \dfrac{(n+1)^2 - n(n+2)}{(n+1)(n+2)} = \dfrac{1}{(n+1)(n+2)} > 0$ : suite strictement croissante.
:::

:::erreur Erreurs classiques
1. Comparer $u_0$ et $u_1$ seulement : cela ne prouve **rien** pour la suite entière.
2. Écrire « $u_n$ augmente donc elle diverge » : une suite croissante peut converger (ex. $1 - \dfrac{1}{n}$).
3. Oublier de préciser « pour tout $n$ » dans la démonstration.
:::

## Raisonnement par récurrence

:::methode Les quatre étapes (obligatoires au BAC)
Pour démontrer une propriété $P(n)$ pour tout $n \geq n_0$ :

1. **Initialisation** : montrer que $P(n_0)$ est vraie (cas de base).
2. **Hypothèse de récurrence** : supposer $P(n)$ vraie pour un entier $n \geq n_0$ **fixé**.
3. **Passage de $n$ à $n+1$** : à partir de l'hypothèse, montrer que $P(n+1)$ est vraie.
4. **Conclusion** : d'après le **principe de récurrence**, $P(n)$ est vraie pour tout $n \geq n_0$.
:::

:::exemple Récurrence complète
Montrer que $\forall n \geq 1, \ \displaystyle\sum_{k=1}^{n} k = \dfrac{n(n+1)}{2}$.

1. *Cas $n = 1$ :* $\displaystyle\sum_{k=1}^{1} k = 1$ et $\dfrac{1 \times 2}{2} = 1$ : vrai.
2. *Hypothèse :* on suppose $\displaystyle\sum_{k=1}^{n} k = \dfrac{n(n+1)}{2}$.
3. *Passage :* $\displaystyle\sum_{k=1}^{n+1} k = \sum_{k=1}^{n} k + (n+1) = \dfrac{n(n+1)}{2} + (n+1) = (n+1)\left(\dfrac{n}{2} + 1\right) = \dfrac{(n+1)(n+2)}{2}$, ce qui est $P(n+1)$.
4. *Conclusion :* par récurrence, la formule est vraie pour tout $n \geq 1$.
:::

:::erreur Erreurs classiques
1. Oublier le **cas de base** : la récurrence ne démarre pas.
2. Utiliser $P(n+1)$ dans l'hypothèse (circularité) : on suppose seulement $P(n)$.
3. Ne pas conclure par le **principe de récurrence**.
4. Poser un cas de base faux (vérifier le calcul !).
:::

## Suites arithmétiques et géométriques

:::formule Suites usuelles
| Type | Condition | Terme général | Somme de $n$ termes |
| --- | --- | --- | --- |
| Arithmétique (raison $r$) | $u_{n+1} - u_n = r$ | $u_n = u_0 + nr$ | $n \cdot \dfrac{u_0 + u_{n-1}}{2}$ |
| Géométrique (raison $q$) | $\dfrac{u_{n+1}}{u_n} = q$ | $u_n = u_0 q^n$ | $u_0 \dfrac{1 - q^n}{1 - q}$ ($q \neq 1$) |
:::

:::exemple Reconnaître
- $u_n = 5 + 3n$ : arithmétique, $r = 3$ ;
- $u_n = 7 \cdot 2^n$ : géométrique, $q = 2$ ;
- $u_{n+1} = \dfrac{u_n}{2}$ avec $u_0 = 64$ : géométrique, $q = \dfrac{1}{2}$, $u_n = 64 \cdot 2^{-n} = 2^{6-n}$.
:::

## Convergence

:::definition Convergence
$(u_n)$ **converge** si $\lim\limits_{n \to +\infty} u_n = \ell$ existe et est finie. Sinon, elle **diverge**.
:::

:::formule Résultats de convergence
- **Arithmétique** : converge $\iff r = 0$ (suite constante) ; sinon elle diverge vers $\pm\infty$ selon le signe de $r$.
- **Géométrique** : converge $\iff |q| < 1$, avec $\ell = 0$ ; si $q = 1$, constante ($\ell = u_0$) ; sinon diverge.
- $\left(\dfrac{1}{n}\right) \to 0$, $\left(1 - \dfrac{1}{n}\right) \to 1$, $\left(\dfrac{1}{2^n}\right) \to 0$, $(n^2) \to +\infty$.
:::

:::methode Calculer une limite de suite
1. Reconnaître le type (arithmétique, géométrique, composée) ;
2. appliquer la règle des opérations sur les limites (somme, produit, quotient) ;
3. pour une géométrique, lire directement : $|q| < 1 \Rightarrow q^n \to 0$ ;
4. conclure : « la suite converge vers $\ell$ » ou « la suite diverge ».
:::

:::exemple Convergence de $u_n = \dfrac{3n + 1}{n + 5}$
Divisons par $n$ : $u_n = \dfrac{3 + \frac{1}{n}}{1 + \frac{5}{n}}$. Comme $\dfrac{1}{n} \to 0$ et $\dfrac{5}{n} \to 0$ :
$$
\lim_{n \to +\infty} u_n = \frac{3 + 0}{1 + 0} = 3.
$$
La suite converge vers $3$.
:::

:::piege Une suite croissante n'est pas forcément divergente
$(u_n) = 1 - \dfrac{1}{n}$ est strictement croissante et converge vers $1$. Le bon réflexe : **croissante et majorée** $\Rightarrow$ converge (propriété de convergence monotone, utile en terminale).
:::

## Ce qu'il faut retenir

- Définition d'une suite : fonction sur les entiers ; mode explicite ou **par récurrence**.
- Variation : étudier le signe de $u_{n+1} - u_n$ **pour tout $n$** (pas seulement deux termes).
- Récurrence : **initialisation → hypothèse $P(n)$ → passage à $P(n+1)$ → conclusion**.
- Arithmétique : $u_n = u_0 + nr$, somme $= n \times \dfrac{\text{premier} + \text{dernier}}{2}$.
- Géométrique : $u_n = u_0 q^n$, somme $= u_0 \dfrac{1 - q^n}{1 - q}$ pour $q \neq 1$.
- Convergence : géométrique converge $\iff |q| < 1$ (vers $0$) ; arithmétique converge $\iff r = 0$.
- Limite d'une suite : diviser par la plus grande puissance de $n$, puis utiliser $\dfrac{1}{n} \to 0$.
