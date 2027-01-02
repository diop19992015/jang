---
titre: Champ d’un solénoïde et force sur un fil
difficulte: 1
type: entrainement
indices:
  - Convertis d’abord la longueur en mètres pour calculer $n = N/L$.
  - Utilise $B = \mu_0 n I$ pour le solénoïde.
  - Pour la force, vérifie que le fil est perpendiculaire au champ.
---

## Énoncé

On donne $\mu_0 = 4\pi \times 10^{-7}$ T·m·A$^{-1} \approx 1{,}26 \times 10^{-6}$ T·m·A$^{-1}$.

**Partie A**

Un solénoïde comporte $N = 600$ spires enroulées sur une longueur $L = 30$ cm. Il est parcouru par un courant $I = 5$ A.

1. Calculer le nombre de spires par unité de longueur $n$.
2. Calculer l’intensité du champ magnétique à l’intérieur du solénoïde.
3. Donner le sens de $\vec{B}$ à l’intérieur si le courant parcourt les spires dans le sens des aiguilles d’une montre vues de face.

**Partie B**

Un fil droit de longueur $L = 15$ cm, perpendiculaire à un champ magnétique uniforme $B = 0{,}20$ T, est parcouru par un courant $I = 3{,}0$ A.

4. Calculer l’intensité de la force de Laplace exercée sur le fil.
5. Que devient cette force si le fil est placé parallèlement au champ ?

## Solution

**Partie A**

**1. Nombre de spires par unité de longueur.**

On convertit d’abord : $L = 30$ cm $= 0{,}30$ m.

$$
n = \frac{N}{L} = \frac{600}{0{,}30} = 2\,000 \ \text{spires·m}^{-1}
$$

**2. Champ à l’intérieur.**

$$
B = \mu_0\,n\,I = 4\pi \times 10^{-7} \times 2\,000 \times 5
$$
$$
B = 1{,}26 \times 10^{-6} \times 10^{4} = 1{,}26 \times 10^{-2} \ \text{T} \approx 13 \ \text{mT}
$$

Le champ intérieur est uniforme, d’intensité **13 mT** (environ 250 fois le champ magnétique terrestre).

**3. Sens de $\vec{B}$**

On applique la règle de la main droite : les doigts s’enroulent dans le sens du courant dans les spires (sens des aiguilles d’une montre vu de face), le pouce donne le sens de $\vec{B}$ à l’intérieur. Le pouce pointe alors **vers l’arrière** : à l’intérieur du solénoïde, $\vec{B}$ est dirigé selon l’axe, **en s’éloignant de l’observateur**. La face vue par l’observateur est une **face sud** (les lignes de champ y entrent).

**Partie B**

**4. Force de Laplace.**

Le fil est perpendiculaire au champ ($\theta = 90°$, $\sin\theta = 1$) :
$$
F = B\,I\,L = 0{,}20 \times 3{,}0 \times 0{,}15 = 9{,}0 \times 10^{-2} \ \text{N}
$$

La force vaut **0,090 N**.

**5. Cas du fil parallèle.**

Si le fil est parallèle au champ, $\theta = 0°$ donc $\sin\theta = 0$ :
$$
F = BIL\sin 0° = 0 \ \text{N}.
$$

La force est **nulle** : un conducteur dirigé le long des lignes de champ ne subit aucune force magnétique.

:::remarque Ordre de grandeur
Une force de 0,090 N sur 15 cm de fil paraît faible, mais dans un moteur, le bobinage comporte de nombreuses spires : les forces s’additionnent et deviennent suffisantes pour entraîner la machine.
:::
