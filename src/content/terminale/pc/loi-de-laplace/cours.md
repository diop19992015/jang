---
titre: P7. Loi de Laplace
accroche: Force de Laplace · Moteur électrique · Haut-parleur
series: S1, S2, S3, S4, S5, STIDD
ordre: 17
duree: 50
demo: false
statut: publie
objectifs:
  - Force de Laplace
  - Moteur électrique
  - Haut-parleur
partie: Physique — Électromagnétisme
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque Objectif du chapitre
Un conducteur parcouru par un courant et placé dans un champ magnétique subit une force : la **force de Laplace**. C’est elle qui transforme l’énergie électrique en mouvement dans les moteurs et les haut-parleurs. On étudie ses caractéristiques (direction, sens par la règle des trois doigts de la main droite, intensité $F = IL B\sin\theta$), l’expérience des rails de Laplace, le couple exercé sur une bobine, puis le moteur à courant continu et le haut-parleur.
:::

## La force de Laplace

:::formule Force sur un conducteur rectiligne
Une portion rectiligne de conducteur, de longueur $L$, parcourue par un courant $I$ et placée dans un champ magnétique uniforme $\vec{B}$, subit la force de Laplace :

$$
\vec{F} = I\,\vec{L} \wedge \vec{B}, \qquad
\boxed{F = I\,L\,B\,\sin\theta}
$$

où $\vec{L}$ est orienté dans le sens du courant et $\theta$ est l’angle entre $\vec{L}$ et $\vec{B}$. Caractéristiques de $\vec{F}$ :
- **point d’application** : le milieu de la portion de conducteur placée dans le champ ;
- **direction** : perpendiculaire au plan formé par le conducteur et $\vec{B}$ ;
- **sens** : tel que le trièdre $(I\vec{L}, \vec{B}, \vec{F})$ soit direct ;
- **intensité** : $F = ILB\sin\theta$.

| Cas | Résultat |
| --- | --- |
| Fil perpendiculaire à $\vec{B}$ ($\theta = 90°$) | $F = BIL$ (maximale) |
| Fil parallèle à $\vec{B}$ ($\theta = 0°$) | $F = 0$ |
:::

:::remarque Conditions d’utilisation
La formule s’applique à une portion **rectiligne** de conducteur placée dans un champ **uniforme**. La force est nulle si le conducteur est parallèle au champ.
:::

:::methode Donner le sens de la force (règle des trois doigts de la main droite)
1. Le **pouce** indique le sens du courant $I$ (sens de $I\vec{L}$).
2. L’**index** indique le sens du champ $\vec{B}$.
3. Le **majeur**, tendu perpendiculairement aux deux autres, donne le sens de la force $\vec{F}$.

On peut aussi utiliser le bonhomme d’Ampère : couché sur le conducteur, le courant lui entrant par les pieds et sortant par la tête, regardant dans le sens de $\vec{B}$, il a la force à sa gauche. Sur un schéma, toujours représenter $\vec{F}$ par une flèche.
:::

:::exemple Les rails de Laplace
Une tige métallique mobile est posée sur deux rails horizontaux reliés à un générateur, dans le champ vertical d’un aimant en U. À la fermeture du circuit, la tige roule le long des rails : elle subit la force de Laplace, horizontale et perpendiculaire à la tige. Si l’on inverse le sens du courant **ou** le sens du champ, la tige part dans l’autre sens ; si l’on inverse les deux, le sens est inchangé. Quand la tige se déplace de $d$ dans le sens de $\vec{F}$, la force effectue le travail $W = F\,d$.
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier $\sin\theta$ : $F = BIL$ n’est valable que si le fil est **perpendiculaire** au champ.
2. Confondre force sur un **fil** ($F = BIL$) et force sur une **charge** ($F = qvB$).
3. Utiliser une « règle de la main gauche » apprise de travers : elle donne facilement la force dans le mauvais sens. La règle des trois doigts de la main droite (pouce = $I$, index = $\vec{B}$, majeur = $\vec{F}$) suit directement le produit vectoriel.
4. Donner un résultat sans unité : $[B][I][L] = \text{T·A·m} = \text{N}$. ✓
:::

