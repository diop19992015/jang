---
titre: Primitives
accroche: Définition et ensemble des primitives · Primitives des fonctions usuelles
series: S1, S3, STIDD
ordre: 34
duree: 45
demo: false
objectifs:
  - Définition et ensemble des primitives
  - Primitives des fonctions usuelles
---

## L’essentiel du chapitre

:::formule Définition
$F$ est une **primitive** de $f$ sur $I$ $\iff F'(x) = f(x)$ pour tout $x \in I$.
:::

:::formule Ensemble des primitives
$$
\int f(x)\,dx = F(x) + C \quad (C \in \mathbb{R})
$$

Deux primitives d'une même fonction diffèrent par une constante.
:::

:::formule Tableau des primitives
| $f(x)$ | $F(x)$ |
| --- | --- |
| $x^n$ ($n \neq -1$) | $\dfrac{x^{n+1}}{n+1} + C$ |
| $\dfrac{1}{x}$ | $\ln x + C$ |
| $e^x$ / $e^{ax}$ | $e^x + C$ / $\dfrac{e^{ax}}{a} + C$ |
| $\sin x$ / $\cos x$ | $-\cos x + C$ / $\sin x + C$ |
| $\dfrac{1}{x^2}$ | $-\dfrac{1}{x} + C$ |
| $\dfrac{1}{\sqrt{x}}$ | $2\sqrt{x} + C$ |
:::

:::formule Propriétés
$$
(F + G)' = F' + G' \quad \Rightarrow \quad \text{primitive de } f + g = \text{prim. de } f + \text{prim. de } g
$$

$(\lambda F)' = \lambda F'$ : on factorise les constantes.
:::

:::formule Condition initiale
$F'(x) = f(x)$ et $F(a) = b$ $\Rightarrow$ calculer $C$ dans $F(x) = \int f + C$, puis donner la solution **particulière**.
:::

## Méthode express

1. **Décomposer** $f$ en somme de termes reconnaissables (constante × puissance, $1/x$, $e^{ax}$…).
2. **Appliquer** le terme à terme le tableau (ne jamais « inventer » une règle).
3. Ajouter **$+ C$** si l'on demande toutes les primitives.
4. **Vérifier** en dérivant : $F' = f$ ?
5. Si condition $F(a) = b$ : remplacer $x$ par $a$, résoudre pour $C$.
6. Préciser le **domaine** ($x > 0$ pour $\ln x$ et $\dfrac{1}{x}$…).

:::erreur Les erreurs qui coûtent des points
1. Omettre $+ C$ dans « toutes les primitives ».
2. $\displaystyle\int x^{-1} dx$ traitée comme $x^0/0$ : c'est $\ln x + C$.
3. Oublier le facteur $\dfrac{1}{a}$ devant $e^{ax}$ ou $\sin(ax)$.
4. Confondre sens : primitive = **remonter** ($F$ depuis $f$), dérivée = **descendre**.
5. Répondre avec une fonction non dérivable sur tout l'intervalle (ex. $\ln x$ sur $\mathbb{R}$).
:::

## Vocabulaire

- **Primitive** : fonction $F$ dont la dérivée est $f$.
- **Antidérivation** : opération qui consiste à trouver une primitive.
- **Ensemble des primitives** : $F + C$, $C$ constante arbitraire.
- **Constante d'intégration** : $C$ ajoutée à toute primitive.
- **Condition initiale** : valeur $F(a) = b$ fixant $C$.
- **Solution particulière** : primitive vérifiant la condition initiale.
- **Notation** $\displaystyle\int f(x)\,dx$ : représente l'ensemble des primitives.
