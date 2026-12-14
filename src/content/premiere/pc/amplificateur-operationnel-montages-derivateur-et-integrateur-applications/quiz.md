---
titre: "Quiz — P9. Amplificateur opérationnel : montages dérivateur et intégrateur ; applications"
demo: false
---

## Question

Que dit la règle des potentiels pour un amplificateur opérationnel en boucle fermée et non saturé ?

- [x] $V_+ = V_-$, car le gain en boucle ouverte est très grand et la contre-réaction annule la différence
- [ ] $V_+ - V_- = $ la tension d’alimentation
- [ ] $V_+ = 0$ et $V_- = +E$
- [ ] $V_S = V_+ + V_-$

> Pour un op-amp **idéal** en boucle fermée, le gain tend vers l’infini : la différence $V_+ - V_-$ doit être pratiquement nulle, donc $V_+ = V_-$. On combine cette règle avec $I_+ = I_- = 0$ pour résoudre le montage.

## Question

Quel est le gain d’un montage inverseur avec $R_1 = 5\ \mathrm{k\Omega}$ et $R_2 = 50\ \mathrm{k\Omega}$ ?

- [x] $-10$
- [ ] $+10$
- [ ] $-0{,}1$
- [ ] $+0{,}1$

> Le gain de l’**inverseur** vaut $A_v = -R_2/R_1 = -50/5 = -10$ : le signe **négatif** traduit l’inversion de phase ($180\degree$). Le non inverseur donnerait $1 + R_2/R_1 = +11$.

## Question

Un amplificateur non inverseur ($R_1 = 10\ \mathrm{k\Omega}$, $R_2 = 90\ \mathrm{k\Omega}$) reçoit $V_e = 0{,}3\ \mathrm{V}$. Alimenté en $\pm 10\ \mathrm{V}$, quel est le régime ?

- [x] Linéaire : $A_v = 10$ donc $V_S = 3\ \mathrm{V}$, bien entre $-10$ et $+10\ \mathrm{V}$
- [ ] Saturé : la sortie vaut $+10\ \mathrm{V}$
- [ ] Linéaire : $A_v = 90$
- [ ] Saturé : tout gain $> 1$ sature

> $A_v = 1 + R_2/R_1 = 1 + 90/10 = 10$ (sans unité) ; $V_S = 10 \times 0{,}3 = 3\ \mathrm{V}$. Comme $|3| < 10\ \mathrm{V}$, la sortie reste dans les alimentations : régime **linéaire**. La saturation ne dépend que de la sortie, pas du gain seul.

## Question

Quel montage permet d’obtenir une sortie proportionnelle à la dérivée du signal d’entrée ?

- [ ] L’intégrateur : un condensateur en contre-réaction
- [x] Le dérivateur : un condensateur en entrée, avec $V_S = -R_2 C\, dV_e/dt$
- [ ] Le non inverseur : $A_v = 1 + R_2/R_1$
- [ ] Le montage suiveur : $A_v = 1$ sans réaction

> Le **dérivateur** place le condensateur en **entrée** : la sortie est $V_S = -R_2C\,dV_e/dt$, proportionnelle à la variation rapide du signal. L’intégrateur (C en contre-réaction) donne au contraire l’intégrale, c’est-à-dire l’aire sous la courbe.

## Question

Que valent les courants d'entrée d'un amplificateur opérationnel idéal ?

- [ ] Ils sont égaux au courant de sortie
- [x] $I_+ = I_- = 0$
- [ ] $I_+ = -I_-$, non nuls
- [ ] Ils dépendent de la tension d'alimentation

> L'impédance d'entrée de l'AO idéal est infinie.

## Question

L'AO est alimenté en $\pm 15\ \mathrm{V}$. Que vaut $V_S$ en saturation positive ?

- [ ] $0\ \mathrm{V}$
- [x] $+15\ \mathrm{V}$
- [ ] $+30\ \mathrm{V}$
- [ ] $-15\ \mathrm{V}$

> En saturation, la sortie est bloquée à $\pm E$.

## Question

Quel est le gain d'un montage non inverseur avec $R_1 = 10\ \mathrm{k\Omega}$ et $R_2 = 40\ \mathrm{k\Omega}$ ?