:::exemple Un conducteur de laboratoire
Fil de $L = 20$ cm portant $I = 5$ A, perpendiculaire à $B = 0{,}4$ T :
$$
F = BIL = 0{,}4 \times 5 \times 0{,}20 = 0{,}40 \ \text{N}.
$$
Cette force, modeste sur un seul fil, se multiplie par le nombre de spires dans une bobine : c’est ainsi qu’on obtient des forces de quelques newtons dans un moteur de ventilateur.
:::

## Couple et rotation : le moteur électrique

:::formule Couple résultant sur une bobine
Une bobine rectangulaire de $N$ spires, de surface $S$, parcourue par un courant $I$ et mobile autour d’un axe, est placée dans un champ uniforme $\vec{B}$. Les forces de Laplace sur deux côtés opposés forment un **couple** qui la fait tourner. Ce couple est **maximal quand le champ est parallèle au plan de la bobine** :

$$
\boxed{\mathcal{C}_{\max} = N\,B\,I\,S}
$$

| Grandeur | Unité SI |
| --- | --- |
| $\mathcal{C}$ (couple) | newton·mètre (N·m) |
| $S$ (surface) | m² |
| $N$ (nombre de spires) | sans unité |
:::

:::definition Couple et angle
Plus généralement, pour une bobine de moment magnétique $\vec{\mu} = NI\vec{S}$ (le vecteur surface $\vec{S}$ est normal au plan de la bobine) :
$$
\mathcal{C} = N\,I\,S\,B \sin\alpha
$$
où $\alpha$ est l’angle entre $\vec{S}$ (la normale) et $\vec{B}$. Le couple est **nul** quand le plan de la bobine est **perpendiculaire** au champ ($\alpha = 0$ : position d’équilibre stable, le flux est alors maximal) et **maximal** quand le plan de la bobine est **parallèle** au champ ($\alpha = 90°$).
:::

:::methode Fonctionnement d’un moteur à courant continu
1. Le courant circule dans la bobine : le couple $\mathcal{C} = NBIS$ la fait tourner.
2. Quand le plan de la bobine devient perpendiculaire au champ, le couple s’annule ; au-delà, il s’inverserait et ramènerait la bobine en arrière. Le **collecteur** (balais + demi-bagues) **inverse le courant** dans la bobine à ce moment-là.
3. La bobine continue donc de tourner dans le même sens : l’énergie électrique est convertie en énergie mécanique.
4. En régime permanent, le couple moteur équilibre le couple résistant (frottements, charge).
:::

:::formule Puissance d’un moteur
$$
P = \mathcal{C}\,\omega \quad (\text{W}), \qquad
P = F\,v \quad (\text{pour une translation})
$$

avec $\omega$ en rad·s$^{-1}$. Le rendement est
$$
\eta = \frac{P_{\text{mécanique utile}}}{P_{\text{électrique consommé}}} \times 100\,\%
$$

$P_{\text{électrique}} = U \times I$.
:::

:::exemple Calcul de rendement
Un moteur consomme $P_e = UI = 24 \ \text{V} \times 2 \ \text{A} = 48$ W et fournit $P_m = 36$ W :
$$
\eta = \frac{36}{48} \times 100\,\% = 75\,\%.
$$

Les 12 W restants se dissipent en chaleur (frottements, résistance des bobines).
:::

:::remarque Applications
Les moteurs électriques sont partout : pompes d’irrigation et de forage, ventilateurs, machines à laver, ventilateurs d’ordinateur, trains électriques comme le TER de Dakar, voitures électriques. La conversion inverse (mouvement → électricité) se fait dans les alternateurs des centrales et des groupes électrogènes.
:::

## Le haut-parleur

:::definition Haut-parleur
Le haut-parleur est un **transducteur** qui convertit un signal électrique (courant variable porteur du son) en mouvement mécanique (vibration de la membrane) → onde sonore.
:::

