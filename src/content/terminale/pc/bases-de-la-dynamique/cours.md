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
La dynamique est le cœur de la physique de Terminale : la relation $\sum \vec{F} = m\,\vec{a}$ revient dans presque tous les sujets (plan incliné, poulie, projectile, chute, oscillations). Le BAC vérifie trois choses : savoir **choisir le bon référentiel**, savoir **construire le tableau des forces** (poids, tension, réaction, frottement) et savoir **appliquer le théorème du centre d’inertie** quand le système n’est pas un point matériel.
:::

## Référentiel galiléen

:::definition Référentiel galiléen
Un **référentiel galiléen** est un référentiel dans lequel la loi d’inertie est vérifiée : tout point matériel qui n’est soumis à aucune force conserve son état de repos ou de mouvement rectiligne uniforme.

Concrètement : le référentiel terrestre est galiléen pour la plupart des expériences de laboratoire ; le référentiel du sol est assimilable à un référentiel galiléen, tandis que le référentiel d’une voiture en rotation (manège, tournant) ne l’est pas.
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
\sum \vec{F} = m\,\vec{a}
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

Ces deux forces ont la **même intensité**, des directions **opposées**, mais elles s’appliquent à **deux corps différents** : elles ne se simplifient jamais dans un même bilan de forces.
:::

:::erreur Attention à l’action-réaction
Dans « la corde tire le bloc vers le haut, le bloc tire la corde vers le bas », on n’ajoute pas ces deux forces : elles ne s’appliquent pas au même corps. Au BAC, l’erreur « je simplifie l’action-réaction » fait perdre la moitié du barème.
:::

:::formule Le poids
$$
\vec{P} = m\,\vec{g}
$$

avec $\vec{g}$ le vecteur pesanteur, $\|\vec{g}\| = 9{,}81$ m·s$^{-2}$ à la surface de la Terre (on arrondit souvent à $10$ m·s$^{-2}$ dans les sujets de BAC qui l’indiquent).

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
3. **Tracer les forces** : $\vec{P}$ (toujours), $\vec{T}$ (corde), $\vec{R}$ (support), $\vec{f}$ (frottements), $\vec{F}_{\text{moteur}}$, force électrique si $q$.
4. **Choisir les axes** : aligner un axe sur l’accélération (ou sur la corde).
5. **Projeter et résoudre** : écrire les deux projections, résoudre le système linéaire, vérifier l’unité et le signe.
:::

:::formule Les forces rencontrées au BAC
| Force | Expression | Remarque |
| --- | --- | --- |
| Poids | $\vec{P} = m\vec{g}$ | toujours verticale, vers le bas |
| Réaction d’un support | $\vec{R}$ | perpendiculaire au support |
| Tension d’une corde idéale | $\vec{T}$ | le long de la corde, même intensité d’un bout à l’autre |
| Frottement solide | $f = \mu\,N$ | $\mu$ sans unité, $N = \|\vec{N}\|$ |
| Force de traînée | $f = kv$ ou $kv^2$ | proportionnelle à la vitesse |
:::

:::exemple Bloc sur un plan incliné
Un bloc de masse $m$ repose sur un plan incliné d’angle $\alpha$. On aligne l’axe $Ox$ le long du plan :

- poids : $P_x = -mg\sin\alpha$ (qui fait glisser), $P_y = -mg\cos\alpha$ ;
- réaction : $R_y = +N$, $R_x = 0$ ;
- sans frottement, la projection donne $-mg\sin\alpha = m a$, donc $a = -g\sin\alpha$.

Avec frottement $f = \mu N = \mu\,mg\cos\alpha$ (opposé au mouvement), on obtient $a = -g(\sin\alpha + \mu\cos\alpha)$ pour un bloc qui descend.
:::

:::remarque Le référentiel du tableau
Les forces $\vec{T}$ et $\vec{R}$ s’éliminent souvent par un choix judicieux d’axes : c’est pourquoi on aligne systématiquement un axe **le long de la corde** ou **le long du plan incliné**.
:::

## Théorème du centre d’inertie

:::formule Théorème du centre d’inertie
Pour un solide ou un système de points matériels, la somme des forces extérieures est égale à la masse totale multipliée par l’accélération du **centre d’inertie** $G$ :

$$
\sum \vec{F}_{\text{ext}} = M\,\vec{a}_G
$$

Les forces internes du système (tensions de corde, actions mutuelles) **s’écrasent** deux à deux et ne figurent pas dans la somme.
:::

:::formule Cas particuliers
- **Système au repos ou en translation uniforme** : $\vec{a}_G = \vec{0}$, donc $\sum \vec{F}_{\text{ext}} = \vec{0}$ (équilibre).
- **Chute libre d’un corps étendu** : $\sum \vec{F}_{\text{ext}} = M\vec{g}$, donc le centre d’inertie tombe exactement comme un point matériel de masse $M$, quelles que soient sa forme et sa rotation.
- **Deux blocs reliés par une même corde** : ils ont la même accélération $a$ ; on peut traiter le système global (la tension devient force interne).
:::

:::exemple Système de deux blocs
Bloc A ($m_1 = 3$ kg) sur une table sans frottement, relié par une corde passant dans une poulie au bord à un bloc B ($m_2 = 2$ kg) en chute. Le système entier (A + B) est soumis au poids de B :
$$
m_2\,g = (m_1 + m_2)\,a
\Rightarrow a = \frac{m_2\,g}{m_1+m_2} = \frac{2 \times 9{,}81}{5} = 3{,}9 \ \text{m·s}^{-2}.
$$
La tension, force interne du système global, se calcule ensuite sur A seul : $T = m_1 a = 3 \times 3{,}9 = 11{,}7$ N.
:::

:::piege « La tension fait avancer le système »
Non : dans le bilan du système global, la tension est une **force interne** qui se simplifie. Seules les forces **extérieures** (poids de B, réaction de la table) restent. Ensuite seulement, on isole un bloc pour retrouver $T$.
:::

## Mouvement rectiligne : le raccourci utile

:::formule Projection de la loi fondamentale sur un axe
$$
\sum F_x = m\,a_x, \qquad \sum F_y = m\,a_y
$$

En mouvement rectiligne rectifié, avec l’axe choisi dans le sens du mouvement :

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
