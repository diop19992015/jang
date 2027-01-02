---
titre: P6. Mouvement d’une particule chargée dans un champ magnétique uniforme
accroche: Force de Lorentz · Rayon et période de la trajectoire · Déflexion magnétique
series: S1, S2, S3, S4, S5, STIDD
ordre: 16
duree: 60
demo: false
statut: publie
objectifs:
  - Force de Lorentz
  - Rayon et période de la trajectoire
  - Déflexion magnétique
partie: Physique — Électromagnétisme
source: https://samacours.com/programmes/terminale/sciences
---

:::remarque Objectif du chapitre
Une particule chargée en mouvement dans un champ magnétique subit la **force de Lorentz** $\vec{F} = q\vec{v} \wedge \vec{B}$. On montre que, si la vitesse initiale est perpendiculaire à un champ uniforme, le mouvement est **circulaire uniforme** de rayon $R = \dfrac{mv}{|q|B}$, et l’on étudie la déflexion magnétique et les applications : spectrographe de masse, cyclotron, filtre de vitesse.
:::

## La force de Lorentz

:::formule Force magnétique sur une charge
$$
\vec{F} = q\,\vec{v} \wedge \vec{B}, \qquad
F = q\,v\,B\,\sin\theta
$$

$\theta$ = angle entre $\vec{v}$ et $\vec{B}$.

- $\vec{F}$ est toujours **perpendiculaire** au plan $(\vec{v}, \vec{B})$, donc à $\vec{v}$ ;
- sa puissance $\vec{F} \cdot \vec{v}$ est nulle : elle ne travaille pas, la valeur de la vitesse et l’énergie cinétique restent constantes (théorème de l’énergie cinétique) ;
- intensité $F = |q|\,v\,B\,\sin\theta$ : maximale ($|q|vB$) pour $\vec{v} \perp \vec{B}$, nulle pour $\vec{v} \parallel \vec{B}$ ou $v = 0$ ;
- le poids des particules (électrons, ions) est négligeable devant cette force.
:::

:::methode Trouver le sens de la force
1. Règle des trois doigts de la main droite : le **pouce** indique le sens de $q\vec{v}$, l’**index** le sens de $\vec{B}$, le **majeur** donne le sens de $\vec{F}$.
2. Pour une charge **positive**, $q\vec{v}$ a le sens de $\vec{v}$ ; pour une charge **négative** (électron), $q\vec{v}$ est de sens opposé à $\vec{v}$ : la force est inversée.
3. On peut aussi calculer le produit vectoriel $\vec{v} \wedge \vec{B}$ dans un repère, puis multiplier par $q$ (avec son signe).
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier le signe de la charge : pour un électron ($q = -e$), le sens de la force est l’inverse de celui d’un proton.
2. Utiliser $F = qvB$ alors que $\vec{v}$ n’est pas perpendiculaire à $\vec{B}$ : il faut $\sin\theta$.
3. Dire que la force magnétique ralentit la particule : elle ne change que la **direction** de la vitesse, jamais sa valeur.
4. Oublier la valeur absolue : un rayon se calcule avec $|q|$ (pour l’électron, $|q| = e$).
:::

## Trajectoire circulaire

:::formule Rayon de la trajectoire
Une particule de masse $m$ et de charge $q$ entre dans un champ uniforme $\vec{B}$ avec une vitesse $\vec{v}_0 \perp \vec{B}$. Dans le référentiel du laboratoire (galiléen), le théorème du centre d’inertie donne $m\vec{a} = q\vec{v} \wedge \vec{B}$ :
- l’accélération n’a pas de composante selon $\vec{B}$ : le mouvement reste dans le **plan** perpendiculaire à $\vec{B}$ contenant $\vec{v}_0$ ;
- dans la base de Frenet, $a_t = \dfrac{dv}{dt} = 0$ : le mouvement est **uniforme**, $v = v_0$ ;
- $a_n = \dfrac{v^2}{r} = \dfrac{|q|vB}{m}$ est constante : le rayon de courbure est constant, la trajectoire est un **cercle**.

$$
|q|\,v\,B = m\,\frac{v^{2}}{r}
\quad\Longrightarrow\quad
\boxed{r = \frac{m\,v}{|q|\,B}}
$$

| Grandeur | Unité |
| --- | --- |
| $r$ | m |
| $m$ | kg |
| $v$ | m·s$^{-1}$ |
| $q$ | C |
| $B$ | T |
:::

