# Révision express — BFEM 2021 Mathématiques

> Ce qu'il faut maîtriser pour refaire le sujet dans les temps.

## Les réponses clés du sujet

| Exercice | Question | Réponse clé |
| --- | --- | --- |
| 1 | $A=(2-\sqrt5)(2+\sqrt5)^2$ | $A=-2-\sqrt5=b$ |
| 1 | $B=3\sqrt{12}-\frac12\sqrt{108}-\sqrt8\times\sqrt2$ | $B=3\sqrt3-4=d$ |
| 1 | $x=\frac{-1}{3-2\sqrt2}$ | $x=-3-2\sqrt2\approx-5{,}83$ |
| 1 | $y^2$ et $z^2$ | $y^2=2-\sqrt3$, $z^2=2+\sqrt3$ |
| 2 | Couples solutions de $0{,}2y-\frac15x=0{,}8$ | **b)** et **d)** |
| 2 | Système $\begin{cases}x-y+4=0\\x-\frac35y=0\end{cases}$ | $S=\{(6\,;10)\}$ |
| 2 | Triangle $ACD$, $(BE)\parallel(CD)$ | $m=6$, $n=10$, $\cos\widehat{BAE}=\frac{2\sqrt5}{5}$ |
| 3 | Solide | cône de révolution ; $SA=12u$, $SO=6\sqrt3\,u$ |
| 3 | Aire totale / volume | $108\pi u^2$ / $72\sqrt3\pi u^3$ |
| 3 | Nombre maximal de sachets | **1 257 sachets** |

## Radicaux — la méthode en 4 gestes

1. **Repérer les carrés** : $\sqrt{12}=2\sqrt3$, $\sqrt{108}=6\sqrt3$, $\sqrt8=2\sqrt2$.
2. **Rationaliser** : multiplier par le conjugué $3+2\sqrt2$ (le dénominateur devient $9-8=1$).
3. **Encadrer** : propager l'encadrement de $\sqrt2$ en multipliant, puis changer de signe.
4. **Simplifier une racine de racine** : calculer $y^2$ et $z^2$, puis utiliser $|y|=-y$ si $y<0$.

**Résultat à retenir** : $\sqrt{2-\sqrt3}+\sqrt{2+\sqrt3}=2\sqrt{\dfrac32}=\sqrt6$.

## Équations — ne pas se tromper

- Avant de tester des couples, **simplifie** : $0{,}2y-\dfrac15x=0{,}8$ devient $y-x=4$.
- Un couple $(\pi\,;7{,}14)$ : $7{,}14-\pi\approx3{,}998$, ce n'est **pas** 4 → c'est un piège d'approximation.
- Système : éliminer par substitution ($x=\frac35y$) plutôt que par tâtonnement.

## Thalès — lire la figure

- $B$ sur $[AC]$ donne $AC=AB+BC$ : $n=m+4$.
- $(BE)\parallel(CD)$ donne $\dfrac{AB}{AC}=\dfrac{BE}{CD}=\dfrac35$.
- Résolution : $5m-3(m+4)=0$ → $m=6$, puis $n=10$.
- $(BE)\perp(AC)$ → triangle $ABE$ rectangle en $B$ → Pythagore pour $AE$ puis cosinus.

## Cône — la chaîne à connaître par cœur

$$
\sin\alpha=\frac{OA}{SA} \qquad SO=\sqrt{SA^2-OA^2} \qquad A_T=\pi r g+\pi r^2 \qquad V=\frac13\pi r^2h
$$

- $\alpha=30°$ est l'**angle au sommet** entre l'axe et la génératrice : $SA=\dfrac{OA}{\sin30°}=2\,OA$.
- Sectionner par un plan parallèle à la base : petit cône de hauteur $h'$, coefficient $k=\dfrac{h'}{h}$, volume du tronc $=V(1-k^3)$.
- Convertir : $1\ \text{l}=1\ \text{dm}^3$, sachet de 30 cl = $0{,}3$ l.
- Nombre maximal = **partie entière** : on ne remplit pas un sachet à moitié.

## Erreurs classiques

- Oublier que $(2-\sqrt5)(2+\sqrt5)^2=\big[(2-\sqrt5)(2+\sqrt5)\big](2+\sqrt5)$ : le carré se traite **après** le produit.
- Écrire $\sqrt{(a-b)^2}=a-b$ sans regarder le signe de $a-b$.
- Confondre l'angle au sommet $\alpha$ et l'angle à la base du cône.
- Oublier l'aire de la base dans l'aire totale ($\pi r g$ n'est que l'aire **latérale**).
- Donner un nombre de sachets décimal au lieu de la partie entière.
