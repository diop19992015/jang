---
titre: Sujet type BAC — Fonction affine et mise en situation
difficulte: 3
type: bac
indices:
  - Modélise le coût par une fonction affine : partie fixe + partie variable.
  - Pour l'équation de droite, calcule le coefficient directeur puis l'ordonnée à l'origine.
  - Interprète chaque résultat dans le contexte économique du problème.
---

## Énoncé

**Partie A — Modélisation économique**

Une entreprise de livraison à Dakar facture chaque client :

- des frais fixes de 5 000 FCFA ;
- 300 FCFA par kilomètre parcouru ;
- 200 FCFA par colis transporté.

Un client commande $x$ kilomètres de livraison pour $c$ colis.

1. Écrire le coût total $C(x\,;c)$.
2. Calculer le coût d’une livraison de 25 km avec 6 colis.
3. Pour une livraison fixée à 8 km, exprimer $C$ comme une fonction de $c$ seule, puis déterminer le nombre de colis si le client paie 12 000 FCFA.

**Partie B — Étude graphique**

4. Pour $c=4$, écrire $C$ en fonction de $x$ et donner son coefficient directeur avec son unité.
5. Vérifier que les points $P(0\,;5800)$ et $Q(20\,;11800)$ représentent le coût pour $c=4$, puis retrouver l’équation de la droite $(PQ)$ à partir de ces deux points.
6. Un client dispose d’un budget maximum de 20 000 FCFA pour $c=4$. Quelle distance maximale peut-il se faire livrer ?

## Solution

**Partie A**

**1.** Le coût total est la somme des frais fixes, du coût kilométrique et du coût par colis :

$$
C(x\,;c)=5000+300x+200c.
$$

**2.** Pour $x=25$ km et $c=6$ colis :

$$
C=5000+300\times25+200\times6=5000+7500+1200=13700 \text{ FCFA}.
$$

Le coût est de **13 700 FCFA**.

**3.** Pour $x=8$ km fixes :

$$
C(c)=5000+300\times8+200c=5000+2400+200c=7400+200c.
$$

On résout $C(c)=12000$ :

$$
7400+200c=12000 \iff 200c=4600 \iff c=23.
$$

Le client a donc **23 colis**.

**Partie B**

**4.** Pour $c=4$ :

$$
C(x)=5000+300x+200\times4=5800+300x.
$$

Le coefficient directeur est $a=300$ **FCFA par kilomètre** : c’est le coût kilométrique, indépendant du nombre de colis (qui est pris en compte dans l’ordonnée à l’origine).

**5.** Vérification : $C(0)=5800$ et $C(20)=5800+300\times20=11800$, donc $P$ et $Q$ sont bien sur la courbe de $C$.

Coefficient directeur :

$$
a=\frac{11800-5800}{20-0}=\frac{6000}{20}=300.
$$

Or $b$ est l’ordonnée à l’origine, lue directement au point $P$ : $b=5800$.

$$
y=300x+5800.
$$

On retrouve bien l’expression de la question 4.

**6.** On résout $C(x)\leq20000$ avec $c=4$ :

$$
5800+300x\leq20000 \iff 300x\leq14200 \iff x\leq\frac{14200}{300}\approx47{,}33.
$$

Si la distance est facturée au kilomètre entier, la distance maximale est **47 km** (avec un budget résiduel de $20000-5800-300\times47=100$ FCFA).

:::remarque Ce que le correcteur attend
- L’expression du coût avec les trois composantes (1 point).
- Les calculs numériques justifiés avec l’unité FCFA (1,5 point).
- L’expression de $C$ comme fonction d’une seule variable (1 point).
- L’équation de droite obtenue par $a$ puis $b$ (1 point).
- La résolution de l’inéquation avec la conclusion dans le contexte (1,5 point).
:::