- [ ] $4$
- [x] $5$
- [ ] $-4$
- [ ] $0{,}25$

> $A_v = 1 + \dfrac{R_2}{R_1} = 1 + 4 = 5$.

## Question

Montage inverseur : $R_1 = 2\ \mathrm{k\Omega}$, $R_2 = 10\ \mathrm{k\Omega}$, $V_e = 0{,}5\ \mathrm{V}$. Que vaut $V_S$ (alimentation $\pm 15\ \mathrm{V}$) ?

- [ ] $+2{,}5\ \mathrm{V}$
- [x] $-2{,}5\ \mathrm{V}$
- [ ] $-0{,}1\ \mathrm{V}$
- [ ] $-15\ \mathrm{V}$

> $V_S = -\dfrac{R_2}{R_1} V_e = -5 \times 0{,}5 = -2{,}5\ \mathrm{V}$, dans le domaine linéaire.

## Question

Un inverseur de gain $-10$ reçoit $V_e = 2\ \mathrm{V}$ ; l'AO est alimenté en $\pm 15\ \mathrm{V}$. Que vaut $V_S$ ?

- [ ] $-20\ \mathrm{V}$
- [x] $-15\ \mathrm{V}$ (saturation)
- [ ] $+20\ \mathrm{V}$
- [ ] $-5\ \mathrm{V}$

> Le calcul donne $-20\ \mathrm{V}$, impossible : la sortie sature à $-E$.

## Question

Dans un montage intégrateur, où se trouve le condensateur ?

- [ ] À l'entrée, en série avec $E_-$
- [x] Dans la boucle de contre-réaction, entre la sortie et $E_-$
- [ ] Entre $E_+$ et la masse
- [ ] En sortie, vers la masse

> Le dérivateur, lui, a le condensateur à l'entrée.

## Question

On applique une tension triangulaire à l'entrée d'un dérivateur. Quelle forme a la tension de sortie ?

- [ ] Triangulaire
- [x] Rectangulaire (créneaux)
- [ ] Sinusoïdale
- [ ] Continue nulle

> La dérivée d'une fonction affine par morceaux est constante par morceaux.

## Question

On applique une tension en créneaux à l'entrée d'un intégrateur. Quelle forme a la tension de sortie ?

- [ ] En créneaux
- [x] Triangulaire
- [ ] Nulle
- [ ] En impulsions

> L'intégrale d'une constante est une fonction affine du temps.

## Question

Que vaut la constante de temps $\tau = RC$ pour $R = 10\ \mathrm{k\Omega}$ et $C = 1\ \mathrm{\mu F}$ ?

- [ ] $10\ \mathrm{s}$
- [x] $10\ \mathrm{ms}$
- [ ] $1\ \mathrm{ms}$
- [ ] $0{,}1\ \mathrm{s}$

> $\tau = 10^{4} \times 10^{-6} = 10^{-2}\ \mathrm{s}$.

## Question

Que vaut le gain d'un montage suiveur ?

- [ ] $0$
- [x] $1$
- [ ] $-1$
- [ ] Infini

> C'est un non inverseur avec $R_2 = 0$ : $V_S = V_e$.

## Question

Que traduit le signe « − » du gain d'un montage inverseur ?

- [ ] Une perte d'énergie
- [x] La tension de sortie est de signe opposé à la tension d'entrée
- [ ] Un gain inférieur à 1
- [ ] La saturation de l'AO

> En régime sinusoïdal, $V_S$ et $V_e$ sont en opposition de phase.

## Question

Un dérivateur ($R_2 C = 1\ \mathrm{ms}$) reçoit une rampe qui croît de $100\ \mathrm{V \cdot s^{-1}}$. Que vaut $V_S$ ?

- [ ] $+0{,}1\ \mathrm{V}$
- [x] $-0{,}1\ \mathrm{V}$
- [ ] $-100\ \mathrm{V}$
- [ ] $0\ \mathrm{V}$

> $V_S = -R_2 C \dfrac{dV_e}{dt} = -10^{-3} \times 100 = -0{,}1\ \mathrm{V}$.
