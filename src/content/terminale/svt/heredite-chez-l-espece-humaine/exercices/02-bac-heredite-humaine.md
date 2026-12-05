---
titre: Sujet type BAC — Hérédité chez l’homme : arbre généalogique et groupes sanguins
difficulte: 3
type: bac
annee: 2023
indices:
  - Document 1 : cherchez un enfant atteint de parents sains pour conclure sur le caractère.
  - Document 2 : identifiez le mode de transmission avant de calculer les probabilités.
  - Document 3 : partez du groupe de l’enfant pour remonter aux parents.
---

## Énoncé

**Document 1 — Extrait d’un arbre généalogique (albinisme).**

Génération I : un homme et une femme, tous deux de phénotype normal, ont trois enfants en génération II : deux fils et une fille tous normaux. L’un des fils de la génération II (normal) épouse une femme normale : en génération III, ils ont un fils **albinos**.

**Document 2 — Hémophilie dans une famille.**

L’hémophilie est liée au chromosome X (allèle $h$ récessif). Un homme **hémophile** et une femme **saine** ont deux enfants : un fils hémophile et une fille saine. Cette fille saine épouse un homme sain : ils ont deux fils, dont l’un est hémophile.

**Document 3 — Groupes sanguins et filiation.**

Un enfant est de groupe sanguin **O**. Sa mère est de groupe **A**, son frère cadet est de groupe **B**.

1. (3 pts) Document 1 : déduire le mode de transmission de l’albinisme, puis donner le génotype des parents du fils albinos et la probabilité qu’ils aient un autre enfant albinos.
2. (3 pts) Document 2 : écrire les génotypes de chacun des individus nommés et justifier la présence d’un fils hémophile chez la fille saine.
3. (2 pts) Document 3 : en déduire le génotype de la mère et donner tous les groupes sanguins possibles du père, en justifiant.
4. (2 pts) Expliquer, par un événement de la méiose, pourquoi le père hémophile du document 2 a un fils hémophile.

## Solution

**1. Document 1 — l’albinisme.**

Le fils albinos de la génération III est issu de parents **tous deux normaux** : le caractère est donc **récessif** (il était masqué chez les parents, qui sont obligatoirement **hétérozygotes**). Les deux sexes sont concernés (le fils est atteint, aucun cas de « sauterie » père → fils n’est nécessaire pour conclure) : la transmission est **autosomique récessive**. Les parents du fils albinos sont donc **$Aa \times Aa$** (le père de la génération III est fils de parents normaux, mais il est obligatoirement $Aa$ puisqu’il a un enfant $aa$). La probabilité d’avoir un autre enfant albinos est **1 sur 4 ($25\,\%$)** : c’est la probabilité classique d’un croisement entre deux porteurs.

**2. Document 2 — génotypes.**

- L’homme hémophile : **$X^hY$** (expression du gène récessif sur son unique X).
- La femme saine : **$X^HX^H$ ou $X^HX^h$** ? Leur fils est hémophile ($X^hY$) : le fils reçoit toujours son **Y du père** et son **X de la mère**, donc le $X^h$ vient obligatoirement de sa mère. Elle est donc **porteuse $X^HX^h$**, saine car l’allèle $H$ s’exprime (dominance) : c’est la conclusion attendue.
- La fille saine : son père $X^hY$ lui a transmis **obligatoirement $X^h$** : elle est donc **porteuse $X^HX^h$**, saine grâce à l’allèle $X^H$ reçu de sa mère.
- Son époux sain : **$X^HY$**.
- Leur fils hémophile : **$X^hY$** : il a reçu $X^h$ de sa mère porteuse et $Y$ de son père — c’est la transmission classique **mère porteuse → fils**.

**3. Document 3 — les groupes sanguins.**

L’enfant est O : son génotype est **$ii$** : il a reçu un allèle $i$ de chaque parent. La mère, de groupe A, est donc **$I^Ai$** (elle devait porter un $i$ à transmettre ; elle ne peut être $I^AI^A$). Le frère cadet étant de groupe **B** ($I^Bi$ ou $I^BI^B$), il a reçu $I^B$ de son père : le père porte donc au moins un allèle $I^B$ et, puisqu’il a transmis aussi un $i$ à l’enfant O, il est obligatoirement **$I^Bi$**, c’est-à-dire de **groupe B**. Le père ne peut pas être A, AB ni O : seul le groupe B compatible avec la descendance (A, B, O) est retenu.

**4. Le père hémophile et son fils.**

Pendant la **méiose** du père $X^hY$, les chromosomes sexuels $X^h$ et $Y$ se séparent en **anaphase I** : la moitié des spermatozoïdes reçoit $X^h$, l’autre moitié reçoit $Y$. Le spermatozoïde portant **$Y$** ne peut être fécondé que par un ovule $X^h$ (transmis par la mère porteuse) pour donner un fils **$X^hY$ hémophile** ; un spermatozoïde $X^h$ donnerait une fille porteuse. Le fils hérite donc de l’allèle **par sa mère**, jamais par son père — d’où l’apparence de « saut de génération ».

:::methode Ce que le correcteur attend
- Le mot **récessif** justifié par « enfant atteint de parents normaux ».
- Les génotypes **complets avec les indices** ($X^hY$, $I^Ai$…) pour chaque individu.
- La logique d’un allèle **reçu de chaque parent** pour les groupes sanguins.
- La mention de la **séparation $X$/$Y$ en anaphase I** pour la transmission liée au sexe.
:::
