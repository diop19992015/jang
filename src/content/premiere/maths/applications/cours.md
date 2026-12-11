---
titre: Applications
accroche: Image directe, image réciproque · Injection, surjection, bijection · Application réciproque et composition
series: S1, S2, S3, S4, S5, STIDD
ordre: 43
duree: 45
demo: false
objectifs:
  - Image directe, image réciproque
  - Injection, surjection, bijection
  - Application réciproque et composition
---

:::remarque À quoi ça sert au BAC ?
Ce chapitre donne le langage précis pour parler des fonctions : images, ensembles de définition et d'arrivée, injection, surjection, bijection et application réciproque. Au BAC, ces notions servent à résoudre des équations du type $f(x) = k$ (en reliant le nombre de solutions à la bijectivité), à justifier l'existence de $f^{-1}$ et à manipuler les fonctions composées dans les études. Une question de vocabulaire ou de démonstration d'injection/surjection vaut 1 à 3 points.

:::

## Images et images réciproques

:::definition Image directe et image réciproque
Soit $f : E \to F$.

- **Image** d'un élément $x \in E$ : $f(x) \in F$ ;
- **image de l'ensemble** $A \subseteq E$ :
$$
f(A) = \{f(x) \mid x \in A\} \subseteq F
$$
- **image réciproque** d'un élément $y \in F$ :
$$
f^{-1}(y) = \{x \in E \mid f(x) = y\} \subseteq E
$$
- **image réciproque de l'ensemble** $B \subseteq F$ :
$$
f^{-1}(B) = \{x \in E \mid f(x) \in B\} \subseteq E
$$
:::

:::remarque À ne pas confondre
- $f^{-1}(y)$ est un **ensemble** (peut être vide, un singleton, ou plusieurs points) ;
- $f^{-1}$ **sans parenthèse** désigne l'application réciproque (uniquement si $f$ est une bijection !) ;
- $f^{-1}(\{y\})$ est la même chose que $f^{-1}(y)$.
:::

:::exemple Image et image réciproque
$f : x \mapsto x^2$ définie sur $\mathbb{R}$ :
- $f(\{-1\,;0\,;2\}) = \{1\,;0\,;4\} = \{0\,;1\,;4\}$ ;
- $f^{-1}(4) = \{-2\,;2\}$ (ensemble des antécédents de $4$) ;
- $f^{-1}(9) = \{-3\,;3\}$ ; $f^{-1}(-1) = \varnothing$ (aucun antécédent) ;
- $f^{-1}([0\,;4]) = [-2\,;2]$.
:::

:::erreur Erreurs classiques
1. Écrire $f^{-1}(4) = 2$ : c'est **faux**, $f^{-1}(4) = \{-2\,;2\}$ (c'est un ensemble !).
2. Confondre $f(A)$ (qui vit dans $F$) et $f^{-1}(B)$ (qui vit dans $E$).
3. Utiliser $f^{-1}$ comme fonction sans avoir vérifié la **bijectivité**.
:::

## Injection, surjection, bijection

:::formule Définitions
Soit $f : E \to F$ :

| Notion | Définition | Équivalent |
| --- | --- | --- |
| **Injection** | $f(x) = f(x') \Rightarrow x = x'$ | antécédents **au plus un** : $\vert f^{-1}(y)\vert \leq 1$ |
| **Surjection** | $\forall y \in F,\ f^{-1}(y) \neq \varnothing$ | image $= F$ : $\vert f^{-1}(y)\vert \geq 1$ |
| **Bijection** | injection **et** surjection | **exactement un** antécédent : $\vert f^{-1}(y)\vert = 1$ |
:::

:::methode Démontrer une injection
1. Soit $x$, $x'$ tels que $f(x) = f(x')$ ;
2. développer l'égalité ;
3. **factoriser** : $g(x)(x - x') = 0$ par exemple ;
4. conclure $x = x'$ (en précisant qu'un facteur ne s'annule pas).

*Exemple :* $f(x) = 3x + 2$ : $3x + 2 = 3x' + 2 \Rightarrow 3(x - x') = 0 \Rightarrow x = x'$ : injection.
:::

:::methode Démontrer une surjection
1. Soit $y \in F$ **quelconque** ;
2. résoudre $f(x) = y$ pour $x$ ;
3. montrer que la solution appartient à $E$ (vérifier les contraintes) ;
4. conclure : tout $y$ a au moins un antécédent.

