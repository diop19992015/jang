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

:::remarque À quoi ça sert au BAC ?
La loi de Laplace est la **transformation électrique → mouvement** : elle fait tourner les moteurs et faire vibrer les haut-parleurs. Le BAC y associe systématiquement trois questions : calculer une force ($F = BIL$), donner son sens (main gauche), et décrire l’application (moteur avec collecteur, haut-parleur avec courant variable). C’est un chapitre court, très scolaire, où les points se prennent facilement si la règle du sens est maîtrisée.
:::

## La force de Laplace

:::formule Force sur un conducteur rectiligne
Un conducteur de longueur $L$ parcouru par un courant $I$ est placé dans un champ magnétique uniforme $\vec{B}$. Il subit la force :

$$
\vec{F} = I\,\vec{L} \wedge \vec{B}, \qquad
\boxed{F = B\,I\,L\,\sin\theta}
$$

$\theta$ = angle entre le conducteur et le champ.

| Cas | Résultat |
| --- | --- |
| Fil perpendiculaire à $\vec{B}$ ($\theta = 90°$) | $F = BIL$ (maximale) |
| Fil parallèle à $\vec{B}$ ($\theta = 0°$) | $F = 0$ |
:::

:::formule Conditions de validité
- le champ est **uniforme** et le conducteur **rectiligne** ;
- $\vec{F}$ est perpendiculaire au plan formé par le fil et $\vec{B}$ ;
- le fil ne doit pas être parallèle à $\vec{B}$.
:::

:::methode Donner le sens de la force (main gauche)
1. Le champ $\vec{B}$ entre par la **paume** de la main gauche.
2. Le **pouce** prend le sens du courant $I$ dans le conducteur.
3. L’**index** donne le sens de la force $\vec{F}$.

Sur un schéma, toujours flécher $\vec{F}$ : un résultat sans sens ne vaut qu’une moitié de point.
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier $\sin\theta$ : $F = BIL$ n’est valable que si le fil est **perpendiculaire** au champ.
2. Confondre force sur un **fil** ($F = BIL$) et force sur une **charge** ($F = qvB$).
3. Appliquer la règle de la main droite pour la force (elle est réservée au sens de $\vec{B}$ autour d’un fil).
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
Une bobine rectangulaire de $N$ spires, de surface $S$, parcourue par un courant $I$, placée dans un champ $\vec{B}$ **perpendiculaire au plan de la bobine**, subit un **couple** qui la fait tourner :

$$
\boxed{\mathcal{C} = N\,B\,I\,S}
$$

| Grandeur | Unité SI |
| --- | --- |
| $\mathcal{C}$ (couple) | newton·mètre (N·m) |
| $S$ (surface) | m² |
| $N$ (nombre de spires) | sans unité |
:::

:::definition Couple et angle
Plus généralement, pour une bobine de moment magnétique $\vec{\mu} = NI\vec{S}$ :
$$
\mathcal{C} = \mu B \sin\alpha
$$
où $\alpha$ est l’angle entre le vecteur surface de la bobine et $\vec{B}$. Le couple est **nul** quand la bobine est alignée avec le champ (position d’équilibre stable) et **maximal** quand elle lui est perpendiculaire.
:::

:::methode Fonctionnement d’un moteur à courant continu
1. Le courant circule dans la bobine : le couple $\mathcal{C} = NBIS$ la fait tourner.
2. À la position d’équilibre, le couple s’annule et le couple moteur serait inverse : le **collecteur** (balais + demi-bagues) **inverse le courant** au bon moment.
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

:::remarque Au Sénégal
Les moteurs électriques sont partout : pompes d’irrigation de la vallée du fleuve Sénégal, ventilateurs, machines à laver, moteurs des *gbak* (motos-taxis) électriques et groupes électrogènes. Comprendre la conversion électrique → mécanique, c’est comprendre le fonctionnement de la chaîne énergétique du pays.
:::

## Le haut-parleur

:::definition Haut-parleur
Le haut-parleur est un **transducteur** qui convertit un signal électrique (courant variable porteur du son) en mouvement mécanique (vibration de la membrane) → onde sonore.
:::

:::formule Principe du haut-parleur
- Une bobine mobile est placée dans le **champ radial** d’un aimant permanent : elle est toujours **perpendiculaire** au champ, donc $F = BIL$ sans facteur $\sin\theta$.
- Le courant $i(t)$ du signal audio est variable : $F(t) = B\,L\,N\, i(t)$.
- La force est **proportionnelle au courant** : elle suit exactement le signal.
- La bobine entraîne la membrane, qui comprime et dilate l’air : l’onde sonore reproduit le signal électrique.
:::

:::formule Équation du haut-parleur
$$
F(t) = N\,B\,L\,i(t), \qquad
m\frac{d^{2}x}{dt^{2}} + r\frac{dx}{dt} + kx = F(t)
$$

Le second membre traduit l’inertie de la membrane, sa frottement et sa raideur. Quand la fréquence du signal est égale à la **fréquence propre** de la membrane, l’amplitude est maximale : c’est la **résonance** du système.
:::

:::methode Expliquer le haut-parleur en cinq points
1. Aimant permanent + bobine mobile : champ radial, force toujours perpendiculaire.
2. Courant variable → force variable : $F = NBLi(t)$.
3. Force perpendiculaire → déplacement de la membrane.
4. Membrane et air : génération de l’onde sonore.
5. Signal négatif → force inversée → membrane repousse : le son est restitué dans les deux sens de vibration.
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
Si l’on fait tourner la bobine d’un haut-parleur, on mesure une tension : c’est un **micro**. De même, un moteur peut servir de **génératrice**. Ce principe de réciprocité (effet moteur ↔ effet générateur) est au cœur des machines électriques.
:::

## Ce qu’il faut retenir

- Force de Laplace : $\vec{F} = I\vec{L} \wedge \vec{B}$, $F = BIL\sin\theta$ ; nulle si le fil est parallèle au champ.
- Sens : **main gauche** (paume = $\vec{B}$, pouce = $I$, index = $F$).
- Couple sur une bobine : $\mathcal{C} = NBIS$ (N·m) ; couple nul aligné sur le champ, maximal perpendiculaire.
- **Moteur** : courant + champ → couple → rotation ; le **collecteur** inverse le courant pour assurer la rotation continue ; $P = \mathcal{C}\omega$.
- **Haut-parleur** : champ radial, force $F = NBLi(t)$ proportionnelle au courant, membrane → son.
- Rendement : $\eta = P_{\text{méc}}/P_{\text{élec}}$, toujours inférieur à 100 %.
