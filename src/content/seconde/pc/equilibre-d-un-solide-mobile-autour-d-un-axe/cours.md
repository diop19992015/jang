---
titre: P12. Équilibre d’un solide mobile autour d’un axe
accroche: Moment d’une force · Théorème des moments · Couple de forces, levier, treuil
series: S1, S2, S3, S4, S5, STIDD
ordre: 22
duree: 50
demo: false
objectifs:
  - Moment d’une force
  - Théorème des moments
  - Couple de forces, levier, treuil
---

:::remarque À quoi ça sert au BAC ?
Le moment d’une force et le théorème des moments sont des incontournables des sujets BAC S : équilibre d’un levier, bras de pesée, treuil, balançoire. Le calcul $M = F \cdot d$ et la condition $\sum M = 0$ rapportent des points sûrs, à condition de bien mesurer les **bras de levier** perpendiculaires.
:::

## Le moment d’une force

:::definition Moment d’une force par rapport à un axe
Le **moment** $M$ d’une force par rapport à un axe (ou un point O) est le produit de l’intensité de la force par la **distance perpendiculaire** de l’axe à la droite d’action de la force — cette distance s’appelle le **bras de levier** $d$.
:::

:::formule Moment d’une force
$$
M = F \cdot d
$$

- $M$ : moment en newtons-mètres ($\mathrm{N \cdot m}$) ;
- $F$ : intensité de la force en newtons ($\mathrm{N}$) ;
- $d$ : bras de levier, distance **perpendiculaire** en mètres ($\mathrm{m}$).
:::

:::remarque Sens de rotation
Le moment se dote d’un **sens** : **horaire** (sens des aiguilles d’une montre) ou **antihoraire**. On adopte la convention : moment **antihoraire positif** (+), moment **horaire négatif** (−).
:::

:::exemple Calculer un moment
Force $F = 60\ \mathrm{N}$ perpendiculaire à une barre, bras de levier $d = 0{,}5\ \mathrm{m}$ :

$$
M = F \cdot d = 60 \times 0{,}5 = 30\ \mathrm{N \cdot m}
$$

Si la distance entre l’axe et le point d’application est $2\ \mathrm{m}$ mais que la force est **oblique**, le bras de levier réel est **inférieur** à $2\ \mathrm{m}$ : seul compte la distance perpendiculaire.
:::

:::erreur Les erreurs qui coûtent des points
1. Prendre la distance le long de la barre au lieu du bras **perpendiculaire** (surtout si la force est oblique).
2. Oublier l’unité $\mathrm{N \cdot m}$ (et non $\mathrm{N}$ ni $\mathrm{m}$).
3. Confondre le moment ($M = Fd$) et la force elle-même.
4. Oublier le sens (horaire/antihoraire) quand l’énoncé le demande.
:::

:::piege La force perpendiculaire maximise le moment
Pour un point d’application donné, le moment est **maximal** quand la force est perpendiculaire au bras de levier ($d$ maximal). Une force passant par l’axe a $d = 0$ et son moment est nul — elle ne fait pas tourner le solide.
:::

## Le théorème des moments

:::formule Équilibre d’un solide mobile autour d’un axe
Un solide peut tourner autour d’un axe fixe. Il est en **équilibre** si et seulement si la somme algébrique des moments est nulle :

$$
\sum M = 0 \qquad (\text{moments antihoraire} = \text{moments horaire})
$$

:::

:::methode Appliquer le théorème des moments
1. Repérer l’**axe de rotation** O.
2. Identifier chaque force et tracer sa **droite d’action**.
3. Mesurer le **bras de levier** perpendiculaire de chaque force par rapport à O.
4. Écrire les moments avec leur sens : $\sum M_{\text{antihoraire}} = \sum M_{\text{horaire}}$.
5. Remplacer, calculer l’inconnue, vérifier l’unité $\mathrm{N \cdot m}$.
:::

:::exemple Le curseur d’une balance
Une balance romaine (à curseur) : une charge de poids $P = 2\ \mathrm{N}$ est suspendue à $x = 0{,}2\ \mathrm{m}$ de l’axe. Pour équilibrer, on applique une force verticale $F$ de **l’autre côté** de l’axe, à $d = 0{,}5\ \mathrm{m}$ : les deux moments sont de sens contraires.

$$
\sum M = 0 \Rightarrow P \cdot x = F \cdot d \Rightarrow F = \frac{P \cdot x}{d} = \frac{2 \times 0{,}2}{0{,}5} = 0{,}8\ \mathrm{N}
$$
:::

