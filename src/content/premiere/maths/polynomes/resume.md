---
titre: Polynômes
accroche: "Polynômes de degré au plus 4 · Trinôme du second degré · Factorisation : division euclidienne, identification · Tableau de signes"
series: L1a, L1b, L'1, L2, LA, S1, S3, STEG, STIDD
ordre: 2
duree: 45
demo: false
objectifs:
  - Polynômes de degré au plus 4
  - Trinôme du second degré
  - "Factorisation : division euclidienne, identification"
  - Tableau de signes
---

## L’essentiel du chapitre

:::formule Polynôme et degré
$P(x) = a_n x^n + \dots + a_1 x + a_0$ ; $\deg P = n$ si $a_n \neq 0$. Le terme de plus haut degré décide du comportement de $P$ aux infinis.
:::

:::formule Discriminant du trinôme du second degré
$$
\Delta = b^2 - 4ac
$$

- $\Delta > 0$ : deux racines $x_1 = \dfrac{-b-\sqrt{\Delta}}{2a}$, $x_2 = \dfrac{-b+\sqrt{\Delta}}{2a}$ ;
- $\Delta = 0$ : racine double $x_0 = -\dfrac{b}{2a}$ ;
- $\Delta < 0$ : aucune racine réelle.
:::

:::formule Forme factorisée et signe
$$
ax^2 + bx + c = a(x - x_1)(x - x_2)
$$

La forme canonique $a\left(x + \dfrac{b}{2a}\right)^2 - \dfrac{\Delta}{4a}$ donne le sommet de la parabole $\left(-\dfrac{b}{2a}\,;\,-\dfrac{\Delta}{4a}\right)$.
:::

:::formule Somme et produit des racines
$$
x_1 + x_2 = -\frac{b}{a} \qquad x_1 x_2 = \frac{c}{a}
$$
:::

:::formule Division euclidienne
$$
P = (x - \alpha) Q + R \quad \text{avec} \quad R = P(\alpha)
$$

$(x - \alpha)$ divise $P$ **si et seulement si** $P(\alpha) = 0$.
:::

:::formule Identités remarquables
- $a^2 - b^2 = (a-b)(a+b)$
- $a^2 \pm 2ab + b^2 = (a \pm b)^2$
:::

:::formule Signe d’un produit
Un produit est $> 0$ si les facteurs ont le **même signe**, $< 0$ s’ils ont des **signes contraires**. Un facteur carré est toujours $\geq 0$.
:::

## Méthode express

1. **Donner le degré** : repérer le coefficient de plus haut degré et le signe du coefficient principal.
2. **Résoudre $ax^2+bx+c=0$** : calculer $\Delta$, puis les racines dans l’ordre croissant.
3. **Factoriser** : facteur commun → identités remarquables → discriminant (ou complétion du carré pour $x^4+4a^4$).
4. **Division euclidienne** par $(x-\alpha)$ : divisions successives, reste $= P(\alpha)$, vérification par développements.
5. **Tableau de signes** : facteurs en lignes, bornes croissantes, signes changés aux annulations, signe du produit en dernière ligne.
6. **Résoudre l’inéquation** en lisant le tableau (attention aux bornes exclues si le signe est strict).

:::erreur Les erreurs qui coûtent des points
1. $\Delta = b^2 + 4ac$ au lieu de $b^2 - 4ac$.
2. Oublier le coefficient $a$ en factorisant : $a(x-x_1)(x-x_2)$.
3. Racines mal rangées ($x_1 > x_2$) ou tableau avec bornes non croissantes.
4. Changer le signe d’un facteur carré dans le tableau.
5. Oublier la ligne « signe de $P$ » ou conclure un signe en oubliant les bornes strictes ($>$ ou $<$ : bornes exclues).
:::

## Vocabulaire

- **Coefficient** : réel multipliant une puissance de $x$.
- **Degré** : plus haut exposant de coefficient non nul.
- **Discriminant** $\Delta = b^2 - 4ac$ : nombre de racines réelles d’un trinôme.
- **Racine** : valeur $\alpha$ telle que $P(\alpha) = 0$.
- **Division euclidienne** : $P = D \times Q + R$ avec $\deg R < \deg D$.
- **Quotient** $Q$ et **reste** $R$ de la division.
- **Identités remarquables** : formules de factorisation $(a-b)(a+b)$, $(a \pm b)^2$.
- **Tableau de signes** : tableau donnant le signe d’un produit sur chaque intervalle.
- **Trinôme irréductible** : trinôme du second degré de discriminant strictement négatif ; il ne se factorise pas sur $\mathbb{R}$.
