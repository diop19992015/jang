---
titre: P2. Bases de la dynamique
accroche: Référentiel galiléen · Lois de Newton · Théorème du centre d’inertie
series: S1, S2, S3, S4, S5, STIDD
ordre: 12
duree: 50
demo: false
statut: publie
objectifs:
  - Référentiel galiléen
  - Lois de Newton
  - Théorème du centre d’inertie
partie: Physique — Cinématique et dynamique
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque À quoi ça sert au BAC ?
La dynamique est au cœur de la mécanique de Terminale : la relation $\sum \vec{F}_{\text{ext}} = m\,\vec{a}_G$ sert pour le plan incliné, les poulies, les projectiles, les chutes et les oscillations. Il faut savoir **choisir un référentiel galiléen**, **faire le bilan des forces** (poids, tension, réaction, frottement) et **appliquer le théorème du centre d’inertie**.
:::

## Référentiel galiléen

:::definition Référentiel galiléen
Un **référentiel galiléen** est un référentiel dans lequel la loi d’inertie est vérifiée : tout point matériel qui n’est soumis à aucune force conserve son état de repos ou de mouvement rectiligne uniforme.

Concrètement :
- le référentiel **terrestre** (lié au sol) peut être considéré comme galiléen pour des expériences de courte durée ;
- le référentiel **géocentrique** (centre de la Terre, axes vers des étoiles lointaines) sert pour les satellites ; le référentiel **héliocentrique** pour les planètes ;
- tout référentiel en translation rectiligne uniforme par rapport à un référentiel galiléen est galiléen ; un manège qui tourne ou une voiture qui freine ne le sont pas.
:::

:::definition Loi d’inertie (premier principe)
Dans un référentiel galiléen, si la somme des forces appliquées à un point matériel est nulle ($\sum \vec{F} = \vec{0}$), alors le mobile est au repos ou en mouvement rectiligne uniforme.
:::

:::erreur Les erreurs qui coûtent des points
1. Écrire $\sum \vec{F} = m\,\vec{a}$ dans un référentiel **non galiléen** (manège, voiture qui tourne) : la formule n’est plus valable.
2. Oublier le vecteur : la loi fondamentale est une relation **vectorielle** ; il faut la projeter avant de calculer.
3. Confondre le **poids** $\vec{P}$ (force d’attraction terrestre, en newtons) et la **masse** $m$ (en kilogrammes).
:::

## Les trois lois de Newton

:::formule Deuxième principe (loi fondamentale de la dynamique)
Dans un référentiel galiléen, la somme vectorielle des forces extérieures appliquées à un point matériel est égale au produit de sa masse par son accélération :

$$
\sum \vec{F} = m\,\vec{a} = \frac{\mathrm{d}\vec{p}}{\mathrm{d}t} \qquad (\vec{p} = m\vec{v} : \text{quantité de mouvement})
$$

| Grandeur | Symbole | Unité SI |
| --- | --- | --- |
| Force | $F$ | newton (N) |
| Masse | $m$ | kilogramme (kg) |
| Accélération | $a$ | m·s$^{-2}$ |

Unité cohérente : $1 \ \text{N} = 1 \ \text{kg} \cdot \text{m} \cdot \text{s}^{-2}$.
:::

:::formule Troisième principe (action-réaction)
Si le point A exerce une force $\vec{F}_{A \to B}$ sur le point B, alors B exerce sur A une force $\vec{F}_{B \to A}$ égale et opposée :

$$
\vec{F}_{A \to B} = -\vec{F}_{B \to A}
$$

Ces deux forces ont la **même droite d’action**, la **même intensité** et des **sens opposés**, mais elles s’appliquent à **deux corps différents** : elles ne se compensent jamais dans le bilan des forces d’un seul corps. Ce principe est valable que les corps soient au repos ou en mouvement.
:::

:::erreur Attention à l’action-réaction
Dans « la corde tire le bloc vers le haut, le bloc tire la corde vers le bas », on n’ajoute pas ces deux forces : elles ne s’appliquent pas au même corps. Le poids d’un livre posé sur une table et la réaction de la table ne forment pas non plus un couple action-réaction (ils s’appliquent tous deux au livre) : la réaction du poids du livre est la force que le livre exerce sur la Terre.
:::

