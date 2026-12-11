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

## L’essentiel du chapitre

:::formule Définition d’une suite
Fonction définie sur les entiers ; définie **explicitement** ($u_n = f(n)$) ou **par récurrence** ($u_{n_0}$ et $u_{n+1}$ en fonction de $u_n$).
:::

:::formule Sens de variation
- croissante : $\forall n, \ u_{n+1} \geq u_n$ (strict : $>$) ;
- décroissante : $\forall n, \ u_{n+1} \leq u_n$.

Méthode : calculer $u_{n+1} - u_n$ et **étudier son signe**.
:::

:::formule Raisonnement par récurrence
1. $P(n_0)$ vraie (initialisation) ;
2. hypothèse : $P(n)$ vraie ;
3. passage de $P(n)$ à $P(n+1)$ ;
4. conclusion par le **principe de récurrence**.
:::

:::formule Suites usuelles
| | Condition | Terme général | Somme |
| --- | --- | --- | --- |
| Arithmétique | $u_{n+1} - u_n = r$ | $u_n = u_0 + nr$ | $n\dfrac{u_0 + u_{n-1}}{2}$ |
| Géométrique | $\dfrac{u_{n+1}}{u_n} = q$ | $u_n = u_0 q^n$ | $u_0\dfrac{1-q^n}{1-q}$ |
:::

:::formule Convergence
$$
\text{Géométrique : } |q| < 1 \Rightarrow u_n \to 0 \qquad \text{Arithmétique : converge } \iff r = 0
$$

$\dfrac{1}{n} \to 0$, $\dfrac{1}{2^n} \to 0$, $\dfrac{3n+1}{n+5} \to 3$ (diviser par $n$).
:::

## Méthode express

1. **Lire la définition** : explicite ou récurrence ? Calculer les premiers termes si besoin.
2. **Variation** : poser $u_{n+1} - u_n$, factoriser, étudier le signe, conclure pour tout $n$.
3. **Récurrence** : écrire les 4 étapes dans l’ordre ; l’hypothèse n’est que $P(n)$ (pas $P(n+1)$).
4. **Type de suite** : différence constante → arithmétique ; rapport constant → géométrique.
5. **Convergence** : géométrique → regarder $|q|$ ; autre → diviser par la plus grande puissance de $n$.
6. **Conclure** : « la suite converge vers $\ell$ » ou « diverge », en le justifiant.

:::erreur Les erreurs qui coûtent des points
1. Récurrence sans initialisation ou sans conclusion citant le **principe de récurrence**.
2. Hypothèse de récurrence mal posée (utiliser $P(n+1)$ pour démontrer $P(n+1)$).
3. Variation prouvée sur deux termes seulement.
4. Dire « suite géométrique de raison $q$ » sans vérifier que $\dfrac{u_{n+1}}{u_n}$ est constant.
5. Annoncer la divergence d’une suite croissante sans vérifier qu’elle est non majorée.
:::

## Vocabulaire

- **Suite** : fonction sur les entiers naturels.
- **Terme général** : expression de $u_n$ en fonction de $n$.
- **Récurrence** : définition par un premier terme et une relation.
- **Raison** $r$ (arithmétique) / $q$ (géométrique).
- **Croissante / décroissante / constante** : sens de variation.
- **Convergence** : existence d’une limite finie ; **divergence** sinon.
- **Récurrence (démonstration)** : méthode en 4 étapes pour « pour tout $n$ ».
- **Majorée / minorée** : encadrée par une constante (au-dessus / au-dessous).
