---
titre: Équations et inéquations du second degré
accroche: Forme canonique et discriminant · Somme et produit des racines · Signe du trinôme
series: L1a, L1b, L'1, L2, LA, S1, S2, S3, S4, S5, STEG, STIDD
ordre: 7
duree: 45
demo: false
statut: publie
objectifs:
  - Forme canonique et discriminant
  - Somme et produit des racines
  - Signe du trinôme
partie: Les huit chapitres du programme
source: https://samacours.com/programmes/seconde/mathematiques
---

## L’essentiel du chapitre

:::formule Discriminant
$$
\Delta=b^2-4ac
$$
- $\Delta>0$ : deux racines réelles distinctes ;
- $\Delta=0$ : racine double ;
- $\Delta<0$ : aucune racine réelle.
:::

:::formule Formules des racines
$$
x=\frac{-b\pm\sqrt{\Delta}}{2a}, \qquad a\neq0
$$
:::

:::formule Relations de Viète
$$
x_1+x_2=-\frac{b}{a}, \qquad x_1x_2=\frac{c}{a}
$$
:::

:::formule Forme canonique et sommet
$$
ax^2+bx+c=a\left(x+\frac{b}{2a}\right)^2-\frac{\Delta}{4a}, \qquad S\left(-\frac{b}{2a}\,;-\frac{\Delta}{4a}\right)
$$
:::

:::formule Signe du trinôme ($a>0$, $\Delta>0$, $x_1<x_2$)
- $P(x)>0$ sur $]-\infty\,;x_1[$ et $]x_2\,;+\infty[$
- $P(x)<0$ sur $]x_1\,;x_2[$
- Si $a<0$ : signes inversés.
- Si $\Delta<0$ : $P(x)$ a le signe de $a$ partout.
:::

## Méthode express

1. Vérifier $a\neq0$, puis calculer $\Delta=b^2-4ac$.
2. Selon le signe de $\Delta$, écrire les solutions avec la formule.
3. Ranger les racines $x_1<x_2$ et dresser le tableau de signes.
4. Pour une inéquation, lire le sens demandé dans le tableau.
5. Pour Viète, appliquer $-b/a$ et $c/a$ sans oublier le signe.
6. Pour une résolution sans formule, essayer la factorisation : $x^2+bx+c=(x-x_1)(x-x_2)$.

:::erreur Les erreurs qui coûtent des points
1. Oublier le $2a$ au dénominateur ou le signe $-b$.
2. Calculer $\Delta=b^2-4ac$ avec un signe de $b$ faux (si $b<0$, $b^2$ reste positif).
3. Dire « deux solutions » quand $\Delta<0$.
4. Inverser les signes du trinôme quand $a<0$.
5. Oublier d’écrire les bornes ouvertes pour $<$ ou $>$ stricts.
:::

## Vocabulaire

- **Discriminant** : $\Delta=b^2-4ac$.
- **Racine** : solution de $ax^2+bx+c=0$.
- **Parabole** : courbe d’une fonction du second degré.
- **Sommet** : point extrême de la parabole, coordonnées $(-b/2a\,;-\Delta/4a)$.
- **Forme canonique** : expression $a(x-\alpha)^2+\beta$.
