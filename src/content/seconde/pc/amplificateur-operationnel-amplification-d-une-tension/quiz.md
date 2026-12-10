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
