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

:::remarque À quoi ça sert au BAC ?
Les primitives sont l'antidérivation : elles servent à résoudre les équations différentielles simples, à calculer des aires (terminale) et à justifier des questions de « trouver $F$ telle que $F' = f$ » dans les études de fonctions. Au BAC de Première, une question de primitive vaut 1 à 2 points et la méthode est purement algorithmique : mémoriser le tableau des primitives, ajouter la constante $C$, vérifier en dérivant.

:::

## Définition

:::definition Primitive
Soit $f$ une fonction définie sur un intervalle $I$. Une **primitive** de $f$ sur $I$ est une fonction $F$ dérivable sur $I$ telle que
$$
\forall x \in I, \ F'(x) = f(x).
$$
:::

:::remarque L'ensemble des primitives
Si $F$ est une primitive de $f$, alors toute primitive de $f$ s'écrit $F + C$ avec $C$ une constante. On note
$$
\int f(x) \, dx = F(x) + C \quad (\text{avec } F' = f).
$$

Deux primitives d'une même fonction ne diffèrent que par une **constante**.
:::

:::exemple Vérification
$F(x) = \dfrac{x^3}{3} + 2x$ : $F'(x) = x^2 + 2$. Donc $F$ est une primitive de $x \mapsto x^2 + 2$, et toutes les primitives sont $\dfrac{x^3}{3} + 2x + C$.
:::

:::erreur Erreurs classiques
1. Oublier la **constante $C$** dans la réponse (« écrire toutes les primitives » impose $+ C$).
2. Confondre primitive et dérivée (sens inverses : on **passe de $f$ à $F$** en remontant).
3. Ajouter $+ C$ quand on demande **une** primitive (facultatif, mais $+ C$ reste juste).
:::

## Primitives des fonctions usuelles

:::formule Tableau des primitives (à connaître)
Pour $n \geq 0$ et $a \neq 0$ :

| $f(x)$ | Primitive $F(x)$ |
| --- | --- |
| $0$ | $C$ |
| $1$ | $x + C$ |
| $x^n$ ($n \neq -1$) | $\dfrac{x^{n+1}}{n+1} + C$ |
| $\dfrac{1}{x}$ ($x > 0$) | $\ln x + C$ |
| $e^x$ | $e^x + C$ |
| $e^{ax}$ | $\dfrac{e^{ax}}{a} + C$ |
| $\sin x$ | $-\cos x + C$ |
| $\cos x$ | $\sin x + C$ |
| $\dfrac{1}{x^2}$ | $-\dfrac{1}{x} + C$ |
| $\dfrac{1}{\sqrt{x}}$ ($x > 0$) | $2\sqrt{x} + C$ |
:::

:::methode Calculer une primitive (méthode en 3 étapes)
1. **Reconnaître** la forme de $f$ dans le tableau (ou décomposer : somme, produit par une constante) ;
2. **écrire** la primitive en ajoutant $+ C$ ;
3. **vérifier** en dérivant : $F' = f$ ?

*Exemple :* $f(x) = 3x^2 + \dfrac{2}{x} - 5$ (avec $x > 0$) :
$$
F(x) = x^3 + 2\ln x - 5x + C
$$
*Vérification :* $F'(x) = 3x^2 + \dfrac{2}{x} - 5$ $ \checkmark$
:::

:::methode Passer d'une équation différentielle à une primitive
Équation : $F'(x) = f(x)$ avec une condition $F(a) = b$ :
1. écrire $F(x) = \displaystyle\int f + C$ (primitive générale) ;
2. utiliser la condition $F(a) = b$ pour **déterminer $C$** ;
3. donner la solution **particulière**.

*Exemple :* $F'(x) = 2x + 1$ et $F(1) = 4$ : $F(x) = x^2 + x + C$ ; $F(1) = 2 + C = 4$ donc $C = 2$ et $F(x) = x^2 + x + 2$.
:::

:::piege Pièges de notation
- $\dfrac{x^{n+1}}{n+1}$ : ne pas oublier que $n \neq -1$ (le cas $n = -1$ donne $\ln x$) ;
- $\int \dfrac{1}{x} dx = \ln|x| + C$ sur un intervalle qui traverserait $0$ (au BAC, préciser $x > 0$ ou $x < 0$) ;
- une primitive est définie **sur un intervalle** : ne pas écrire de valeurs en dehors du domaine.
:::

## Ce qu'il faut retenir

- Primitive : $F' = f$ ; l'ensemble : $F + C$ (constante arbitraire).
- Tableau : $x^n \to \dfrac{x^{n+1}}{n+1}$ ($n \neq -1$), $\dfrac{1}{x} \to \ln x$, $e^x \to e^x$, $\sin x \to -\cos x$, $\cos x \to \sin x$.
- Toujours **vérifier en dérivant** ; toujours ajouter $+ C$ quand on demande « toutes les primitives ».
- Condition initiale $F(a) = b$ : sert à calculer $C$ (solution particulière).
- Primitives de $f + g$ : somme des primitives ; de $\lambda f$ : $\lambda \times$ primitive.
