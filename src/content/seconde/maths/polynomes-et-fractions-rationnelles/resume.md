---
titre: Polynômes et fractions rationnelles
accroche: Degré, zéro et factorisation par x − a · Fractions rationnelles · Division euclidienne
series: S1, S2, S3, S4, S5, STIDD
ordre: 22
duree: 45
demo: false
statut: publie
objectifs:
  - Degré, zéro et factorisation par x − a
  - Fractions rationnelles
  - Division euclidienne
partie: Activités numériques
source: https://samacours.com/programmes/seconde/mathematiques
---

## L’essentiel du chapitre

:::formule Degré
$\deg(P)$ = plus grand exposant dont le coefficient est non nul. $\deg(P\times Q)=\deg P+\deg Q$.
:::

:::formule Zéro et facteur
$$
P(a)=0 \iff (x-a) \text{ est facteur de } P
$$
:::

:::formule Division euclidienne
$$
P=D\times Q+R, \qquad \deg(R)<\deg(D)
$$

Si $D(x)=x-a$, le reste vaut $P(a)$.
:::

:::formule Fraction rationnelle
- Factoriser numérateur et dénominateur.
- Annuler les facteurs communs.
- Conserver les exclusions dans $D$.
:::

## Méthode express

1. Lire le degré et le coefficient directeur en repérant le terme de plus haut degré.
2. Trouver un zéro en testant $P(1)$, $P(-1)$, $P(2)$, $P(-2)$…
3. Factoriser en divisant $P$ par $(x-a)$ (ou par reconnaissance du trinôme).
4. Effectuer la division euclidienne « à la manœuvre » : diviser les têtes, multiplier, soustraire, redescendre.
5. Simplifier une fraction rationnelle : factoriser tout, annuler, puis préciser l’ensemble de définition.

:::erreur Les erreurs qui coûtent des points
1. Confondre degré et nombre de termes, ou oublier un coefficient nul en tête.
2. Annuler des termes au lieu de facteurs : $\dfrac{x^2+4}{x+4}$ ne se simplifie pas.
3. Oublier les exclusions après simplification ($x\neq-2$ reste exclu).
4. Négliger le reste : si $\deg R=\deg D$, la division n’est pas terminée.
5. Donner $P(a)$ comme facteur au lieu de zéro (ou l’inverse) : $P(a)=0$ signifie que $(x-a)$ divise $P$.
:::

## Vocabulaire

- **Coefficient directeur** : coefficient du terme de plus haut degré.
- **Zéro / racine** : valeur annulant le polynôme.
- **Facteur** : divisant exact d’un polynôme.
- **Quotient et reste** : les deux parties de la division euclidienne.
- **Fraction rationnelle** : quotient de deux polynômes.
