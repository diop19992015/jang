---
titre: Sujet type BAC — Calcul dans ℝ
difficulte: 3
type: bac
annee: 2023
indices:
  - Élimine les dénominateurs en multipliant par le PPCM.
  - Développe les égalités remarquables avant de réduire.
  - Distingue les deux cas de la valeur absolue.
---

## Énoncé

**Partie A — Calcul algébrique**

Soit l’expression :

$$
E(x)=\left(\frac{x}{2}-2\right)^2-\frac{x^2-16}{4}
$$

1. Développer et réduire $E(x)$.
2. Factoriser $E(x)$ en sortant le facteur commun éventuel.

**Partie B — Équations et inéquations**

3. Résoudre sur $\mathbb{R}$ l’équation : $\dfrac{2x-1}{3}-\dfrac{x+4}{6}=1$.
4. Résoudre sur $\mathbb{R}$ l’équation : $\left|x-3\right|=7$.
5. Résoudre sur $\mathbb{R}$ l’inéquation : $|2x+1|\leq 5$.

**Partie C — Mise en situation**

Un marchand de Dakar achète un lot de cacao à $C(x)=400x+12000$ francs pour $x$ kilogrammes, et le revend à $V(x)=650x$ francs.

6. Déterminer le nombre de kilogrammes à vendre pour couvrir exactement ses dépenses (condition $V(x)=C(x)$), et conclure.
7. Calculer le bénéfice réalisé pour $x=80$ kg.

## Solution

**Partie A**

**1.** On développe :

$$
\left(\frac{x}{2}-2\right)^2=\frac{x^2}{4}-2\cdot\frac{x}{2}\cdot 2+4=\frac{x^2}{4}-2x+4
$$

et

$$
\frac{x^2-16}{4}=\frac{x^2}{4}-4.
$$

Donc

$$
E(x)=\frac{x^2}{4}-2x+4-\frac{x^2}{4}+4=-2x+8.
$$

**2.** $E(x)=-2x+8=-2(x-4)$, le facteur commun est $-2$.

**Partie B**

**3.** Le PPCM des dénominateurs est $6$ :

$$
\frac{2(2x-1)}{6}-\frac{x+4}{6}=\frac{6}{6}
$$

$$
4x-2-x-4=6 \iff 3x-6=6 \iff 3x=12 \iff x=4.
$$

Vérification : $\dfrac{2\times4-1}{3}=\dfrac{7}{3}$ et $\dfrac{4+4}{6}=\dfrac{8}{6}=\dfrac{4}{3}$, or $\dfrac{7}{3}-\dfrac{4}{3}=1$.

**4.** $|x-3|=7$ donne deux cas :

$$
x-3=7 \iff x=10 \quad \text{ou} \quad x-3=-7 \iff x=-4.
$$

La solution est $\{-4\,;10\}$.

**5.** $|2x+1|\leq 5$ s’écrit :

$$
-5\leq 2x+1\leq 5 \iff -6\leq 2x\leq 4 \iff -3\leq x\leq 2.
$$

La solution est l’intervalle $[-3\,;2]$.

**Partie C**

**6.** On résout $V(x)=C(x)$ :

$$
650x=400x+12000 \iff 250x=12000 \iff x=\frac{12000}{250}=48.
$$

Il faut vendre **48 kg** pour couvrir exactement les dépenses (seuil de rentabilité).

**7.** Bénéfice :

$$
B(80)=V(80)-C(80)=650\times80-(400\times80+12000)=52000-44000=8000.
$$

Le bénéfice est de **8 000 FCFA** pour 80 kg vendus.

:::remarque Ce que le correcteur attend
- Les développements justifiés par les égalités remarquables.
- L’élimination des dénominateurs avec le PPCM.
- Le double cas de la valeur absolue et l’encadrement pour l’inéquation.
- Une conclusion rédigée avec l’unité (kg, FCFA).
:::
