---
titre: Quiz — Les fonctions de calcul du tableur
demo: false
---

## Question

Quelle formule calcule la moyenne des notes B2 et C2 ?

- [ ] `=B2+C2/2`
- [x] `=(B2+C2)/2`
- [ ] `B2+C2/2`
- [ ] `=B2+C2*2`

> Les parenthèses sont nécessaires : la division passe avant l’addition.

## Question

Quelle formule donne le total de D2 à D20 ?

- [x] `=SOMME(D2:D20)`
- [ ] `=TOTAL(D2-D20)`
- [ ] `=D2:D20`
- [ ] `SOMME(D2;D20)`

> SOMME additionne toutes les cellules de la plage.

## Question

La formule `=B2*C2` en D2 est recopiée en D5. Que devient-elle ?

- [ ] `=B2*C2`
- [x] `=B5*C5`
- [ ] `=B5*C2`
- [ ] `=D5*C5`

> Les références relatives s’adaptent à la ligne.

## Question

Par quel signe commence toujours une formule dans un tableur ?

- [ ] #
- [x] =
- [ ] *
- [ ] $

> Sans le signe =, le tableur affiche un simple texte.

## Question

Que désigne la référence `C4` ?

- [ ] La 4ᵉ colonne de la ligne C
- [x] La cellule située à l'intersection de la colonne C et de la ligne 4
- [ ] Une plage de 4 cellules
- [ ] Une feuille du classeur

> La lettre indique la colonne, le chiffre la ligne.

## Question

Que désigne la plage `A1:A5` ?

- [ ] Les cellules A1 et A5 seulement
- [x] Les cellules de A1 à A5 (5 cellules)
- [ ] La cellule A15
- [ ] Toute la colonne A

> Le deux-points signifie « jusqu'à ».

## Question

Que donne la formule `=2+3*4` ?

- [ ] 20
- [x] 14
- [ ] 24
- [ ] 9

> La multiplication est prioritaire : $2 + 12 = 14$.

## Question

Que donne la formule `=(2+3)*4` ?

- [ ] 14
- [x] 20
- [ ] 24
- [ ] 9

> Les parenthèses sont calculées en premier.

## Question

Quelle formule donne la note la plus élevée de B2 à B30 ?

- [ ] `=MIN(B2:B30)`
- [x] `=MAX(B2:B30)`
- [ ] `=SOMME(B2:B30)`
- [ ] `=NB(B2:B30)`

> MAX renvoie la plus grande valeur de la plage.

## Question

Que compte la fonction `=NB(B2:B30)` ?

- [ ] La somme des valeurs
- [x] Le nombre de cellules contenant des nombres
- [ ] La moyenne
- [ ] Le nombre de lignes vides

> Elle permet par exemple de compter les élèves notés.

## Question

Quelle formule arrondit le contenu de E2 à 2 décimales ?

- [ ] `=ARRONDI(2;E2)`
- [x] `=ARRONDI(E2;2)`
- [ ] `=ARRONDI(E2)`
- [ ] `=E2/2`

> Le second argument indique le nombre de décimales.

## Question

Un prix en B2 augmente de 10 %. Quelle formule donne le nouveau prix ?

- [ ] `=B2+10`
- [x] `=B2*(1+10%)`
- [ ] `=B2*10%`
- [ ] `=B2/10`

> Hausse de $t$ : multiplier par $1 + t$.

## Question

Un article coûte le montant de B2 ; on accorde une remise de 15 %. Quelle formule donne le prix après remise ?

- [ ] `=B2-15`
- [x] `=B2*(1-15%)`
- [ ] `=B2*15%`
- [ ] `=B2+15%`

> Baisse de $t$ : multiplier par $1 - t$.

## Question

Quelle formule calcule la part (en %) des ventes de B2 dans le total situé en B10 ?

- [ ] `=B10/B2`
- [x] `=B2/B10` (cellule au format pourcentage)
- [ ] `=B2*B10`
- [ ] `=B2-B10`

> Part = valeur ÷ total.

## Question

La formule `=B2/$B$10` est recopiée de C2 vers C3. Que devient-elle ?

- [ ] `=B3/$B$11`
- [x] `=B3/$B$10`
- [ ] `=B2/$B$10`
- [ ] `=C3/$C$10`

> Le symbole `$` bloque la référence (référence absolue) : B10 ne change pas.

## Question

Quel message s'affiche lorsqu'une formule divise par une cellule vide ou nulle ?

- [ ] #NOM?
- [x] #DIV/0!
- [ ] #####
- [ ] VRAI

> La division par zéro est impossible.