:::formule Période et pulsation cyclotron
$$
T = \frac{2\pi r}{v} = \frac{2\pi\,m}{|q|\,B}
\qquad
\omega = \frac{2\pi}{T} = \frac{|q|\,B}{m}
$$

**Résultat capital** : $T$ ne dépend **ni de la vitesse, ni du rayon** ! Toutes les particules de même charge et de même masse mettent le même temps à faire un tour, quelle que soit leur énergie. C’est le principe du **cyclotron**.
:::

:::exemple Électron dans un champ de 10 mT
$v = 5{,}0 \times 10^{6}$ m·s$^{-1}$, $B = 1{,}0 \times 10^{-2}$ T :
$$
r = \frac{m_e v}{eB} = \frac{9{,}11 \times 10^{-31} \times 5{,}0 \times 10^{6}}{1{,}60 \times 10^{-19} \times 1{,}0 \times 10^{-2}} = 2{,}8 \times 10^{-3} \ \text{m} = 2{,}8 \ \text{mm}
$$
$$
T = \frac{2\pi m_e}{eB} = \frac{2\pi \times 9{,}11 \times 10^{-31}}{1{,}60 \times 10^{-19} \times 1{,}0 \times 10^{-2}} = 3{,}6 \times 10^{-9} \ \text{s}
$$

Rayon de quelques millimètres et période de l’ordre de la nanoseconde : c’est la base des tubes cathodiques et des petits accélérateurs.
:::

:::remarque Comparaison électron / proton
À vitesse égale, $r \propto m/|q|$ : le proton, 1 836 fois plus massif que l’électron et de charge opposée, décrit un cercle 1 836 fois plus grand, parcouru en sens inverse. Sa période est aussi 1 836 fois plus longue. La dépendance de $r$ avec la masse est le principe de la **séparation des ions** dans un spectrographe de masse.
:::

## Cas général : trajectoire hélicoïdale

:::formule Décomposition de la vitesse
Si $\vec{v}$ n’est pas perpendiculaire à $\vec{B}$, on décompose :

$$
v_{\parallel} = v\cos\theta \quad (\text{composante le long de } \vec{B}), \qquad
v_{\perp} = v\sin\theta \quad (\text{composante perpendiculaire})
$$

- sur $\vec{B}$ : aucune force → $v_{\parallel}$ **constante** (MRU) ;
- perpendiculairement : force centripète → cercle de rayon $r = \dfrac{m v_{\perp}}{|q|B}$.

La superposition donne une **hélice** autour des lignes de champ.
:::

:::formule Pas de l’hélice
$$
p = v_{\parallel}\,T = v\cos\theta \times \frac{2\pi m}{|q|B}
$$

Le pas est la distance parcourue le long de $\vec{B}$ pendant un tour complet.
:::

:::exemple Aurores polaires
Les particules solaires s’engagent dans le champ magnétique terrestre avec un angle non nul : elles décrivent une hélice et spiralent vers les pôles. En heurtant les molécules de la haute atmosphère, elles les excitent et produisent les **aurores boréales**. C’est une application directe de la trajectoire hélicoïdale dans le champ magnétique terrestre.
:::

## Déflexion magnétique

:::definition Déflexion magnétique
La **déflexion** est la déviation d’un faisceau de charges (rayons cathodiques, protons) lorsqu’il traverse un champ magnétique. Elle est utilisée pour orienter un faisceau, séparer des isotopes ou mesurer une vitesse.
:::

:::methode Traiter une déflexion magnétique
1. Tracer $\vec{B}$, $\vec{v}$ et déterminer le sens de la force (trois doigts de la main droite, avec $q\vec{v}$).
2. Identifier le centre du cercle : il est toujours sur la perpendiculaire à $\vec{v}$, du côté de la force.
3. Calculer $r = mv/(|q|B)$.
4. Si la particule entre perpendiculairement dans une zone de champ de largeur $\ell$ (avec $\ell < r$), elle en ressort déviée d’un angle $\alpha$ tel que $\sin\alpha = \ell/r$ ; sa déviation latérale à la sortie vaut $r(1 - \cos\alpha) \approx \ell^2/2r$ pour un petit angle.
5. Après la zone de champ, le mouvement est rectiligne uniforme : sur un écran placé à la distance $D$ du milieu de la zone, la déflexion vaut $Y \approx D\tan\alpha \approx \dfrac{D\,\ell\,|q|B}{mv}$ (petits angles) ; elle est proportionnelle à $B$.
6. Interpréter : un rayon petit = déflexion forte.
:::