:::formule Le poids
$$
\vec{P} = m\,\vec{g}
$$

avec $\vec{g}$ le vecteur pesanteur, $\|\vec{g}\| = 9{,}81$ m·s$^{-2}$ à la surface de la Terre (on prend $10$ m·s$^{-2}$ si l’énoncé l’indique).

$P$ est exprimé en newtons : $P = m \times 9{,}81$ (kg·m·s$^{-2}$ = N).
:::

:::exemple Un autobus sur la route
Un autobus de masse $m = 12\,000$ kg est soumis à un poids
$$
P = m\,g = 12\,000 \times 9{,}81 = 1{,}18 \times 10^{5} \ \text{N}.
$$
La route exerce sur lui une réaction verticale $\vec{R}$ qui compense exactement le poids ($\vec{P} + \vec{R} = \vec{0}$) tant que le bus roule à hauteur constante : sa projection verticale de la loi fondamentale donne $R - P = 0$.
:::

## Construire le tableau des forces

:::methode Les cinq étapes d’un problème de dynamique
1. **Choisir le référentiel** : galiléen, souvent le référentiel terrestre.
2. **Choisir le système** : le bloc, le véhicule, le système (blocs + poulie).
3. **Faire le bilan des forces extérieures** : $\vec{P}$ (toujours), $\vec{T}$ (corde), $\vec{R}$ (support), $\vec{f}$ (frottements), $\vec{F}_{\text{moteur}}$, force électrique si la charge est non nulle.
4. **Choisir les axes** : aligner un axe sur l’accélération (ou sur la corde).
5. **Projeter et résoudre** : écrire les deux projections, résoudre le système linéaire, vérifier l’unité et le signe.
:::

:::formule Les forces usuelles
| Force | Expression | Remarque |
| --- | --- | --- |
| Poids | $\vec{P} = m\vec{g}$ | toujours verticale, vers le bas |
| Réaction d’un support | $\vec{R} = \vec{N} + \vec{f}$ | perpendiculaire au support s’il n’y a pas de frottement |
| Tension d’une corde idéale | $\vec{T}$ | le long de la corde, même intensité d’un bout à l’autre |
| Frottement solide | $f = \mu\,N$ | $\mu$ sans unité, $N$ : composante normale de la réaction |
| Force de frottement fluide | $f = kv$ ou $kv^2$ | opposée à la vitesse, croît avec elle |
:::

:::exemple Bloc sur un plan incliné
Un bloc de masse $m$ est sur un plan incliné d’angle $\alpha$. On oriente l’axe $Ox$ le long du plan, **vers le haut**, et $Oy$ perpendiculairement au plan :

- poids : $P_x = -mg\sin\alpha$, $P_y = -mg\cos\alpha$ ;
- réaction normale : $N_y = +N$, $N_x = 0$ ; sur $Oy$, $N = mg\cos\alpha$ ;
- sans frottement, la projection sur $Ox$ donne $-mg\sin\alpha = m a_x$, donc $a_x = -g\sin\alpha$.

Avec un frottement $f = \mu N = \mu\,mg\cos\alpha$, toujours **opposé au mouvement** :
- bloc qui **descend** (frottement vers le haut) : $a_x = -g(\sin\alpha - \mu\cos\alpha)$ ;
- bloc qui **monte** (frottement vers le bas) : $a_x = -g(\sin\alpha + \mu\cos\alpha)$.
:::

:::remarque Bien choisir les axes
Un bon choix d’axes simplifie les projections : avec un axe **le long du plan incliné** (ou le long de la corde), la réaction normale n’a pas de composante sur cet axe et l’accélération n’a qu’une composante.
:::

## Théorème du centre d’inertie

:::formule Théorème du centre d’inertie
Pour un solide ou un système de points matériels, la somme des forces extérieures est égale à la masse totale multipliée par l’accélération du **centre d’inertie** $G$ :

$$
\sum \vec{F}_{\text{ext}} = M\,\vec{a}_G
$$

