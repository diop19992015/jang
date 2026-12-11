---
titre: "Fonctions numériques : généralités"
accroche: Image directe, image réciproque · Fonctions bornées, parité, périodicité · Fonctions associées et composées
series: S1, S3, STIDD
ordre: 30
duree: 45
demo: false
objectifs:
  - Image directe, image réciproque
  - Fonctions bornées, parité, périodicité
  - Fonctions associées et composées
---

## L’essentiel du chapitre

:::formule Image directe et image réciproque
$$
f(A) = \{\, f(x) \mid x \in A \,\} \qquad f^{-1}(B) = \{\, x \in D_f \mid f(x) \in B \,\}
$$

- $f(A)$ : un ensemble de **valeurs** $y$ → étendu par les variations de $f$ sur $A$.
- $f^{-1}(B)$ : un ensemble d’**abscisses** $x$ → obtenu en résolvant $f(x) \in B$.
:::

:::formule Fonctions bornées
- Minorée par $m$ : $f(x) \geq m$ ; majorée par $M$ : $f(x) \leq M$ ; **bornée** : les deux.
- $-1 \leq \sin x \leq 1$ et $-1 \leq \cos x \leq 1$ : bornées.
- Sur $[\alpha\,;\,\beta]$ fermé, une fonction continue y est toujours bornée (max et min atteints).
:::

:::formule Parité (domaine symétrique exigé)
- $f(-x) = f(x)$ → **paire** → symétrie / axe des ordonnées.
- $f(-x) = -f(x)$ → **impaire** → symétrie / origine.
:::

:::formule Périodicité
$f(x + T) = f(x)$ pour tout $x$. Périodes usuelles : $\sin$, $\cos$ → $2\pi$ ; $\tan$ → $\pi$ ; $\sin(2x)$, $\cos(2x)$ → $\pi$ ; $\sin\!\left(\dfrac{x}{2}\right)$ → $4\pi$ ; déphasage ($\sin(x + \varphi)$) : sans effet sur la période.
:::

:::formule Composée
$$
(g \circ f)(x) = g\big(f(x)\big), \qquad D_{g \circ f} = \{\, x \in D_f \mid f(x) \in D_g \,\}
$$

En général $(g \circ f) \neq (f \circ g)$.
:::

:::formule Fonctions associées
| Associée | Effet graphique |
| --- | --- |
| $-f(x)$ | symétrie / axe des abscisses |
| $f(-x)$ | symétrie / axe des ordonnées |
| $\vert f(x)\vert$ | repli des portions sous l’axe |
| $f(\vert x\vert)$ | recopie symétrique de la partie droite |
| $\dfrac{1}{f(x)}$ | zéros de $f$ → asymptotes verticales |
:::

## Méthode express

1. **Image directe** : repérer le sens de variation (ou les extremums) sur l’ensemble $A$, écrire l’intervalle des valeurs.
2. **Image réciproque** : résoudre $f(x) \in B$ **dans $D_f$** ; conclure avec un ensemble (accolades ou intervalles).
3. **Bornes** : variations + limites ; vérifier si l’extrémum est atteint.
4. **Parité** : vérifier $D_f = -D_f$ **puis** calculer $f(-x)$.
5. **Période** : poser $f(x + T) - f(x) = 0$ et utiliser les périodes de $\sin$, $\cos$, $\tan$.
6. **Composée** : substituer $f(x)$ dans $g$, puis croiser les deux conditions sur le domaine.

:::erreur Les erreurs qui coûtent des points
1. Confondre image directe et image réciproque (valeurs $y$ vs abscisses $x$).
2. Étendre $f(A)$ sans regarder les variations : $x^2$ sur $[-2\,;\,3]$ n’a pas $[4\,;\,9]$ comme image.
3. Conclure la parité sans vérifier la symétrie du domaine.
4. Écrire que $\sin(2x)$ a pour période $2\pi$ : c’est $\pi$.
5. Domaine de $g \circ f$ : oublier la condition $f(x) \in D_g$.
:::

## Vocabulaire

- **Image directe** $f(A)$ : ensemble des images des points de $A$.
- **Image réciproque** $f^{-1}(B)$ : ensemble des points dont l’image appartient à $B$.
- **Borne supérieure / inférieure** : majorant / minorant optimal ; atteinte si c’est un max / min.
- **Paire / impaire** : symétries par rapport à l’axe des ordonnées / à l’origine.
- **Période fondamentale** : plus petite période strictement positive.
- **Fonction associée** : fonction dérivée de $f$ par $|f|$, $f(-x)$, $-f$, $1/f$…
- **Composée** $g \circ f$ : application de $f$ puis de $g$.
