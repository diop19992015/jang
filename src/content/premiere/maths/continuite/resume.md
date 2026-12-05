---
titre: Continuité
accroche: Continuité en un point, sur un intervalle · Prolongement par continuité · Théorème des valeurs intermédiaires
series: S2, S4, S5
ordre: 37
duree: 45
demo: false
objectifs:
  - Continuité en un point, sur un intervalle
  - Prolongement par continuité
  - Théorème des valeurs intermédiaires
---

## L’essentiel du chapitre

:::formule Continuité en un point
$$
f \text{ continue en } a \iff \lim_{x \to a} f(x) = f(a) \text{ (limite existe, } f(a) \text{ défini, égalité)}
$$
:::

:::formule Fonctions continues
Polynômes (sur $\mathbb{R}$) ; $\dfrac{1}{x}$ (hors $0$) ; $\sqrt{x}$ ($x \geq 0$) ; $\ln x$ ($x > 0$) ; continuïté stable par **somme, produit, quotient, composition**.
:::

:::formule Prolongement
$$
\lim_{x \to a} f(x) = \ell \ \text{mais } f(a) \text{ indéfinie} \ \Rightarrow \ \text{poser } f(a) = \ell \text{ pour rendre continue}
$$
:::

:::formule Théorème des valeurs intermédiaires
$f$ continue sur $[a\,;b]$ et $k$ entre $f(a)$ et $f(b)$ :
$$
\boxed{\exists\, c \in [a\,;b] \text{ tel que } f(c) = k}
$$
:::

:::formule Signes contraires (cas $k = 0$)
$g$ continue sur $[a\,;b]$ et $g(a) \times g(b) < 0 \Rightarrow \exists\, c \in [a\,;b],\ g(c) = 0$.
:::

## Méthode express

1. **Continuité en $a$** : vérifier les 3 conditions ($f(a)$ défini, limite existe, $\lim = f(a)$).
2. **Continuité globale** : décomposer en fonctions usuelles, appliquer les règles de stabilité, préciser le **domaine**.
3. **Trou** : calculer la limite, proposer le prolongement $f(a) = \lim$.
4. **TVI** : définir $g$ continue sur un intervalle $[a\,;b]$, montrer $g(a)$ et $g(b)$ de signes contraires, appliquer le théorème, conclure avec l'intervalle.
5. **« Il existe $c$ tel que $f(c) = k$ »** : ramener à $g = f - k$ et utiliser le TVI.
6. Toujours **citer le théorème** (existence garantie par la continuité, pas par le calcul).

:::erreur Les erreurs qui coûtent des points
1. Conclure la continuité sans vérifier que la limite **vaut** $f(a)$.
2. Appliquer le TVI sur un ensemble qui n'est **pas un intervalle** (ex. $[-2\,;2] \setminus \{0\}$).
3. Oublier de dire « $f$ continue sur $[a\,;b]$ » avant d'invoquer le TVI.
4. Annoncer l'unicité d'une racine avec le TVI (il garantit seulement l'existence).
5. Donner une racine approchée « à l'œil » sans passer par le signe de $g(a)$, $g(b)$.
:::

## Vocabulaire

- **Continuité en un point** : $\lim\limits_{x \to a} f(x) = f(a)$.
- **Continue sur un intervalle** : continue en tout point de l'intervalle (bornes incluses si fermées).
- **Trou** : point où la fonction n'est pas définie mais où la limite existe.
- **Prolongement par continuité** : définir $f(a)$ par la limite pour combler un trou.
- **Théorème des valeurs intermédiaires (TVI)** : une fonction continue prend toutes les valeurs entre deux images.
- **Racine / solution** : $c$ tel que $g(c) = 0$.
- **Signes contraires** : $g(a)$ et $g(b)$ de signes opposés (produit négatif).
