---
titre: Suites arithmétiques et suites géométriques
accroche: Notion de suite · Terme général · Somme des n premiers termes
series: L1a, L1b, L'1, L2, LA, STEG
ordre: 11
duree: 45
demo: false
objectifs:
  - Notion de suite
  - Terme général
  - Somme des n premiers termes
---

## L’essentiel du chapitre

:::formule Suite arithmétique
$$
u_{n+1} = u_n + r \quad (r \text{ raison}) \qquad u_n = u_0 + n r
$$
:::

:::formule Somme arithmétique
$$
u_0 + u_1 + \dots + u_{n-1} = n \cdot \frac{u_0 + u_{n-1}}{2}
$$
($n$ termes : de $0$ à $n-1$).
:::

:::formule Suite géométrique
$$
u_{n+1} = q \, u_n \ (q \neq 0) \qquad u_n = u_0 \, q^n
$$
:::

:::formule Somme géométrique
$$
u_0 + u_1 + \dots + u_{n-1} = u_0 \, \frac{1 - q^n}{1 - q} \quad (q \neq 1)
$$

Si $q = 1$ : somme $= n \, u_0$. Si $|q| < 1$ : somme infinie $= \dfrac{u_0}{1 - q}$.
:::

:::formule Comment les reconnaître
- $u_{n+1} - u_n$ constant $\Rightarrow$ arithmétique ;
- $\dfrac{u_{n+1}}{u_n}$ constant $\Rightarrow$ géométrique.
:::

:::formule Somme de $u_1$ à $u_n$
Arithmétique : $n \cdot \dfrac{u_1 + u_n}{2}$ ; géométrique : $u_1 \cdot \dfrac{q^n - 1}{q - 1}$.
:::

## Méthode express

1. **Identifier** : calculer $u_{n+1} - u_n$ ou $\dfrac{u_{n+1}}{u_n}$ pour déterminer le type.
2. **Terme général** : écrire $u_n = u_0 + nr$ ou $u_n = u_0 q^n$ ; ne pas confondre $u_0$ et $u_1$.
3. **Nombre de termes** : entre $u_a$ et $u_b$ (inclus), il y a $b - a + 1$ termes.
4. **Somme** : formule arithmétique (moyenne × nombre) ou géométrique ($u_0 \dfrac{1-q^n}{1-q}$).
5. **Vérifier** avec le premier terme, puis conclure dans le contexte (phrase + unités).
6. **Récurrence** : si l’énoncé la demande, poser $n = 0$ (ou $n = 1$), vérifier le cas de base, puis l’hypothèse $H(n)$ pour montrer $H(n+1)$.

:::erreur Les erreurs qui coûtent des points
1. Mauvais nombre de termes : entre $u_0$ et $u_{n-1}$, il y a $n$ termes.
2. Formule géométrique appliquée sans vérifier $q \neq 1$.
3. Oublier $u_0$ ou changer de signe dans $\dfrac{1 - q^n}{1 - q}$.
4. Écrire « suite géométrique » sans calculer le rapport constant.
5. Terminer un problème sans phrase de conclusion ni unités.
:::

## Vocabulaire

- **Suite** : fonction définie sur les entiers naturels.
- **Terme général** $u_n$ : expression de $u_n$ en fonction de $n$.
- **Récurrence** : définition par $u_0$ et la relation $u_{n+1}$ en fonction de $u_n$.
- **Raison** $r$ d’une suite arithmétique : différence constante $u_{n+1} - u_n$.
- **Raison** $q$ d’une suite géométrique : rapport constant $\dfrac{u_{n+1}}{u_n}$.
- **Somme des $n$ premiers termes** : $S_n = u_0 + \dots + u_{n-1}$.
- **Suite croissante / décroissante** : $u_{n+1} > u_n$ / $u_{n+1} < u_n$.
- **Suite infinie sommable** : $|q| < 1$, somme $= \dfrac{u_0}{1 - q}$.