:::exemple L’ouvre-boîte
Un ouvre-boîte : le bord de la boîte est l’axe, la poignée est loin ($d = 12\ \mathrm{cm}$) et la lame tout près ($d = 1\ \mathrm{cm}$). Une main de $F = 30\ \mathrm{N}$ à la poignée crée $M = 30 \times 0{,}12 = 3{,}6\ \mathrm{N \cdot m}$, qui sur la lame donne $F_{\text{lame}} = 3{,}6/0{,}01 = 360\ \mathrm{N}$ : on multiplie la force par le rapport des bras de levier.
:::

## Les couples

:::definition Couple de forces
Un **couple** est la combinaison de deux forces :

- de **même intensité** ;
- de **directions parallèles** (même direction) ;
- de **sens opposés** ;
- dont les droites d’action sont **distances** (non confondues).

Le couple fait **tourner** le solide sans le translater : sa résultante est nulle, mais pas son moment.
:::

:::formule Moment d’un couple
$$
M_c = F \cdot e
$$

- $M_c$ : moment du couple en $\mathrm{N \cdot m}$ ;
- $F$ : intensité de chacune des deux forces en $\mathrm{N}$ ;
- $e$ : distance **perpendiculaire** entre les deux droites d’action, en $\mathrm{m}$.
:::

:::exemple Les deux mains sur un volant
Deux forces de $25\ \mathrm{N}$, opposées, distantes de $e = 0{,}3\ \mathrm{m}$ :

$$
M_c = F \cdot e = 25 \times 0{,}3 = 7{,}5\ \mathrm{N \cdot m}
$$

Le couple fait tourner le volant : la résultante des deux forces est nulle (le volant n’avance pas en ligne droite), mais leur moment s’ajoute.
:::

:::remarque Couple et équilibre
Un couple s’ajoute aux moments dans le théorème : $\sum M = 0$ inclut le moment du couple (avec son sens). C’est le principe du **clé dynamométrique** (couples de serrage) et du **palan de couple**.
:::

## Levier et treuil

:::formule Levier : condition d’équilibre
$$
F_1 \cdot d_1 = F_2 \cdot d_2
$$

- $F_1$ : force d’effort, $d_1$ : bras de l’effort ;
- $F_2$ : force résistance, $d_2$ : bras de la résistance.

Rapport d’amplification : $\dfrac{F_1}{F_2} = \dfrac{d_2}{d_1}$ — plus le bras de l’effort est long, moins on fournit de force.
:::

:::formule Treuil et palan
Un treuil à bras $R$ avec une corde au rayon $r$ (ou un système de poulies) multiplie la force :

$$
F_{\text{effort}} = P \cdot \frac{r}{R} \quad (\text{treuil simple}) \qquad F_{\text{effort}} = \frac{P}{n} \quad (\text{palan à } n \text{ brins})
$$

Tout gain en force est un **perdu en déplacement** : c’est le principe de la machine simple (pas de gain d’énergie gratuite).
:::

:::exemple Un treuil de puits
Puis de $P = 200\ \mathrm{N}$, rayon de la corde $r = 4\ \mathrm{cm} = 0{,}04\ \mathrm{m}$, bras du treuil $R = 40\ \mathrm{cm} = 0{,}4\ \mathrm{m}$ :

$$
F = P \cdot \frac{r}{R} = 200 \times \frac{0{,}04}{0{,}4} = 20\ \mathrm{N}
$$

On tire avec seulement $20\ \mathrm{N}$ : la manivelle tourne $10$ fois plus vite que la corde ne monte.
:::

:::remarque Au Sénégal
Les puits à bras et les treuils des marchés de bois utilisent ce principe : une force humaine de quelques dizaines de newtons suffit à hisser des charges de plusieurs centaines de newtons. Le levier du couteau, la pince, la balançoire du parc du 5 août sont d’autres applications du théorème des moments.
:::

## Ce qu’il faut retenir

- Moment : $M = F \cdot d$ avec $d$ la distance **perpendiculaire**, unité $\mathrm{N \cdot m}$, sens horaire ou antihoraire.
- Équilibre autour d’un axe : $\sum M = 0$ (moments antihoraire = moments horaire).
- Un couple : deux forces égales, parallèles, de sens opposés, décalées ; $M_c = F \cdot e$, résultante nulle mais moment non nul.
- Levier : $F_1 d_1 = F_2 d_2$ ; treuil : $F = P \cdot r/R$.
- Les forces passant par l’axe ont un moment nul ; la force perpendiculaire maximise le moment.
- Toujours convertir les longueurs en **mètres** avant de calculer un moment.
