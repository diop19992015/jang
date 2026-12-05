---
titre: "Quiz — P9. Amplificateur opérationnel : montages dérivateur et intégrateur ; applications"
demo: false
---

## Question

Que dit la règle des potentiels pour un amplificateur opérationnel en boucle fermée et non saturé ?

- [ ] $V_+ - V_- = $ la tension d’alimentation
- [x] $V_+ = V_-$, car le gain en boucle ouverte est très grand et la contre-réaction annule la différence
- [ ] $V_+ = 0$ et $V_- = +E$
- [ ] $V_S = V_+ + V_-$

> Pour un op-amp **idéal** en boucle fermée, le gain tend vers l’infini : la différence $V_+ - V_-$ doit être pratiquement nulle, donc $V_+ = V_-$. On combine cette règle avec $I_+ = I_- = 0$ pour résoudre le montage.

## Question

Quel est le gain d’un montage inverseur avec $R_1 = 5\\ \\mathrm{k\\Omega}$ et $R_2 = 50\\ \\mathrm{k\\Omega}$ ?

- [ ] $+10$
- [x] $-10$
- [ ] $-0{,}1$
- [ ] $+0{,}1$

> Le gain de l’**inverseur** vaut $A_v = -R_2/R_1 = -50/5 = -10$ : le signe **négatif** traduit l’inversion de phase ($180\\degree$). Le non inverseur donnerait $1 + R_2/R_1 = +11$.

## Question

Un amplificateur non inverseur ($R_1 = 10\\ \\mathrm{k\\Omega}$, $R_2 = 90\\ \\mathrm{k\\Omega}$) reçoit $V_e = 0{,}3\\ \\mathrm{V}$. Alimenté en $\\pm 10\\ \\mathrm{V}$, quel est le régime ?

- [x] Linéaire : $A_v = 10$ donc $V_S = 3\\ \\mathrm{V}$, bien entre $-10$ et $+10\\ \\mathrm{V}$
- [ ] Saturé : la sortie vaut $+10\\ \\mathrm{V}$
- [ ] Linéaire : $A_v = 90$
- [ ] Saturé : tout gain $> 1$ sature

> $A_v = 1 + R_2/R_1 = 1 + 90/10 = 10$ (sans unité) ; $V_S = 10 \\times 0{,}3 = 3\\ \\mathrm{V}$. Comme $|3| < 10\\ \\mathrm{V}$, la sortie reste dans les alimentations : régime **linéaire**. La saturation ne dépend que de la sortie, pas du gain seul.

## Question

Quel montage permet d’obtenir une sortie proportionnelle à la dérivée du signal d’entrée ?

- [x] Le dérivateur : un condensateur en entrée, avec $V_S = -R_2 C\\, dV_e/dt$
- [ ] L’intégrateur : un condensateur en contre-réaction
- [ ] Le non inverseur : $A_v = 1 + R_2/R_1$
- [ ] Le montage suiveur : $A_v = 1$ sans réaction

> Le **dérivateur** place le condensateur en **entrée** : la sortie est $V_S = -R_2C\\,dV_e/dt$, proportionnelle à la variation rapide du signal. L’intégrateur (C en contre-réaction) donne au contraire l’intégrale, c’est-à-dire l’aire sous la courbe.
