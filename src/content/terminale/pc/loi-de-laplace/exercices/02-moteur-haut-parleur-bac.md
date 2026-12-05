---
titre: Sujet type BAC — Moteur électrique et haut-parleur
difficulte: 3
type: bac
annee: 2023
indices:
  - Sépare bien les deux questions : couple du moteur, puis force du haut-parleur.
  - Pour le couple, vérifie que la bobine est perpendiculaire au champ.
  - Explique le collecteur et la relation $F \propto i(t)$ avec des phrases complètes.
---

## Énoncé

On considère deux appareils utilisant la loi de Laplace : un **moteur électrique à courant continu** et un **haut-parleur**.

Données : $B = 0{,}30$ T, $g = 9{,}81$ m·s$^{-2}$.

**Partie A — Moteur (5 points)**

Le moteur comporte une bobine de $N = 100$ spires, de forme carrée de côté $a = 4{,}0$ cm, parcourue par un courant $I = 1{,}5$ A, placée dans un champ magnétique uniforme perpendiculaire à son plan.

1. Calculer la surface de la bobine. **(0,5 pt)**
2. Calculer le couple qui s’exerce sur la bobine. **(1,5 pt)**
3. Indiquer ce qui se passe quand la bobine atteint la position alignée avec le champ, et expliquer le rôle du collecteur. **(1,5 pt)**
4. Le moteur tourne à 1 500 tr·min$^{-1}$ : calculer sa puissance mécanique. **(1,5 pt)**

**Partie B — Haut-parleur (4 points)**

La bobine mobile du haut-parleur comporte $N = 50$ spires de longueur totale $L_{\text{tot}} = 2{,}0$ m, placée dans un champ radial $B = 0{,}20$ T. Elle est parcourue par un courant variable $i(t) = 0{,}50\sin(2\pi \times 1\,000\,t)$ (A).

5. Justifier que la force ne comporte pas de facteur $\sin\theta$. **(1 pt)**
6. Calculer l’amplitude de la force exercée sur la bobine. **(1,5 pt)**
7. Expliquer en quatre phrases le fonctionnement complet du haut-parleur, de l’entrée du signal à la sortie du son. **(1,5 pt)**

## Solution

**Partie A**

**1.** La bobine est carrée de côté $a = 4{,}0$ cm $= 0{,}040$ m :
$$
S = a^{2} = (0{,}040)^{2} = 1{,}6 \times 10^{-3} \ \text{m}^{2}.
$$

**2.** Le plan de la bobine étant perpendiculaire au champ, le couple est maximal :
$$
\mathcal{C} = N B I S = 100 \times 0{,}30 \times 1{,}5 \times 1{,}6 \times 10^{-3}
$$
$$
\mathcal{C} = 100 \times 0{,}30 = 30; \quad 30 \times 1{,}5 = 45; \quad 45 \times 1{,}6 \times 10^{-3} = 7{,}2 \times 10^{-2} \ \text{N·m}.
$$

Le couple vaut **0,072 N·m**.

**3.** Quand la bobine est **alignée avec le champ**, le couple s’annule ($\sin\alpha = 0$) : c’est une position d’équilibre, et sans dispositif complémentaire la bobine s’arrêterait (ou rebondirait). Le **collecteur** (deux demi-bagues alimentées par des balais) inverse le courant dans la bobine au moment du passage par cette position : le couple reprend le même sens de rotation, et la bobine continue de tourner dans le même sens. C’est ce qui convertit le courant continu en rotation continue.

**4.** Conversion de la vitesse :
$$
\omega = \frac{2\pi n}{60} = \frac{2\pi \times 1\,500}{60} = 157 \ \text{rad·s}^{-1}
$$
$$
P = \mathcal{C}\,\omega = 7{,}2 \times 10^{-2} \times 157 = 11 \ \text{W}.
$$

La puissance mécanique développée est d’environ **11 W**.

**Partie B**

**5.** Dans un haut-parleur, le champ est **radial** : les lignes de champ sont perpendiculaires à la bobine mobile en tout point de celle-ci. L’angle entre conducteur et champ vaut donc $\theta = 90°$ en permanence, $\sin\theta = 1$ : la force $F = BIL\sin\theta$ se réduit à $F = BIL$, sans facteur angulaire. Le sens de la force, lui, reste le même grâce à la géométrie du circuit magnétique.

**6.** Longueur totale des conducteurs : $L_{\text{tot}} = 2{,}0$ m, courant maximal $i_{\max} = 0{,}50$ A :
$$
F_{\max} = B\,L_{\text{tot}}\,i_{\max} = 0{,}20 \times 2{,}0 \times 0{,}50 = 0{,}20 \ \text{N}.
$$

L’amplitude de la force est de **0,20 N**, et elle varie sinusoidalement à 1 000 Hz.

**7.** Le signal électrique (courant variable) parcourt la bobine mobile placée dans le champ radial de l’aimant permanent. La force de Laplace $F(t) = BLi(t)$, toujours perpendiculaire à la bobine, est **proportionnelle au courant** : elle suit donc exactement les variations du signal. La bobine entraîne la membrane qui vibre, comprimant puis dilatant l’air : une onde sonore se propage, dont la fréquence et l’amplitude reproduisent le signal électrique d’entrée. Le courant négatif inverse la force et le sens de déplacement, ce qui permet de restituer les deux phases de la vibration du son.

:::methode Ce que le correcteur attend
- $S$ en m², couple en N·m avec le calcul détaillé.
- Explication du couple nul aligné + rôle du collecteur (deux idées distinctes).
- $P = \mathcal{C}\omega$ avec la conversion de tr·min$^{-1}$ en rad·s$^{-1}$.
- Pour le haut-parleur : justification du champ radial, amplitude chiffrée, et chaîne signal → force → membrane → son.
:::
