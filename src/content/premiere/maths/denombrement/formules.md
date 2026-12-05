## Ensembles

:::formule Cardinaux de base
$$
\text{Card}(A \cup B) = \text{Card}(A) + \text{Card}(B) - \text{Card}(A \cap B)
$$

$$
\text{Card}(A \times B) = \text{Card}(A) \times \text{Card}(B)
$$
:::

:::formule Parties d’un ensemble
| Nombre de parties | Formule |
| --- | --- |
| toutes les parties d’un ensemble à $n$ éléments | $2^n$ |
| parties non vides | $2^n - 1$ |
| parties à $p$ éléments | $\dbinom{n}{p}$ |
:::

:::remarque Cas particuliers
$\text{Card}(\mathcal{P}(A)) = 2^{\text{Card}(A)}$ ; parmi $n$ éléments, le nombre de parties contenant au moins deux éléments est $2^n - 1 - n$.
:::

## Choix successifs

:::formule Principe multiplicatif
$$
\text{Nombre total} = (\text{choix de l’étape 1}) \times (\text{choix de l’étape 2}) \times \dots
$$
:::

:::formule Principe additif
Si les cas sont **exclusifs** (on choisit l’un **ou** l’autre, jamais les deux) :
$$
\text{Total} = (\text{cas 1}) + (\text{cas 2}) + \dots
$$
:::

:::remarque Recouvrement (exclusion)
Si deux conditions peuvent être vérifiées **simultanément**, ne pas additionner naïvement :
$$
\text{Card}(A \cup B) = \text{Card}(A) + \text{Card}(B) - \text{Card}(A \cap B)
$$
:::

## p-listes, arrangements, combinaisons

:::formule p-listes (avec répétition)
$$
\boxed{N_p = n^p}
$$

Ex. : mots de $5$ lettres sur $26$ : $26^5$ ; codes à $4$ chiffres : $10^4$.
:::

:::formule Arrangements (sans répétition, ordre compté)
$$
\boxed{A_n^p = \frac{n!}{(n-p)!} = n(n-1)(n-2)\dots(n-p+1)}
$$

Ex. : $A_5^3 = 5 \times 4 \times 3 = 60$.
:::

:::formule Combinaisons (sans répétition, sans ordre)
$$
\boxed{\binom{n}{p} = C_n^p = \frac{n!}{p!(n-p)!}}
$$

Ex. : $\dbinom{5}{3} = \dfrac{5 \times 4 \times 3}{3 \times 2 \times 1} = 10$.
:::

:::formule Liens entre les trois
$$
A_n^p = \binom{n}{p} \times p! \qquad \text{(arrangements = combinaisons × classements)}
$$

$$
\binom{n}{p} = \binom{n}{n-p} \qquad \binom{n}{0} = \binom{n}{n} = 1 \qquad \binom{n}{1} = n
$$
:::

:::remarque Valeurs utiles à connaître
| $\dbinom{n}{p}$ | $p=0$ | $p=1$ | $p=2$ | $p=3$ |
| --- | --- | --- | --- | --- |
| $n=4$ | $1$ | $4$ | $6$ | $4$ |
| $n=5$ | $1$ | $5$ | $10$ | $10$ |
| $n=6$ | $1$ | $6$ | $15$ | $20$ |

$\dbinom{n}{2} = \dfrac{n(n-1)}{2}$ (nombre de paires, de segments…).
:::

## Binôme de Newton

:::formule Développement
$$
\boxed{(a + b)^n = \sum_{k=0}^{n} \binom{n}{k} a^{n-k} b^k}
$$

$$
(a+b)^n = a^n + \binom{n}{1}a^{n-1}b + \binom{n}{2}a^{n-2}b^2 + \dots + \binom{n}{n-1}ab^{n-1} + b^n
$$
:::

:::formule Développements fréquents
$$
(a+b)^2 = a^2 + 2ab + b^2
$$
$$
(a+b)^3 = a^3 + 3a^2b + 3ab^2 + b^3
$$
$$
(a+b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4
$$
:::

:::remarque Lecture d’un coefficient
- coefficient de $a^{n-k}b^k$ : $\dbinom{n}{k}$ ;
- les coefficients sont **symétriques** : $\dbinom{n}{k} = \binom{n}{n-k}$ ;
- coefficient de $x^3$ dans $(1+x)^5$ : $\dbinom{5}{3} = 10$ ;
- somme de tous les coefficients : $(1+1)^n = 2^n$.
:::
