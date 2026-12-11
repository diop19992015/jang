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

:::remarque À quoi ça sert au BAC ?
C’est **le** chapitre « force + mouvement circulaire » du BAC : la particule chargée dans un champ magnétique combine la loi de Lorentz et la force centripète en une seule égalité, $qvB = mv^2/r$. Le BAC en tire presque toujours un calcul de **rayon** et de **période**, parfois une question de sens (main gauche) ou d’application (cyclotron, spectromètre de masse, tube cathodique). Trois formules à maîtriser : $r = mv/qB$, $T = 2\pi m/qB$, et $T$ indépendant de $v$.
:::

## La force de Lorentz

:::formule Force magnétique sur une charge
$$
\vec{F} = q\,\vec{v} \wedge \vec{B}, \qquad
F = q\,v\,B\,\sin\theta
$$

$\theta$ = angle entre $\vec{v}$ et $\vec{B}$.

- $\vec{F}$ est toujours **perpendiculaire** au plan $(\vec{v}, \vec{B})$ ;
- elle ne travaille donc jamais : $\vec{v}$ et $E_c$ conservent leur intensité ;
- pour $\vec{v} \perp \vec{B}$ : $F = qvB$ (maximum) ; pour $\vec{v} \parallel \vec{B}$ : $F = 0$.
:::

:::methode Trouver le sens de la force
1. Appliquer la règle de la main gauche à une charge **positive** : $\vec{B}$ entre dans la paume, le pouce donne $\vec{v}$, l’index donne $\vec{F}$.
2. Si la charge est **négative**, inverser la force obtenue.
3. En pratique, on peut aussi utiliser le produit vectoriel $\vec{v} \wedge \vec{B}$ puis changer de signe pour un électron.
:::

:::erreur Les erreurs qui coûtent des points
1. Oublier le signe de la charge : pour un électron ($q = -e$), le sens de la force est l’inverse de celui d’un proton.
2. Utiliser $F = qvB$ alors que $\vec{v}$ n’est pas perpendiculaire à $\vec{B}$ : il faut $\sin\theta$.
3. Dire que la force magnétique ralentit la particule : elle ne change que le **sens** de la vitesse, jamais son intensité.
:::

## Trajectoire circulaire

:::formule Rayon de la trajectoire
$\vec{v} \perp \vec{B}$ : la force, perpendiculaire à $\vec{v}$, joue le rôle de **force centripète** :

$$
q\,v\,B = m\,\frac{v^{2}}{r}
$$

$$
\boxed{r = \frac{m\,v}{q\,B}}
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
T = \frac{2\pi r}{v} = \frac{2\pi\,m}{q\,B}
\qquad
\omega = \frac{2\pi}{T} = \frac{q\,B}{m}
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
À vitesse égale, $r \propto m/q$ : le proton, 1 836 fois plus massique, décrit un rayon 1 836 fois plus grand. Sa période est aussi beaucoup plus longue. C’est le principe de la **séparation des charges** dans un spectromètre de masse.
:::

## Cas général : trajectoire hélicoïdale

:::formule Décomposition de la vitesse
Si $\vec{v}$ n’est pas perpendiculaire à $\vec{B}$, on décompose :

$$
v_{\parallel} = v\cos\theta \quad (\text{composante le long de } \vec{B}), \qquad
v_{\perp} = v\sin\theta \quad (\text{composante perpendiculaire})
$$

- sur $\vec{B}$ : aucune force → $v_{\parallel}$ **constante** (MRU) ;
- perpendiculairement : force centripète → cercle de rayon $r = \dfrac{m v_{\perp}}{qB}$.

La superposition donne une **hélice** autour des lignes de champ.
:::

:::formule Pas de l’hélice
$$
p = v_{\parallel}\,T = v\cos\theta \times \frac{2\pi m}{qB}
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
1. Tracer $\vec{B}$, $\vec{v}$ et déterminer le sens de la force (main gauche).
2. Identifier le centre du cercle : il est toujours sur la perpendiculaire à $\vec{v}$, dans le sens de la force.
3. Calculer $r = mv/qB$.
4. Si l’on connaît la largeur $d$ de la zone de champ, calculer la déviation géométrique à la sortie (petit angle : $\delta \approx d^2/2r$ ou trigonométrie).
5. Interpréter : un rayon petit = déflexion forte.
:::

:::exemple Déviation dans un tube cathodique
Un faisceau d’électrons entre dans une zone de champ de 5 cm avec $r = 10$ cm. Après le parcours, l’électron a dévié d’un angle $\alpha$ tel que
$$
\sin\alpha = \frac{d}{r} = \frac{5}{10} = 0{,}5 \Rightarrow \alpha = 30°.
$$

En changeant $B$, on change $r$ et donc l’angle : c’est la **déflection magnétique** utilisée dans les anciens téléviseurs et les oscilloscopes à tube.
:::

:::piege Force et champ : qui dévie quoi ?
Le champ **magnétique** dévie un faisceau seulement si les particules sont en mouvement ($v \neq 0$) et si $\vec{v} \not\parallel \vec{B}$. Un faisceau dirigé le long des lignes de champ passe sans déviation : c’est une question de contrôle classique au BAC.
:::

## Applications : cyclotron et spectromètre de masse

:::formule Cyclotron
Un cyclotron fait accélérer des particules par à-coups, dans un champ magnétique qui les garde sur une trajectoire circulaire :

- le champ assure la circularité : $r = mv/qB$ ;
- le temps par tour est constant : $T = 2\pi m/qB$ ;
- un champ alternatif de période $T$ accélère la particule à chaque demi-tour : sa vitesse augmente, son rayon aussi, mais la période reste la même ;
- l’énergie maximale dépend du rayon maximal $R$ du dispositif : $E_{\max} = \dfrac{q^2B^2R^2}{2m}$.
:::

:::formule Spectromètre de masse
Les ions de même charge mais de masses différentes, lancés avec la même vitesse dans un champ $\vec{B}$, décrivent des cercles de rayons différents ($r \propto m$) : on les détecte sur des positions distinctes. Le spectromètre permet d’**identifier les isotopes** et de mesurer des masses atomiques avec une grande précision.
:::

:::remarque Au Sénégal
Les techniques de séparation isotopique et d’analyse par spectrométrie de masse sont utilisées dans les laboratoires de géologie et d’environnement (analyse des sols, des eaux et des sédiments) : la physique des particules chargées au service des études environnementales et agricoles.
:::

## Ce qu’il faut retenir

- Force de Lorentz : $\vec{F} = q\vec{v} \wedge \vec{B}$, perpendiculaire à $\vec{v}$ → **aucun travail**, vitesse inchangée.
- $\vec{v} \perp \vec{B}$ : trajectoire **circulaire**, $r = \dfrac{mv}{qB}$, $T = \dfrac{2\pi m}{qB}$ **indépendant de $v$**.
- Sens : règle de la main gauche (charge positive), inversée pour une charge négative.
- $\vec{v}$ quelconque : **hélice**, $v_{\parallel}$ constante, $r = \dfrac{mv_{\perp}}{qB}$, pas $p = v_{\parallel}T$.
- Applications : cyclotron (rayon croissant, période constante), spectromètre de masse (séparation des isotopes), déflexion des faisceaux.
