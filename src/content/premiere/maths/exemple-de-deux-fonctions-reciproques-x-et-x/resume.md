---
titre: "Exemple de deux fonctions réciproques : x² et √x"
accroche: Courbes symétriques par rapport à la droite y = x
series: L1a, L1b, L'1, L2, LA, STEG
ordre: 10
duree: 45
demo: false
objectifs:
  - Courbes symétriques par rapport à la droite y = x
---

## L’essentiel du chapitre

:::formule Fonction réciproque
$f : I \to J$ bijective admet une réciproque $f^{-1} : J \to I$ définie par
$$
f^{-1}(y) = x \iff f(x) = y
$$

$\text{Dom}(f^{-1}) = \text{Im}(f)$ et $\text{Im}(f^{-1}) = \text{Dom}(f)$.
:::

:::formule Condition d’existence
Pour une fonction **continue** sur un intervalle, $f$ admet une réciproque $\iff$ $f$ est **strictement monotone** (donc bijective sur son image). Il faut toujours donner le domaine.
:::

:::formule La paire canonique (sur $[0\,;+\infty[$)
$$
x \mapsto x^2 \ \text{et} \ x \mapsto \sqrt{x} \ \text{sont réciproques l'une de l'autre sur } [0\,;+\infty[
$$

Composition : $\sqrt{x^2} = x$ pour $x \geq 0$, mais $\sqrt{x^2} = |x|$ pour tout réel $x$.
:::

:::formule Symétrie par rapport à $y = x$
$$
A(a\,;b) \in \mathcal{C}_f \iff B(b\,;a) \in \mathcal{C}_{f^{-1}}
$$

Les deux courbes sont symétriques par rapport à la droite $y = x$.
:::

:::formule Propriétés
- $f$ et $f^{-1}$ ont le **même sens de variation** ;
- $f^{-1}(f(x)) = x$ sur $\text{Dom}(f)$ et $f(f^{-1}(y)) = y$ sur $\text{Im}(f)$ ;
- $(f^{-1})^{-1} = f$ ;
- pour la paire $x^2$ et $\sqrt{x}$, les points $(0\,;0)$ et $(1\,;1)$, situés sur la droite $y = x$, appartiennent aux deux courbes.
:::

## Méthode express

1. **Exister** : vérifier que $f$ est strictement monotone sur son domaine (sinon, restreindre le domaine).
2. **Écrire la réciproque** : résoudre $y = f(x)$ par rapport à $x$, puis échanger les lettres.
3. **Domaine de $f^{-1}$** : c’est l’**image** de $f$ — ne jamais recopier le domaine de $f$ sans vérifier.
4. **Symétrie** : transformer chaque point $(a\,;b)$ en $(b\,;a)$ pour passer d’une courbe à l’autre.
5. **Compositions** : $f(f^{-1}(y)) = y$ uniquement si $y$ est dans le bon domaine.
6. **Piège $\sqrt{x^2}$** : toujours $\sqrt{x^2} = |x|$.

:::erreur Les erreurs qui coûtent des points
1. $f^{-1}(x) = \dfrac{1}{f(x)}$ : le « $-1$ » n’est pas une puissance.
2. Donner la réciproque de $x^2$ sur $\mathbb{R}$ : la fonction n’est pas injective, la réciproque n’existe pas.
3. Oublier le domaine de $f^{-1}$ (= image de $f$).
4. Écrire $\sqrt{x^2} = x$ pour tout réel $x$ (c’est $|x|$).
5. Inverser les points : $(a\,;b)$ devient $(b\,;a)$, pas $(-a\,;-b)$.
:::

## Vocabulaire

- **Bijection** : injective **et** surjective : chaque élément de l’image a exactement un antécédent.
- **Injective** : $f(x_1) = f(x_2) \Rightarrow x_1 = x_2$.
- **Fonction réciproque** $f^{-1}$ : qui échange les rôles du domaine et de l’image.
- **Symétrie par rapport à $y = x$** : échange des abscisses et ordonnées.
- **Sens de variation** : croissance ou décroissance (inchangée par la réciprocité).
- **$\sqrt{x^2} = |x|$** : racine carrée d’un carré, toujours positive.
