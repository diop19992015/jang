---
titre: Notion de fonction
accroche: Image et antécédent · Ensemble de définition · Parité
series: L1a, L1b, L'1, L2, LA, STEG
ordre: 3
duree: 45
demo: false
objectifs:
  - Image et antécédent
  - Ensemble de définition
  - Parité
---

## L’essentiel du chapitre

:::formule Fonction
$f : E \to F$ associe à **chaque** $x \in E$ **un unique** $f(x) \in F$.
- $E$ : ensemble de définition ;
- $f(E)$ : ensemble des images ;
- $x$ tel que $f(x) = b$ : antécédent(s) de $b$.
:::

:::formule Image et image réciproque
$$
f(A) = \{f(x) \ ; \ x \in A\} \qquad f^{-1}(B) = \{x \ ; \ f(x) \in B\}
$$

$f(x) = b \iff x \in f^{-1}(\{b\})$.
:::

:::formule Ensemble de définition
| Expression | Condition |
| --- | --- |
| $\dfrac{1}{u}$ | $u \neq 0$ |
| $\sqrt{u}$ | $u \geq 0$ (et $u > 0$ si au dénominateur) |
| $\ln u$ (Terminale) | $u > 0$ |
:::

:::formule Parité (domaine symétrique nécessaire)
- **Paire** : $f(-x) = f(x)$, symétrie par rapport à l’axe des ordonnées.
- **Impaire** : $f(-x) = -f(x)$, symétrie par rapport à l’origine.
- Sinon : **ni paire ni impaire**.
:::

:::formule Cas particuliers
- $x \mapsto x^{2n}$ est paire sur $\mathbb{R}$ ; $x \mapsto x^{2n+1}$ est impaire.
- $|x|$, $\cos x$ : paires ; $\operatorname{sgn}(x)$, $\sin x$, $\dfrac{1}{x}$ (sur $\mathbb{R}^*$) : impaires.
:::

## Méthode express

1. **Donner $f(a)$** : remplacer $x$ par $a$ dans l’expression, en respectant le domaine.
2. **Résoudre $f(x) = b$** : poser l’équation, trouver tous les antécédents, vérifier qu’ils sont dans $D_f$.
3. **Déterminer $D_f$** : exclure les zéros de dénominateur, imposer $u \geq 0$ sous une racine et $u > 0$ sous un logarithme.
4. **Tester la parité** : d’abord la symétrie du domaine, puis calcul de $f(-x)$, puis comparaison.
5. **Lire un graphe** : images, antécédents (intersections), inéquations (position par rapport à une horizontale).

:::erreur Les erreurs qui coûtent des points
1. Donner un antécédent unique là où il y en a deux ($x^2 = 9$ donne $x = \pm 3$).
2. Oublier de vérifier que la solution appartient à $D_f$ après résolution.
3. Déclarer une fonction paire alors que son domaine n’est pas symétrique ($\sqrt{x}$, $\ln x$).
4. Écrire « $f^{-1}$ » pour désigner une fonction réciproque alors que $f^{-1}(B)$ désigne ici une image réciproque d’ensemble.
5. Simplifier un quotient sans exclure la valeur qui annule le dénominateur.
:::

## Vocabulaire

- **Fonction** : association univoque d’éléments de $E$ à des éléments de $F$.
- **Ensemble de définition** $D_f$ : valeurs de $x$ pour lesquelles $f(x)$ existe.
- **Image** de $x$ : valeur $f(x)$.
- **Antécédent** de $b$ : $x$ tel que $f(x) = b$.
- **Image directe** $f(A)$ : ensemble des images des éléments de $A$.
- **Image réciproque** $f^{-1}(B)$ : ensemble des antécédents des éléments de $B$.
- **Ensemble d’arrivée** $F$ : ensemble où vivent les images.
- **Graphe** : ensemble des points $M(x\,;\,f(x))$.
- **Parité** : paire ($f(-x)=f(x)$), impaire ($f(-x)=-f(x)$), ou ni l’une ni l’autre.
