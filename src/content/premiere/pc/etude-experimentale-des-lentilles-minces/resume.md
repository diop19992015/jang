---
titre: P5. Étude expérimentale des lentilles minces
accroche: Foyers et vergence · Construction et calcul de l’image · L’œil et la vision
series: L2, S1, S2, S3, S4, S5, STIDD
ordre: 5
duree: 40
demo: false
objectifs:
  - Foyers et vergence
  - Construction et calcul de l’image
  - L’œil et la vision
---

## L’essentiel du chapitre

:::formule Vergence
$$
V = \frac{1}{f}
$$

- $V$ en dioptries ($\mathrm{D} = \mathrm{m^{-1}}$), $f$ en $\mathrm{m}$.
- $V > 0$ : lentille **convergente** ($f > 0$) ; $V < 0$ : **divergente** ($f < 0$).
- Ex. : $f = 0{,}5\ \mathrm{m} \to V = 2\ \mathrm{D}$ ; $f = -0{,}2\ \mathrm{m} \to V = -5\ \mathrm{D}$.
:::

:::formule Construction de l’image (2 rayons)
1. Rayon **parallèle à l’axe** → sort par le foyer image $F'$ (divergente : prolongement par $F$).
2. Rayon **passant par $O$** → sans déviation.
Intersection = image $A'$.
:::

:::formule Relation de conjugaison
$$
\frac{1}{\overline{OF'}} + \frac{1}{\overline{OI'}} = \frac{1}{f}
$$

Distances en **mètres**, avec signes. $\overline{OI'} > 0$ : image réelle ; $\overline{OI'} < 0$ : image virtuelle.
:::

:::formule Grossissement
$$
G = \frac{\overline{OI'}}{\overline{OF'}}
$$

- $|G| > 1$ : image **agrandie** ; $|G| < 1$ : **diminuée**.
- $G > 0$ : image **droite** ; $G < 0$ : image **renversée**.
:::

:::formule Caractères selon la position de l’objet
| Objet | Image |
| --- | --- |
| Au-delà de $F$ ($d > f$) | réelle, renversée |
| Au foyer ($d = f$) | à l’infini |
| Entre $O$ et $F$ ($d < f$) | virtuelle, droite, agrandie |
:::

:::formule Correction de la vue
| Défaut | Lentille |
| --- | --- |
| Myopie | **divergente**, $V < 0$ |
| Hypermétropie | **convergente**, $V > 0$ |
| Presbytie (lecture) | convergente, $V = 1/d_{\text{min}}$ avec $d_{\text{min}} = 0{,}25\ \mathrm{m} \to +4\ \mathrm{D}$ |
:::

## Méthode express

1. Convertir toutes les distances en **mètres**.
2. Identifier $f$ (signe compris) et $\overline{OF'}$.
3. Écrire $1/\overline{OI'} = 1/f - 1/\overline{OF'}$, calculer $\overline{OI'}$.
4. Lire les caractères : signe de $\overline{OI'}$ (réelle/virtuelle) puis $G$ (grossissement, renversement).
5. Vergence : $V = 1/f$ en dioptries ; correction : myope → négatif, hypermétrope → positif.

:::erreur Les erreurs qui coûtent des points
1. Calculs en centimètres avec $V$ en dioptries : la vergence impose des **mètres**.
2. Oublier le signe de $f$ (divergente : $f < 0$).
3. Inverser $\overline{OF'}$ et $\overline{OI'}$ dans la relation.
4. Confondre image réelle (tracée à l’intersection des rayons) et virtuelle (prolongements).
5. Donner une correction convergente pour un myope.
:::

## Vocabulaire

- **Lentille mince** : système optique centré de faible épaisseur.
- **Convergente / divergente** : plus épaisse / plus fine au centre.
- **Distance focale** $f$ : $\overline{OF'}$, en $\mathrm{m}$.
- **Vergence** $V = 1/f$ : en dioptries ($\mathrm{D}$).
- **Foyer objectif $F$ / foyer image $F'$**.
- **Conjugaison** : relation reliant distances objet, image et focale.
- **Grossissement** $G$ : rapport des distances image/objet.
- **Myopie / hypermétropie** : défauts de vision corrigés par lentilles divergentes / convergentes.
- **Accommodation** : mise au point de l’œil par modification du cristallin.