Les forces internes du système (actions mutuelles entre ses parties) se compensent deux à deux (principe des actions réciproques) et ne figurent pas dans la somme. Le centre d’inertie d’un solide homogène est son centre de symétrie, s’il en a un.
:::

:::formule Cas particuliers
- **Centre d’inertie au repos ou en mouvement rectiligne uniforme** : $\vec{a}_G = \vec{0}$, donc $\sum \vec{F}_{\text{ext}} = \vec{0}$, et réciproquement.
- **Chute libre d’un corps étendu** : $\sum \vec{F}_{\text{ext}} = M\vec{g}$, donc le centre d’inertie tombe exactement comme un point matériel de masse $M$, quelles que soient sa forme et sa rotation.
- **Deux blocs reliés par une corde inextensible** : leurs accélérations ont la même valeur $a$ ; on écrit le théorème pour chaque bloc, puis on additionne les équations : la tension s’élimine.
:::

:::exemple Système de deux blocs
Bloc A ($m_1 = 3$ kg) sur une table sans frottement, relié par une corde (sans masse, inextensible) passant dans une poulie au bord à un bloc B ($m_2 = 2$ kg) qui descend. On projette le théorème du centre d’inertie sur le sens du mouvement de chaque bloc :
$$
\text{A : } T = m_1\,a \qquad \text{B : } m_2\,g - T = m_2\,a
$$
En additionnant, la tension disparaît :
$$
m_2\,g = (m_1 + m_2)\,a
\Rightarrow a = \frac{m_2\,g}{m_1+m_2} = \frac{2 \times 9{,}81}{5} = 3{,}92 \ \text{m·s}^{-2}.
$$
Puis : $T = m_1 a = 3 \times 3{,}92 = 11{,}8$ N (inférieure au poids de B, 19,6 N).
:::

:::piege « La tension fait avancer le système »
Non : c’est le poids de B qui entraîne le système. La corde transmet ce mouvement : elle tire A vers la poulie et retient B. Quand on additionne les équations des deux blocs, la tension s’élimine ; on revient ensuite à un bloc pour calculer $T$.
:::

## Mouvement rectiligne : le raccourci utile

:::formule Projection de la loi fondamentale sur un axe
$$
\sum F_x = m\,a_x, \qquad \sum F_y = m\,a_y
$$

En mouvement rectiligne, avec l’axe choisi dans le sens du mouvement :

$$
\sum F_x = m\,\frac{\mathrm{d}v}{\mathrm{d}t}
$$

Si la force est constante, le mouvement est **uniformément varié** et $v(t) = v_0 + a\,t$ avec $a = \sum F_x / m$.
:::

:::exemple Freinage d’un véhicule
Une voiture de $1\,000$ kg freine avec une force résistante constante de $2\,000$ N :
$$
a = \frac{-2\,000}{1\,000} = -2 \ \text{m·s}^{-2}.
$$
Elle s’arrête en $t = \dfrac{0 - v_0}{a} = \dfrac{20}{2} = 10$ s si elle roulait à $72$ km·h$^{-1}$ ($20$ m·s$^{-1}$). Avec des frottements proportionnels à $v$, le mouvement n’est plus uniformément varié : on utilise alors l’énergie ou l’équation différentielle du mouvement.
:::

## Ce qu’il faut retenir

- La loi fondamentale $\sum \vec{F} = m\,\vec{a}$ n’a de sens que dans un **référentiel galiléen**.
- Trois lois : **inertie**, $\sum \vec{F} = m\,\vec{a}$, **action-réaction** (deux corps différents).
- Poids $\vec{P} = m\vec{g}$ (N), masse $m$ (kg), $g = 9{,}81$ m·s$^{-2}$.
- Frottement solide : $f = \mu N$ avec $\mu$ sans unité ; corde idéale : tension égale d’un bout à l’autre.
- **Théorème du centre d’inertie** : $\sum \vec{F}_{\text{ext}} = M\vec{a}_G$ ; les forces internes disparaissent.
- Méthode : référentiel → système → tableau des forces → axes → projections → résolution.