:::exemple Déviation dans un tube cathodique
Un faisceau d’électrons entre dans une zone de champ de 5 cm avec $r = 10$ cm. Après le parcours, l’électron a dévié d’un angle $\alpha$ tel que
$$
\sin\alpha = \frac{d}{r} = \frac{5}{10} = 0{,}5 \Rightarrow \alpha = 30°.
$$

En changeant $B$, on change $r$ et donc l’angle : c’est la **déflexion magnétique** utilisée dans les anciens téléviseurs à tube cathodique.
:::

:::piege Force et champ : qui dévie quoi ?
Le champ **magnétique** dévie un faisceau seulement si les particules sont en mouvement ($v \neq 0$) et si $\vec{v} \not\parallel \vec{B}$. Un faisceau dirigé le long des lignes de champ passe sans déviation. Un champ **électrique**, lui, agit même sur une particule immobile.
:::

## Applications : cyclotron et spectromètre de masse

:::formule Cyclotron
Un cyclotron fait accélérer des particules par à-coups, dans un champ magnétique qui les garde sur une trajectoire circulaire :

- deux demi-boîtes creuses (les « dees ») baignent dans un champ $\vec{B}$ uniforme, qui courbe la trajectoire : $r = mv/(|q|B)$ ;
- la durée d’un demi-tour est constante : $T/2 = \pi m/(|q|B)$ ;
- une tension alternative de période $T$, appliquée entre les dees, accélère la particule à chaque passage entre elles : sa vitesse augmente, son rayon aussi (trajectoire en spirale), mais la période reste la même ;
- l’énergie maximale dépend du rayon maximal $R$ du dispositif : $E_{\max} = \dfrac{q^2B^2R^2}{2m}$.
:::

:::formule Spectromètre de masse
Des ions de même charge $q$ mais de masses différentes (isotopes) sont accélérés par une même tension $U$ : ils acquièrent la vitesse $v = \sqrt{2|q|U/m}$ (théorème de l’énergie cinétique). Dans le champ $\vec{B}$, ils décrivent des demi-cercles de rayons

$$
R = \frac{mv}{|q|B} = \frac{1}{B}\sqrt{\frac{2mU}{|q|}}, \qquad \frac{R_1}{R_2} = \sqrt{\frac{m_1}{m_2}}
$$

et frappent le détecteur en des points distincts. Le spectrographe permet de **séparer les isotopes** et de mesurer des masses atomiques avec une grande précision. S’ils ont tous la même vitesse (après un filtre de vitesse), $R \propto m$.
:::

:::formule Filtre de vitesse (champs croisés)
Un champ électrique $\vec{E}$ et un champ magnétique $\vec{B}$ perpendiculaires entre eux et à la vitesse exercent des forces opposées. Les particules pour lesquelles $|q|E = |q|vB$, c’est-à-dire
$$
v = \frac{E}{B}
$$
traversent le dispositif sans être déviées, quelle que soit leur charge ou leur masse.
:::

:::remarque Applications
La spectrométrie de masse sert à l’analyse chimique (contrôle antidopage, pollution des eaux et des sols), à la datation et à l’étude des isotopes ; les cyclotrons produisent des isotopes radioactifs pour l’imagerie médicale et traitent certains cancers (protonthérapie).
:::

## Ce qu’il faut retenir

- Force de Lorentz : $\vec{F} = q\vec{v} \wedge \vec{B}$, perpendiculaire à $\vec{v}$ → **aucun travail**, vitesse inchangée.
- $\vec{v}_0 \perp \vec{B}$ : mouvement **plan, circulaire et uniforme**, $r = \dfrac{mv}{|q|B}$, $T = \dfrac{2\pi m}{|q|B}$ **indépendant de $v$**.
- Sens : règle des trois doigts de la main droite appliquée à $q\vec{v}$ (pouce), $\vec{B}$ (index), $\vec{F}$ (majeur).
- $\vec{v}$ quelconque : **hélice**, $v_{\parallel}$ constante, $r = \dfrac{mv_{\perp}}{|q|B}$, pas $p = v_{\parallel}T$.
- Applications : spectrographe de masse ($R \propto \sqrt{m}$ à tension d’accélération égale), cyclotron (rayon croissant, période constante), filtre de vitesse ($v = E/B$), déflexion des faisceaux.
