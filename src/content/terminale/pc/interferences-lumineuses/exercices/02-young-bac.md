---
titre: Sujet type BAC — Expérience de Young : mesures et conditions d’interférence
difficulte: 3
type: bac
indices:
  - Convertis systématiquement en unités SI avant tout calcul.
  - Pour l’ordre d’une frange, utilise la condition $\delta = p\lambda$.
  - Explique toujours l’influence d’un paramètre sur $e$ avec la relation de proportionnalité.
---

## Énoncé

On donne : $\lambda = 500$ nm (vert), $1\ \text{nm} = 10^{-9}$ m.

L’expérience de Young est réalisée avec un laser vert. L’écartement des fentes est $a = 0{,}25$ mm et la distance fentes-écran est $D = 3{,}0$ m.

**Partie A — Figure interférentielle (5 points)**

1. Calculer l’interfrange $e$ de la figure. **(2 pts)**
2. Déterminer la position de la frange claire d’ordre $p = 4$ par rapport au centre. **(1 pt)**
3. Un point M de l’écran se trouve à 12 mm du centre. De quel ordre est la frange claire qui passe par M ? **(1 pt)**
4. Calculer la différence de marche en ce point. **(1 pt)**

**Partie B — Conditions d’interférence (4 points)**

5. Écrire les conditions de renforcement et d’extinction en fonction de la différence de marche. **(2 pts)**
6. Calculer l’angle $\theta$ sous lequel on voit, depuis le milieu des fentes, la frange brillante d’ordre 1 (petit angle autorisé). **(1 pt)**
7. Que devient l’interfrange si l’on double la distance $D$ ? Justifier. **(1 pt)**

**Partie C — Analyse critique (3 points)**

8. L’expérience est réalisée avec une lampe blanche à la place du laser. Décrire l’aspect de la figure obtenue et justifier. **(2 pts)**
9. Pourquoi faut-il une source monochromatique et cohérente ? **(1 pt)**

## Solution

**Partie A**

**1.** Conversions : $\lambda = 5{,}0 \times 10^{-7}$ m, $a = 2{,}5 \times 10^{-4}$ m, $D = 3{,}0$ m.
$$
e = \frac{\lambda D}{a} = \frac{5{,}0 \times 10^{-7} \times 3{,}0}{2{,}5 \times 10^{-4}} = \frac{15 \times 10^{-7}}{2{,}5 \times 10^{-4}} = 6{,}0 \times 10^{-3}\ \text{m} = 6{,}0\ \text{mm}
$$

**2.** Les franges étant régulièrement espacées :
$$
x_4 = 4 \times e = 4 \times 6{,}0 = 24\ \text{mm}
$$

La frange d’ordre 4 est à **24 mm** du centre.

**3.** Pour le point à 12 mm :
$$
p = \frac{x}{e} = \frac{12}{6{,}0} = 2
$$

Le point M se situe sur la frange claire d’ordre **$p = 2$**.

**4.** Différence de marche en M :
$$
\delta = p\,\lambda = 2 \times 5{,}0 \times 10^{-7} = 1{,}0 \times 10^{-6}\ \text{m} = 1{,}0\ \mu\text{m}
$$

**Partie B**

**5.** 
- Renforcement (frange brillante) : $\delta = \dfrac{ax}{D} = p\,\lambda$, avec $p$ entier relatif ;
- Extinction (frange obscure) : $\delta = \dfrac{ax}{D} = (2p+1)\dfrac{\lambda}{2}$.

**6.** Pour $p = 1$, $\delta = a\sin\theta = \lambda$ ; avec le petit angle ($\sin\theta \approx \theta$) :
$$
\theta \approx \frac{\lambda}{a} = \frac{5{,}0 \times 10^{-7}}{2{,}5 \times 10^{-4}} = 2{,}0 \times 10^{-3}\ \text{rad}
$$

Soit $\theta \approx 0{,}002$ rad (environ $0{,}11°$) : l’angle est bien petit, l’approximation est valide. On vérifie : $\tan\theta \approx x_1/D = 6{,}0 \times 10^{-3}/3{,}0 = 2{,}0 \times 10^{-3}$.

**7.** $e = \lambda D/a$ est proportionnelle à $D$ : si l’on double la distance, l’interfrange est **doublée** ($e' = 12$ mm), les franges s’écartent et la figure s’étale sur l’écran.

**Partie C**

**8.** Avec une lampe blanche, chaque longueur d’onde produit sa propre figure d’interfrange ($e \propto \lambda$). Au centre ($\delta = 0$), toutes les longueurs d’onde se renforcent : la frange centrale reste **blanche**. À l’extérieur, les figures de couleur différente ne coïncident plus : on observe des franges **colorées**, le violet ($\lambda \approx 400$ nm, $e$ petit) étant plus proche du centre que le rouge ($\lambda \approx 700$ nm, $e$ grand).

**9.** Il faut une source **monochromatique** pour que toutes les franges aient la même interfrange (sinon les systèmes de franges des différentes couleurs se superposent et le contraste disparaît), et des sources **cohérentes** (même fréquence, déphasage constant) pour que le déphasage entre les deux ondes reste fixe dans le temps : avec deux sources indépendantes, les franges bougeraient en permanence et deviendraient invisibles.

:::methode Points clés
- Les conversions et $e = 6{,}0$ mm avec unité.
- Les positions $x_p = p\,e$ et l’ordre déduit par division.
- Les deux conditions d’interférence correctement distinguées.
- La dépendance $e \propto D$ explicitée.
- Description des franges colorées avec l’argument $\delta = 0$ au centre, et le mot « cohérence ».
:::