*Exemple :* $f(x) = 3x + 2$ sur $\mathbb{R}$ : $x = \dfrac{y - 2}{3} \in \mathbb{R}$ toujours : surjection.
:::

:::erreur Erreurs classiques
1. « $f(0) = 2$ donc2 existe » : donner **un** exemple ne prouve pas la surjection (il faut tout $y$).
2. Démontrer l'injection en étudiant le signe de $f(x) - f(x')$ sans conclure $x = x'$.
3. Oublier de préciser le **domaine** et le **codomaine** : injection sur $\mathbb{R}$ peut ne pas l'être sur $[0\,;+\infty[$.
:::

## Bijection et application réciproque

:::formule Théorème
Si $f : E \to F$ est une **bijection**, il existe une unique application $f^{-1} : F \to E$ telle que
$$
\forall x \in E, \ f^{-1}(f(x)) = x \qquad \text{et} \qquad \forall y \in F, \ f(f^{-1}(y)) = y.
$$

$f^{-1}$ est elle-même une bijection, et $(f^{-1})^{-1} = f$.
:::

:::methode Calculer une application réciproque
1. Écrire $y = f(x)$ ;
2. **isoler** $x$ en fonction de $y$ ;
3. permuter les lettres : $f^{-1}(y) = \dots$, donc $f^{-1}(x) = \dots$ ;
4. préciser le **domaine** de $f^{-1}$ (= image de $f$).

*Exemple :* $f(x) = \dfrac{2x+1}{x-3}$ ($x \neq 3$) : $y = \dfrac{2x+1}{x-3} \Rightarrow yx - 3y = 2x + 1 \Rightarrow x(y - 2) = 3y + 1 \Rightarrow x = \dfrac{3y+1}{y-2}$. Donc $f^{-1}(x) = \dfrac{3x+1}{x-2}$ ($x \neq 2$).
:::

:::remarque Image directe par $f^{-1}$
$f^{-1}(B)$ avec $f^{-1}$ bijective : c'est l'image de $B$ par l'application réciproque. Attention à ne pas écrire $f^{-1}(B) = \{y \mid f(y) \in B\}$ : c'est la **mauvaise** définition (le bon ensemble est $\{x \mid f(x) \in B\}$).
:::

## Composition

:::formule Composition
Soient $f : E \to F$ et $g : F \to G$. La fonction $g \circ f : E \to G$ est définie par
$$
(g \circ f)(x) = g(f(x)).
$$

- **Attention au sens** : $g \circ f$ se lit « $g$ de $f$ de $x$ », on applique $f$ **d'abord** ;
- $(g \circ f)^{-1} = f^{-1} \circ g^{-1}$ (sens inversé) ;
- la composition n'est **pas commutative** : $g \circ f \neq f \circ g$ en général.
:::

:::exemple Composition
$f(x) = x + 1$ et $g(x) = x^2$ :
- $(g \circ f)(x) = (x + 1)^2$ ;
- $(f \circ g)(x) = x^2 + 1$.

Les deux sont différentes $ \checkmark$
:::

:::piege Pièges de vocabulaire
- « $f$ est réciproque de $g$ » : $f = g^{-1}$ seulement si $g$ est bijective ;
- $f^{-1}(x)$ n'est **pas** $\dfrac{1}{f(x)}$ ;
- une fonction injective mais non surjective n'a **pas** d'application réciproque sur tout le codomaine (mais si sur son image).
:::

## Ce qu'il faut retenir

- $f(A)$ : ensemble des images ; $f^{-1}(y)$ : ensemble des antécédents (toujours un ensemble).
- Injection : au plus un antécédent ; surjection : au moins un ; bijection : exactement un.
- Injection : résoudre $f(x) = f(x') \Rightarrow x = x'$ ; surjection : résoudre $f(x) = y$ pour tout $y$.
- Bijection $\Rightarrow$ existe $f^{-1}$ ; calcul : isoler $x$ puis permuter les lettres, domaine = image de $f$.
- $(g \circ f)(x) = g(f(x))$ : on applique $f$ en premier ; $(g \circ f)^{-1} = f^{-1} \circ g^{-1}$.
