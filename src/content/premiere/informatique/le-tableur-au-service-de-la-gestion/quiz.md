---
titre: Quiz — Le tableur au service de la gestion
demo: false
---

## Question

Le taux de TVA est en B1. Quelle formule recopier vers le bas pour calculer la TVA des montants de la colonne D ?

- [ ] `=D4*B1`
- [x] `=D4*$B$1`
- [ ] `=$D$4*B1`
- [ ] `D4*B1`

> Le taux doit rester fixe : référence absolue `$B$1`.

## Question

Que renvoie `=SI(C2>=10;"Admis";"Ajourné")` si C2 vaut 9,5 ?

- [ ] Admis
- [x] Ajourné
- [ ] 9,5
- [ ] Une erreur

> La condition est fausse : la formule renvoie la valeur si faux.

## Question

Quel graphique montre le mieux l’évolution du chiffre d’affaires sur douze mois ?

- [ ] Un camembert
- [x] Une courbe
- [ ] Un tableau
- [ ] Un organigramme

> Une évolution dans le temps se représente par une **courbe**.

## Question

Par quel signe commence toute formule dans un tableur ?

- [ ] +
- [x] =
- [ ] #
- [ ] `$`

> Sans le signe =, le tableur affiche le texte tel quel.

## Question

Que désigne la plage B2:B10 ?

- [ ] Les cellules B2 et B10 seulement
- [x] Toutes les cellules de B2 à B10
- [ ] La ligne 2 entière
- [ ] La colonne B entière

> Les deux-points signifient « jusqu'à ».

## Question

Quelle formule calcule le total des cellules B2 à B10 ?

- [ ] `=TOTAL(B2;B10)`
- [x] =SOMME(B2:B10)
- [ ] =B2+B10
- [ ] =ADDITION(B2:B10)

> SOMME additionne toutes les cellules de la plage.

## Question

Quelle formule calcule la moyenne des notes de C2 à C30 ?

- [ ] =SOMME(C2:C30)
- [x] =MOYENNE(C2:C30)
- [ ] =MAX(C2:C30)
- [ ] =NB(C2:C30)

> MOYENNE divise la somme par le nombre de valeurs.

## Question

En C1, la formule =A1*2 est recopiée vers le bas en C2. Que devient-elle ?

- [ ] =A1*2
- [x] =A2*2
- [ ] =B1*2
- [ ] =A1*3

> Une référence relative s'adapte à la recopie.

## Question

Que signifie le symbole `$` dans `$B$2` ?

- [ ] Que la cellule contient une somme d'argent
- [x] Que la référence est absolue : elle ne change pas lors de la recopie
- [ ] Que la cellule est vide
- [ ] Que la formule est fausse

> On l'utilise pour un taux ou une constante stockés dans une seule cellule.

## Question

Dans la référence mixte `$B2`, qu’est-ce qui reste fixe à la recopie ?

- [ ] La ligne
- [x] La colonne B
- [ ] Les deux
- [ ] Rien

> Le `$` bloque l’élément qu’il précède.

## Question

Que renvoie =NB(A1:A10) ?

- [ ] La somme des cellules
- [x] Le nombre de cellules de la plage qui contiennent un nombre
- [ ] La plus grande valeur
- [ ] Le nombre de lettres

> NBVAL compte aussi les cellules contenant du texte.

## Question

Que renvoie =MAX(D2:D20) ?

- [ ] La plus petite valeur
- [x] La plus grande valeur de la plage
- [ ] La moyenne
- [ ] Le nombre de cellules

> MIN renvoie la plus petite.

## Question

À quoi sert la fonction RECHERCHEV ?

- [ ] À trier une colonne
- [x] À chercher une valeur dans la première colonne d'un tableau et renvoyer une donnée de la même ligne
- [ ] À calculer une moyenne
- [ ] À créer un graphique

> Exemple : retrouver le prix d'un article à partir de sa référence.

## Question

Quel graphique convient pour montrer la répartition des dépenses d'un budget ?

- [ ] Une courbe
- [x] Un graphique en secteurs
- [ ] Un nuage de points
- [ ] Un histogramme empilé sur dix ans

> Chaque part représente un pourcentage du total.

## Question

Que signifie l'erreur #DIV/0! ?

- [ ] Le fichier est corrompu
- [x] La formule tente de diviser par zéro ou par une cellule vide
- [ ] La cellule est trop étroite
- [ ] Le nom de la fonction est mal écrit

> On peut l'éviter avec un test SI sur le diviseur.

## Question

À quoi sert la mise en forme conditionnelle ?

- [ ] À protéger le classeur par mot de passe
- [x] À changer automatiquement l'apparence des cellules selon leur valeur
- [ ] À imprimer le tableau
- [ ] À supprimer les doublons

> Par exemple, colorer en rouge les stocks sous le seuil d'alerte.
