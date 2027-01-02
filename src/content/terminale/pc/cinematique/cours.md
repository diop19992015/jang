---
titre: Cinématique du point matériel
accroche: Vecteurs position, vitesse et accélération ; mouvements rectilignes uniformes et uniformément variés ; chute libre.
series: S1, S2, S3, S4, S5, STIDD
ordre: 1
duree: 45
coefficient: 3
demo: false
objectifs:
  - Définir et utiliser les vecteurs position, vitesse et accélération.
  - Distinguer mouvement rectiligne uniforme et mouvement rectiligne uniformément varié.
  - Établir et exploiter les équations horaires du mouvement.
  - Étudier la chute libre d'un corps sans frottement.
prerequis:
  - Vecteurs et repérage dans un plan.
  - Dérivation des fonctions (dérivée d'un polynôme).
  - Unités du Système international.
---

:::remarque Objectif du chapitre
La cinématique décrit le mouvement d'un point **sans chercher ses causes** (les forces relèvent de la dynamique). On définit les vecteurs position, vitesse et accélération, puis on étudie les mouvements usuels : rectiligne uniforme, rectiligne uniformément varié, rectiligne sinusoïdal et circulaire.
:::

## Référentiel et repère

Un mouvement n'a de sens que par rapport à un **référentiel**. Un référentiel est un solide de référence auquel on associe un repère d'espace et une horloge. Au laboratoire, on utilise le **référentiel terrestre** (supposé galiléen pour les mouvements de courte durée).

Dans le cas général, on utilise un repère $(O\,;\vec{i},\vec{j},\vec{k})$ : $\vec{OM} = x\,\vec{i} + y\,\vec{j} + z\,\vec{k}$. L'ensemble des positions successives du point est sa **trajectoire**. Pour un mouvement rectiligne, un seul axe $(O\,;\vec{i})$ suffit, avec une origine des temps $t=0$.

## Vecteur position

La position du point mobile $M$ à l'instant $t$ est repérée par son abscisse $x(t)$ sur l'axe. Le vecteur position s'écrit :

$$
\vec{OM}(t) = x(t)\,\vec{i}
$$

La fonction $t \mapsto x(t)$ est l'**équation horaire** du mouvement. Elle contient toute l'information sur la position du mobile à chaque instant.

:::remarque Attention aux unités
Dans le Système international, $x$ s'exprime en mètres (m) et $t$ en secondes (s). Une vitesse s'exprime donc en mètres par seconde (m·s⁻¹) et une accélération en mètres par seconde au carré (m·s⁻²). Une vitesse en km·h⁻¹ se convertit en divisant par $3{,}6$ : $90$ km·h⁻¹ $= 25$ m·s⁻¹.
:::

## Vecteur vitesse

:::formule Vitesse instantanée
Le vecteur vitesse est la dérivée du vecteur position par rapport au temps :
$$
\vec{v}(t) = \frac{d\vec{OM}}{dt} = \frac{dx}{dt}(t)\,\vec{i} = v_x(t)\,\vec{i}
$$

La **vitesse instantanée** est la norme du vecteur vitesse : $v(t) = |v_x(t)|$.

Dans le cas général, $\vec{v} = \dot{x}\,\vec{i} + \dot{y}\,\vec{j} + \dot{z}\,\vec{k}$ : le vecteur vitesse est **tangent à la trajectoire** et orienté dans le sens du mouvement.
:::

La vitesse moyenne entre deux instants $t_1$ et $t_2$ est :
$$
v_{\text{moy}} = \frac{x(t_2)-x(t_1)}{t_2-t_1}.
$$

:::erreur Vitesse moyenne et vitesse instantanée
La vitesse moyenne ne renseigne pas sur les variations de vitesse pendant l'intervalle. Un mobile qui fait un aller-retour revient à son point de départ : la formule donne une vitesse moyenne nulle alors qu'il a parcouru une distance non nulle. La vitesse instantanée est une dérivée, donc une notion locale ; en pratique, on l'estime par la vitesse moyenne sur un intervalle très court encadrant l'instant.
:::

## Vecteur accélération

:::formule Accélération instantanée
Le vecteur accélération est la dérivée du vecteur vitesse :
$$
\vec{a}(t) = \frac{d\vec{v}}{dt} = \frac{d^2x}{dt^2}(t)\,\vec{i} = a_x(t)\,\vec{i}
$$
:::

L'accélération mesure la façon dont la vitesse change. Pour un mouvement rectiligne, elle peut être :
- **nulle** : le vecteur vitesse est constant ;
- **de même sens** que la vitesse : le mouvement est accéléré ($\vec{a}\cdot\vec{v} > 0$) ;
- **de sens opposé** à la vitesse : le mouvement est retardé ($\vec{a}\cdot\vec{v} < 0$).

:::formule Repère de Frenet (mouvement curviligne)
On associe au point $M$ un vecteur unitaire $\vec{u}_t$ tangent à la trajectoire (sens du mouvement) et un vecteur unitaire $\vec{u}_n$ normal, dirigé vers le centre de courbure. Alors :
$$
\vec{v} = v\,\vec{u}_t \qquad \vec{a} = \frac{dv}{dt}\,\vec{u}_t + \frac{v^2}{\rho}\,\vec{u}_n
$$
- $a_t = \dfrac{dv}{dt}$ : **accélération tangentielle**, liée à la variation de la valeur de la vitesse ;
- $a_n = \dfrac{v^2}{\rho}$ : **accélération normale**, liée au changement de direction ($\rho$ : rayon de courbure).
:::

:::exemple Lecture d'un enregistrement
Un mobile se déplace sur un axe. Son équation horaire est $x(t)=2t^2+3t+1$ (en mètres, avec $t$ en secondes).

- Vitesse : $v_x(t)=4t+3$, donc $v(t)=4t+3 \geq 0$ pour $t\geq 0$.
- Accélération : $a_x(t)=4$, constante positive.

Le mouvement est donc rectiligne **uniformément accéléré** dans le sens des $x$ croissants. À $t=0$ : $x=1$ m et $v=3$ m·s⁻¹.
:::

## Mouvement rectiligne uniforme (MRU)

Un mouvement rectiligne est **uniforme** lorsque la vitesse est constante. Alors l'accélération est nulle.

:::formule Équations du MRU
Si $v_x(t)=v_0$ (constante) et $x(0)=x_0$ :
$$
x(t) = v_0\,t + x_0
$$
$$
v(t) = v_0 \quad \text{et} \quad a(t)=0
$$
:::

La courbe $x(t)$ est une droite dont la pente est la vitesse. Dans un graphique $v(t)$, la vitesse est une droite horizontale. De façon générale, l'**aire** algébrique sous la courbe $v_x(t)$ entre $t_1$ et $t_2$ est égale au déplacement $x(t_2) - x(t_1)$.

## Mouvement rectiligne uniformément varié (MRUV)

Un mouvement rectiligne est **uniformément varié** lorsque l'accélération est constante et non nulle. Il est **uniformément accéléré** si $a_x$ et $v_x$ ont le même signe ($a_x v_x > 0$), **uniformément retardé** sinon ($a_x v_x < 0$). Un même mouvement peut être retardé puis accéléré, si le mobile s'arrête et repart en sens inverse.

:::formule Équations du MRUV
Si $a_x(t)=a$ (constante), avec $x(0)=x_0$ et $v_x(0)=v_0$ :
$$
a_x(t) = a
$$
$$
v_x(t) = a\,t + v_0
$$
$$
x(t) = \frac{1}{2}a\,t^2 + v_0\,t + x_0
$$
:::

:::formule Relation indépendante du temps
En éliminant $t$ entre les deux équations, on obtient :
$$
v_x^2 - v_0^2 = 2a\,(x-x_0)
$$
Cette relation est très utile lorsqu'on ne connaît pas la durée du mouvement.
:::

:::formule Enregistrement et accélération constante
Sur un enregistrement à intervalles de temps égaux $\tau$, la vitesse en un point $M_i$ s'estime par $v_i \approx \dfrac{M_{i-1}M_{i+1}}{2\tau}$. Le mouvement est uniformément varié si la différence entre deux distances successives est constante : $M_iM_{i+1} - M_{i-1}M_i = a\,\tau^2$.
:::

:::methode Résoudre un exercice de cinématique
1. Choisir un référentiel, un axe et une origine des temps ; préciser le sens positif.
2. Écrire les conditions initiales $x(0)$ et $v(0)$ avec leurs signes.
3. Identifier la nature du mouvement : $a=0$ (MRU) ou $a=$ constante (MRUV).
4. Appliquer les équations horaires ou la relation $v^2-v_0^2=2a(x-x_0)$.
5. Vérifier l'homogénéité des unités et le signe des résultats.
:::

## Chute libre

Un corps est en **chute libre** lorsqu'il n'est soumis qu'à son poids (frottements négligés). Son accélération est alors égale au champ de pesanteur $\vec{g}$.

À la surface de la Terre, $g \approx 9{,}8$ m·s⁻² (on prend $10$ m·s⁻² si l'énoncé l'indique).

:::formule Chute verticale sans vitesse initiale
Avec un axe orienté vers le bas, origine au point de départ :
$$
a = g, \qquad v(t) = g\,t, \qquad z(t) = \frac{1}{2}g\,t^2
$$
La durée de chute depuis une hauteur $h$ est $t=\sqrt{\dfrac{2h}{g}}$ et la vitesse d'arrivée vaut $v=\sqrt{2gh}$.
:::

:::exemple Chute depuis 20 m
Un objet est lâché sans vitesse initiale d'une hauteur $h=20$ m. On prend $g=10$ m·s⁻².

Durée de chute : $t=\sqrt{\dfrac{2\times 20}{10}}=\sqrt{4}=2$ s.
Vitesse au sol : $v=\sqrt{2\times 10\times 20}=\sqrt{400}=20$ m·s⁻¹, soit $72$ km·h⁻¹.
:::

:::remarque Masse et chute libre
Dans le vide (ou en négligeant les frottements), tous les corps tombent avec la même accélération, quelle que soit leur masse. Galilée l'a affirmé au XVIIᵉ siècle ; l'expérience du tube où l'on a fait le vide (tube de Newton) le montre : une plume et une bille lâchées ensemble arrivent en même temps au fond.
:::

## Mouvement rectiligne sinusoïdal

:::formule Équation horaire
Un point se déplace sur un segment selon
$$
x(t) = X_m\cos(\omega t + \varphi)
$$
- $X_m$ : amplitude (m) ; $\omega$ : pulsation (rad·s⁻¹) ; $\varphi$ : phase à l'origine (rad) ;
- période $T = \dfrac{2\pi}{\omega}$, fréquence $N = \dfrac{1}{T}$.

En dérivant : $v_x = -X_m\,\omega\sin(\omega t + \varphi)$ et $a_x = -X_m\,\omega^2\cos(\omega t + \varphi)$, soit
$$
\boxed{a_x = -\omega^2\,x} \qquad \text{ou} \qquad \ddot{x} + \omega^2 x = 0.
$$
La vitesse est maximale ($X_m\omega$) au centre du segment et nulle aux extrémités.
:::

## Mouvement circulaire

Lorsqu'un point décrit un cercle de rayon $R$ à vitesse constante $v$, on parle de **mouvement circulaire uniforme**. La vitesse change de direction à chaque instant, donc l'accélération n'est pas nulle : elle est centripète. Sa position peut être repérée par l'abscisse angulaire $\theta(t)$, avec l'abscisse curviligne $s = R\,\theta$.

:::formule Grandeurs du mouvement circulaire
Période $T$ (durée d'un tour), fréquence $f=\dfrac{1}{T}$, vitesse angulaire $\omega=\dfrac{2\pi}{T}$ et vitesse linéaire $v=R\,\omega$.

L'accélération est centripète, dirigée vers le centre, de norme :
$$
a = \frac{v^2}{R} = R\,\omega^2
$$
:::

:::formule Mouvement circulaire uniformément varié
Si l'accélération angulaire $\ddot{\theta}$ est constante : $\dot{\theta} = \ddot{\theta}\,t + \dot{\theta}_0$ et $\theta = \frac{1}{2}\ddot{\theta}\,t^2 + \dot{\theta}_0\,t + \theta_0$. L'accélération a alors une composante tangentielle $a_t = R\,\ddot{\theta}$ et une composante normale $a_n = R\,\dot{\theta}^2$.
:::

## Ce qu'il faut retenir

- Le vecteur vitesse est la dérivée du vecteur position, l'accélération la dérivée du vecteur vitesse.
- MRU : $a=0$, $x(t)=v_0t+x_0$.
- MRUV : $a$ constant, $v(t)=at+v_0$ et $x(t)=\frac12at^2+v_0t+x_0$ ; relation $v^2-v_0^2=2a(x-x_0)$.
- Chute libre : $a=g$, $v=gt$, $z=\frac12gt^2$ (sans vitesse initiale, axe vers le bas).
- Repère de Frenet : $a_t = dv/dt$, $a_n = v^2/\rho$ ; mouvement circulaire uniforme : $a = v^2/R$, centripète.
- Mouvement rectiligne sinusoïdal : $x = X_m\cos(\omega t + \varphi)$ et $a_x = -\omega^2 x$.
- Toujours préciser le référentiel, l'axe et le sens positif avant de calculer.
