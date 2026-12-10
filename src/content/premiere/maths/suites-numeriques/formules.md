## Définitions

:::formule Suite numérique
Fonction $n \mapsto u_n$ définie sur un ensemble d'entiers $\{n_0\,;\,n_0+1\,;\dots\}$.

- **Explicite** : $u_n = f(n)$ ;
- **Par récurrence** : $u_{n_0}$ donné et $u_{n+1} = F(u_n)$.
:::

:::formule Sens de variation
$$
\text{croissante} \iff \forall n, \ u_{n+1} \geq u_n \qquad \text{décroissante} \iff \forall n, \ u_{n+1} \leq u_n
$$

Méthode : étudier le signe de $u_{n+1} - u_n$.
:::

## Démonstration par récurrence

:::formule Les 4 étapes
$$
\boxed{P(n_0) \text{ vraie} \ \longrightarrow\ \text{hypothèse } P(n) \ \longrightarrow\ P(n+1) \ \longrightarrow\ \text{conclusion}}
$$
:::

:::remarque Règles de rédaction
- L'**hypothèse** est écrite « soit $n \geq n_0$ tel que $P(n)$ vraie » ;
- on n'utilise **jamais** $P(n+1)$ dans l'hypothèse (circularité) ;
- la conclusion doit mentionner le **principe de récurrence**.
:::

## Suites usuelles

:::formule Suite arithmétique
$$
u_{n+1} = u_n + r \qquad u_n = u_0 + nr \qquad S_n = n \cdot \frac{u_0 + u_{n-1}}{2}
$$
:::

:::formule Suite géométrique
$$
u_{n+1} = q\,u_n \qquad u_n = u_0\, q^n \qquad S_n = u_0\,\frac{1 - q^n}{1 - q} \ (q \neq 1)
$$
:::

:::formule Suites remarquables
| Suite | Terme général | Limite |
| --- | --- | --- |
| géométrique $\vert q\vert  < 1$ | $u_0 q^n$ | $0$ |
| $\dfrac{1}{n}$ | $\dfrac{1}{n}$ | $0$ |
| $1 - \dfrac{1}{n}$ | $1 - \dfrac{1}{n}$ | $1$ |
| $n$ (arithmétique $r = 1$) | $n$ | $+\infty$ (diverge) |
| $\dfrac{an + b}{cn + d}$ | — | $\dfrac{a}{c}$ |
:::

## Convergence

:::formule Définition
$$
(u_n) \text{ converge} \iff \lim_{n \to +\infty} u_n = \ell \in \mathbb{R} \text{ existe}
$$
:::

:::formule Critères
| Suite | Condition de convergence | Limite |
| --- | --- | --- |
| Géométrique $u_0 q^n$ | $\vert q\vert < 1$ (ou $q = 1$) | $0$ (ou $u_0$) |
| Arithmétique $u_0 + nr$ | $r = 0$ | $u_0$ |
| $\dfrac{P(n)}{Q(n)}$ (rapport de polynômes) | $\deg P \leq \deg Q$ | rapport des coefficients principaux si $\deg P = \deg Q$ |
:::

:::remarque Méthode du quotientPour $\dfrac{3n + 1}{n + 5}$ : diviser numérateur et dénominateur par $n$ :
$$
\frac{3 + \frac{1}{n}}{1 + \frac{5}{n}} \xrightarrow[n \to +\infty]{} \frac{3 + 0}{1 + 0} = 3.
$$
:::

:::formule Opérations sur les limites
Si $u_n \to \ell$ et $v_n \to m$ :
$$
(u_n + v_n) \to \ell + m \qquad (u_n \, v_n) \to \ell m \qquad \frac{u_n}{v_n} \to \frac{\ell}{m} \ (m \neq 0)
$$
:::

:::piege Pièges de convergence
- « $(u_n)$ croissante » **ne suffit** pas à dire qu'elle diverge : $1 - \dfrac{1}{n}$ croît et converge vers $1$.
- Une suite qui « oscille » sans tendre vers une valeur unique diverge (ex. $(-1)^n$).
:::
