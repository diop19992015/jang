---
titre: Quiz — P7. Amplificateur opérationnel : amplification d’une tension
demo: false
---

## Question

Dans un montage inverseur, $R_1 = 10\ \mathrm{k\Omega}$ et $R_f = 50\ \mathrm{k\Omega}$. Quel est le gain ?

- [ ] $G = +5$
- [ ] $G = 1 + \dfrac{50}{10} = 6$
- [x] $G = -\dfrac{R_f}{R_1} = -5$
- [ ] $G = \dfrac{10}{50} = 0{,}2$

> Dans le montage **inverseur**, $G = -R_f/R_1 = -50/10 = -5$. Le signe **négatif** traduit l’inversion de phase. $1 + R_f/R_1$ est la formule du montage **non inverseur**, et le rapport est toujours $R_f/R_1$ (rétroaction sur le numérateur).

## Question

Un montage non inverseur a $R_1 = 10\ \mathrm{k\Omega}$, $R_f = 90\ \mathrm{k\Omega}$ et $U_e = 0{,}2\ \mathrm{V}$. Que vaut $U_s$ ?

- [ ] $0{,}02\ \mathrm{V}$
- [ ] $-1{,}8\ \mathrm{V}$
- [x] $G = 1 + 90/10 = 10$, donc $U_s = 2\ \mathrm{V}$
- [ ] $18\ \mathrm{V}$

> Gain non inverseur : $G = 1 + R_f/R_1 = 10$ (sans unité), donc $U_s = G \cdot U_e = 10 \times 0{,}2 = 2\ \mathrm{V}$. La sortie est en phase avec l’entrée.

## Question

Un op-amp alimenté en $\pm 12\ \mathrm{V}$ amplifie $U_e = 1\ \mathrm{V}$ avec $G = 50$. Que se passe-t-il ?

- [ ] La sortie vaut $50\ \mathrm{V}$
- [x] L’op-amp sature : la sortie vaut $+12\ \mathrm{V}$ (valeur limitée par l’alimentation)
- [ ] La sortie vaut $0\ \mathrm{V}$
- [ ] Le gain devient automatiquement 12

> Théoriquement $U_s = 50 \times 1 = 50\ \mathrm{V}$, mais l’alimentation limite la sortie à $+12\ \mathrm{V}$ : l’op-amp **sature** et le signal est coupé. Il faut vérifier $|G \cdot U_e| \le V_{\text{alim}}$ après chaque calcul.

## Question

À quoi sert le montage suiveur ?

- [ ] À inverser le signal
- [x] À reproduire la tension d’entrée ($U_s = U_e$) tout en délivrant plus de courant : c’est un isolement
- [ ] À multiplier la tension par 100
- [ ] À supprimer l’alimentation de l’op-amp

> Le suiveur a un gain $G = 1$ : $U_s = U_e$. Il ne change pas la tension mais « renforce » le courant de sortie : il sert d’**étage d’isolement** entre un capteur fragile et un récepteur qui demande du courant.

## Question

Combien vaut l'intensité du courant qui entre dans les bornes $+$ et $-$ d'un amplificateur opérationnel idéal ?

- [x] $0\ \mathrm{A}$
- [ ] $1\ \mathrm{A}$
- [ ] Elle est infinie.
- [ ] Elle est égale au courant de sortie.

> Hypothèse A de l'AO idéal : $I_+ = I_- = 0\ \mathrm{A}$.

## Question

En fonctionnement linéaire (rétroaction négative), quelle relation existe entre $U_+$ et $U_-$ ?

- [ ] $U_+ = 2U_-$
- [x] $U_+ = U_-$
- [ ] $U_+ = -U_-$
- [ ] $U_+ + U_- = 0$

> C'est l'hypothèse B : la tension différentielle d'entrée est nulle.

## Question

Quel est le gain d'un montage suiveur ?

- [ ] $0$
- [x] $1$
- [ ] $-1$
- [ ] Il est infini.

