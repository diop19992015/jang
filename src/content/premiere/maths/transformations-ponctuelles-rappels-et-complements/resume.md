---
titre: "Transformations ponctuelles : rappels et compléments"
accroche: Homothétie et translation · Propriété caractéristique · Expression analytique
series: S1, S3, STIDD
ordre: 16
duree: 45
demo: false
objectifs:
  - Homothétie et translation
  - Propriété caractéristique
  - Expression analytique
---

## L’essentiel du chapitre

:::formule Translation
$M'$ est l’image de $M$ par la translation de vecteur $\vec{u}(a\,;\,b)$ si et seulement si $\overrightarrow{MM'} = \vec{u}$, donc :
$$
M(x\,;\,y) \mapsto M'(x+a\,;\,y+b)
$$
:::

:::formule Homothétie
$M'$ est l’image de $M$ par $H(O\,;\,k)$ si et seulement si $\overrightarrow{OM'} = k\,\overrightarrow{OM}$. Avec $O(x_O\,;\,y_O)$ :
$$
x' = x_O + k(x - x_O), \qquad y' = y_O + k(y - y_O)
$$
:::

:::formule Cas particuliers
- $k = 1$ : identité ; $k = 0$ : tous les points en $O$ ; $k = -1$ : **symétrie centrale** de centre $O$.
- $H(O\,;\,k)$ envoie $\overrightarrow{M_1M_2}$ en $k\,\overrightarrow{M_1M_2}$ : $(M_1M_2) \parallel (M_1'M_2')$ et les longueurs sont dans le rapport $|k|$.
:::

:::formule Ce qui se conserve
| Transformation | Conservé |
| --- | --- |
| Translation | distances, angles, alignements, milieux, parallélisme |
| Homothétie | alignements, parallélisme, milieux, rapports de longueurs, angles |

Les **aires** sont multipliées par $k^2$ pour une homothétie de rapport $k$.
:::

:::formule Compositions simples
$$
T_{\vec{v}} \circ T_{\vec{u}} = T_{\vec{u}+\vec{v}} \qquad H(O\,;\,k') \circ H(O\,;\,k) = H(O\,;\,kk')
$$

La composée de deux symétries centrales de centres $O$, $O'$ est la translation de vecteur $2\overrightarrow{OO'}$.
:::

## Méthode express

1. **Calculer les vecteurs** $\overrightarrow{AA'}$, $\overrightarrow{BB'}$… : s’ils sont tous égaux à $\vec{u}$, c’est une translation de vecteur $\vec{u}$.
2. Sinon, **chercher un centre** $O$ : vérifier $\overrightarrow{OM'} = k\,\overrightarrow{OM}$ avec le même $k$ pour tous les points ; $k = \dfrac{x' - x_O}{x - x_O}$ (si le dénominateur ne s’annule pas).
3. **Écrire l’expression analytique** : translation → ajout du vecteur ; homothétie → $x_O + k(x-x_O)$.
4. **Exploiter une propriété** : image d’un vecteur, parallélisme, rapport de longueurs, aire multipliée par $k^2$.
5. **Vérifier le sens** : $\overrightarrow{MM'} = \vec{u}$ part de $M$ ; l’ordre des points dans un vecteur change son signe.

:::erreur Les erreurs qui coûtent des points
1. Inverser le sens du vecteur : écrire $\overrightarrow{M'M}$ au lieu de $\overrightarrow{MM'}$ pour la translation.
2. Oublier le centre dans l’expression analytique : si $O$ n’est pas l’origine, ce n’est pas $x' = kx$ mais $x' = x_O + k(x - x_O)$.
3. Confondre $k = -1$ (symétrie centrale) avec $k = 1$ (identité) : $M' = 2O - M$ et non $M$.
4. Dire que l’homothétie multiplie les aires par $k$ : c’est par $k^2$.
5. Affirmer qu’une translation a un point fixe : si $\vec{u} \neq \vec{0}$, aucun point n’est fixe.
:::

## Vocabulaire

- **Image d’un point** : le point obtenu par la transformation.
- **Point fixe** : point qui est son propre image.
- **Vecteur de translation** : $\vec{u}$ tel que $\overrightarrow{MM'} = \vec{u}$ pour tout $M$.
- **Centre et rapport d’une homothétie** : point $O$ et réel $k$ tels que $\overrightarrow{OM'} = k\,\overrightarrow{OM}$.
- **Propriété caractéristique** : équivalence « $M'$ est l’image de $M$ **si et seulement si** » qui sert de preuve.
- **Symétrie centrale** : homothétie de rapport $-1$.
- **Composition** : application d’une transformation puis d’une autre ($T \circ H$ : d’abord $H$, puis $T$).
