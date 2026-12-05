## Moment d’une force

:::formule Moment
$$
M = F \cdot d
$$

- $M$ : moment en newtons-mètres ($\mathrm{N \cdot m}$)
- $F$ : force en newtons ($\mathrm{N}$)
- $d$ : bras de levier, distance **perpendiculaire** en mètres ($\mathrm{m}$)
:::

:::formule Sens de rotation
| Sens | Convention | Exemple |
| --- | --- | --- |
| Antihoraire | **positif** ($+$) | sens inverse des aiguilles |
| Horaire | **négatif** ($-$) | sens des aiguilles d’une montre |
:::

:::remarque Trois cas particuliers
- Force **perpendiculaire** au bras : $d$ = distance axe–point d’application → moment **maximal**.
- Force **oblique** : $d$ < distance axe–point d’application (il faut projeter).
- Force passant par l’axe : $d = 0$, donc $M = 0$.
:::

:::formule Conversions de longueur
$$
20\ \mathrm{cm} = 0{,}2\ \mathrm{m} \qquad 50\ \mathrm{cm} = 0{,}5\ \mathrm{m} \qquad 1{,}5\ \mathrm{m} = 150\ \mathrm{cm}
$$

Exemple : $F = 40\ \mathrm{N}$, $d = 25\ \mathrm{cm} = 0{,}25\ \mathrm{m} \Rightarrow M = 10\ \mathrm{N \cdot m}$.
:::

## Équilibre : théorème des moments

:::formule Condition d’équilibre
$$
\sum M = 0 \qquad \Longleftrightarrow \qquad \sum M_{\text{antihoraire}} = \sum M_{\text{horaire}}
$$
:::

:::formule Méthode en 5 étapes
1. Repérer l’axe de rotation O.
2. Lister les forces, tracer leurs droites d’action.
3. Mesurer chaque bras de levier **perpendiculaire** (en mètres).
4. Écrire moments antihoraire = moments horaire.
5. Remplacer et résoudre ; vérifier l’unité $\mathrm{N \cdot m}$.
:::

:::exemple Un curseur de balance
Poids $P = 2\ \mathrm{N}$ à $x = 0{,}2\ \mathrm{m}$ de l’axe ; effort $F$ à $d = 0{,}5\ \mathrm{m}$, sens opposé :

$$
P \cdot x = F \cdot d \Rightarrow F = \frac{P \cdot x}{d} = \frac{2 \times 0{,}2}{0{,}5} = 0{,}8\ \mathrm{N}
$$
:::

## Couple de forces

:::formule Définition et moment
Deux forces : **égales**, **parallèles**, **sens opposés**, en deux points **distincts**.

$$
M_c = F \cdot e
$$

- $F$ : intensité de chaque force ($\mathrm{N}$)
- $e$ : distance perpendiculaire entre les droites d’action ($\mathrm{m}$)
- Résultante : $\vec{F} + (-\vec{F}) = \vec{0}$
:::

:::remarque Couple ≠ forces alignées
Deux forces égales et opposées **alignées** se compensent (équilibre, $M_c = 0$). Dès que leurs droites d’action sont **décalées**, elles forment un couple : le solide tourne sans translater. Ex. : deux mains sur un volant, les deux forces d’un tournevis.
:::

:::formule Exemple : volant
$F = 25\ \mathrm{N}$, $e = 0{,}3\ \mathrm{m}$ :

$$
M_c = 25 \times 0{,}3 = 7{,}5\ \mathrm{N \cdot m}
$$
:::

## Levier

:::formule Équilibre du levier
$$
F_{\text{effort}} \cdot d_{\text{effort}} = F_{\text{résistance}} \cdot d_{\text{résistance}}
$$

| Grandeur | Définition |
| --- | --- |
| Point fixe | axe du levier (ex. bord d’une table) |
| Bras de l’effort | distance fixe → point d’application de $F_1$ |
| Bras de la résistance | distance fixe → résistance $F_2$ |
:::

:::formule Amplification
$$
\frac{F_1}{F_2} = \frac{d_2}{d_1}
$$

Bras d’effort long → effort **faible** : on gagne en force, on perd en déplacement.
:::

:::remarque Exemples
Ouvre-boîte, couteau, pince, balançoire, pied de biche, aiguille à coudre (effort au bout du doigt, résistance à la pointe) : tous des leviers.
:::

## Treuil et palan

:::formule Treuil
$$
F = P \cdot \frac{r}{R}
$$

- $F$ : force d’effort ($\mathrm{N}$), $P$ : poids soulevé ($\mathrm{N}$)
- $r$ : rayon de la corde ($\mathrm{m}$), $R$ : bras de la manivelle ($\mathrm{m}$)
:::

:::formule Palan
$$
F = \frac{P}{n} \qquad (n = \text{nombre de brins portant la charge})
$$

Ex. : palan à 4 brins, $P = 800\ \mathrm{N} \Rightarrow F = 200\ \mathrm{N}$.
:::

:::remarque Principe des machines simples
Tout gain en force est un **perdu en déplacement** : la manivelle décrit une circonférence bien plus longue que la hauteur de corde remontée. L’énergie n’est jamais multipliée — seule la **force** est amplifiée au prix d’un déplacement accru.
:::

## Tableau de contrôle

| Système | Relation | Unités |
| --- | --- | --- |
| Moment | $M = Fd$ | $\mathrm{N \cdot m}$ |
| Équilibre | $\sum M = 0$ | $\mathrm{N \cdot m}$ |
| Couple | $M_c = Fe$ | $\mathrm{N \cdot m}$ |
| Levier | $F_1 d_1 = F_2 d_2$ | $\mathrm{N \cdot m}$ |
| Treuil | $F = P \cdot r/R$ | $\mathrm{N}$ |

:::remarque Contrôle d’unité
$[F \cdot d] = [\mathrm{N} \cdot \mathrm{m}]$ : un moment n’est **jamais** en $\mathrm{N}$ ni en $\mathrm{m}$. Si tu trouves $M = 0{,}02\ \mathrm{N}$ pour un bras de $20\ \mathrm{cm}$, tu as probablement oublié de convertir ($0{,}2\ \mathrm{m}$) ou de multiplier par $F$.
:::