> $U_s = U_e$ : le suiveur recopie la tension d'entrée.

## Question

Dans un montage inverseur, la tension de sortie est :

- [ ] en phase avec la tension d'entrée
- [x] en opposition de phase avec la tension d'entrée
- [ ] toujours nulle
- [ ] toujours égale à la tension d'alimentation

> Le gain $G = -\dfrac{R_f}{R_1}$ est négatif : le signe de la tension est inversé.

## Question

Un montage inverseur a $R_1 = 10\ \mathrm{k\Omega}$ et $R_f = 100\ \mathrm{k\Omega}$. Pour $U_e = 0{,}3\ \mathrm{V}$, que vaut $U_s$ ?

- [ ] $3\ \mathrm{V}$
- [x] $-3\ \mathrm{V}$
- [ ] $-0{,}03\ \mathrm{V}$
- [ ] $3{,}3\ \mathrm{V}$

> $G = -10$, donc $U_s = -10 \times 0{,}3 = -3\ \mathrm{V}$.

## Question

Quel est le gain d'un montage non inverseur avec $R_1 = 20\ \mathrm{k\Omega}$ et $R_f = 60\ \mathrm{k\Omega}$ ?

- [ ] $3$
- [x] $4$
- [ ] $-3$
- [ ] $0{,}33$

> $G = 1 + \dfrac{R_f}{R_1} = 1 + 3 = 4$.

## Question

Le gain d'un montage non inverseur peut-il être inférieur à $1$ ?

- [ ] Oui, si $R_f$ est petite.
- [x] Non, car $G = 1 + \dfrac{R_f}{R_1} \geq 1$.
- [ ] Oui, toujours.
- [ ] Seulement s'il est saturé.

> Le rapport $\dfrac{R_f}{R_1}$ est positif : le gain vaut au moins $1$.

## Question

Que signifie « l'amplificateur est saturé » ?

- [ ] Il est en panne.
- [x] Sa tension de sortie est bloquée à la valeur de l'alimentation ($+V$ ou $-V$).
- [ ] Sa tension de sortie est nulle.
- [ ] Il consomme un courant infini.

> La sortie ne peut pas dépasser en valeur absolue la tension d'alimentation.

## Question

Un AO alimenté en $\pm 15\ \mathrm{V}$ est monté en non inverseur avec $G = 11$. Pour $U_e = 2\ \mathrm{V}$, que vaut $U_s$ ?

- [ ] $22\ \mathrm{V}$
- [x] $15\ \mathrm{V}$ (saturation)
- [ ] $13\ \mathrm{V}$
- [ ] $-15\ \mathrm{V}$

> $11 \times 2 = 22\ \mathrm{V} > 15\ \mathrm{V}$ : la sortie sature à $+15\ \mathrm{V}$.

## Question

Comment s'appelle la borne $-$ d'un amplificateur opérationnel ?

- [ ] Entrée non inverseuse
- [x] Entrée inverseuse
- [ ] Sortie
- [ ] Masse

> La borne $+$ est l'entrée non inverseuse ; la borne $-$, l'entrée inverseuse.

## Question

Un montage inverseur doit avoir un gain $G = -5$ avec $R_1 = 2\ \mathrm{k\Omega}$. Quelle valeur faut-il pour $R_f$ ?

- [ ] $2{,}5\ \mathrm{k\Omega}$
- [ ] $0{,}4\ \mathrm{k\Omega}$
- [x] $10\ \mathrm{k\Omega}$
- [ ] $7\ \mathrm{k\Omega}$

> $\dfrac{R_f}{R_1} = 5$, donc $R_f = 5 \times 2 = 10\ \mathrm{k\Omega}$.

## Question

Comment définit-on le gain en tension d'un montage amplificateur ?

- [ ] $G = U_e \times U_s$
- [x] $G = \dfrac{U_s}{U_e}$
- [ ] $G = \dfrac{U_e}{U_s}$
- [ ] $G = U_s - U_e$

> Le gain indique par combien la tension d'entrée est multipliée.