:::formule Principe du haut-parleur
- Une bobine mobile est placée dans l’entrefer d’un aimant permanent, où le champ est **radial** : en chaque point, le fil est **perpendiculaire** au champ, donc pas de facteur $\sin\theta$. Les forces sur tous les éléments de fil sont dirigées selon l’axe de la bobine et s’ajoutent.
- Le courant $i(t)$ du signal audio est variable : $F(t) = N\,L\,B\, i(t)$, où $L$ est la longueur d’une spire ($NL$ = longueur totale du fil dans le champ).
- La force est **proportionnelle au courant** : elle suit exactement le signal.
- La bobine entraîne la membrane, qui comprime et dilate l’air : l’onde sonore reproduit le signal électrique.
:::

:::formule Équation du haut-parleur
$$
F(t) = N\,B\,L\,i(t), \qquad
m\frac{d^{2}x}{dt^{2}} + r\frac{dx}{dt} + kx = F(t)
$$

Le premier membre traduit l’inertie de l’équipage mobile (masse $m$), les frottements ($r$) et la raideur de la suspension ($k$) ; le second membre est la force de Laplace excitatrice. Quand la fréquence du signal est voisine de la **fréquence propre** $f_0 = \frac{1}{2\pi}\sqrt{k/m}$, l’amplitude est maximale : c’est la **résonance**.
:::

:::methode Expliquer le haut-parleur en cinq points
1. Aimant permanent + bobine mobile : champ radial, force toujours perpendiculaire.
2. Courant variable → force variable : $F = NBLi(t)$.
3. Force perpendiculaire → déplacement de la membrane.
4. Membrane et air : génération de l’onde sonore.
5. Courant négatif → force inversée → la membrane part dans l’autre sens : elle vibre à la fréquence du signal.
:::

:::piege « Le haut-parleur crée l’énergie du son »
Non : il **convertit** l’énergie électrique en énergie acoustique. Le courant ne fait que moduler la force ; l’énergie vient du signal fourni par l’amplificateur. C’est la même logique que le moteur : transformer, pas créer.
:::

## Synthèse : les deux applications de la loi de Laplace

:::formule Comparatif
| | Moteur électrique | Haut-parleur |
| --- | --- | --- |
| Grandeur d’entrée | courant continu | courant variable (audio) |
| Force / couple | couple $\mathcal{C} = NBIS$ | force $F = NBLi(t)$ |
| Mouvement | rotation continue (collecteur) | oscillation de la membrane |
| Sortie | énergie mécanique | onde sonore |
| Inverse (rétroaction) | dynamo : rotation → courant | micro : onde → courant |
:::

:::remarque Principe de réciprocité
Si l’on fait vibrer la membrane d’un haut-parleur (en parlant devant), la bobine se déplace dans le champ et une tension induite apparaît à ses bornes : il fonctionne en **microphone**. De même, un moteur à courant continu entraîné mécaniquement fonctionne en **génératrice**. Cette réversibilité (effet moteur ↔ induction) est au cœur des machines électriques.
:::

## Ce qu’il faut retenir

- Force de Laplace : $\vec{F} = I\vec{L} \wedge \vec{B}$, $F = ILB\sin\theta$, appliquée au milieu de la portion dans le champ ; nulle si le fil est parallèle au champ.
- Sens : règle des **trois doigts de la main droite** (pouce = $I$, index = $\vec{B}$, majeur = $\vec{F}$).
- Couple sur une bobine : $\mathcal{C} = NISB\sin\alpha$ (N·m) ; maximal ($NBIS$) quand le plan de la bobine est parallèle au champ, nul quand il lui est perpendiculaire.
- **Moteur** : courant + champ → couple → rotation ; le **collecteur** inverse le courant pour assurer la rotation continue ; $P = \mathcal{C}\omega$.
- **Haut-parleur** : champ radial, force $F = NLBi(t)$ proportionnelle au courant, membrane → son ; réversible en microphone.
- Rendement : $\eta = P_{\text{méc}}/P_{\text{élec}}$, toujours inférieur à 100 %.
