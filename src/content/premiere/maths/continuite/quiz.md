---
titre: Quiz — Continuité
demo: false
---

## Question

Que faut-il vérifier pour affirmer que $f$ est continue en $a$ ?

- [x] Que $\lim\limits_{x \to a} f(x) = f(a)$
- [ ] Que $f(a)$ existe seulement
- [ ] Que la limite en $a$ existe seulement
- [ ] Que $f$ est dérivable en $a$

> La continuité en $a$ exige les trois conditions : $f(a)$ défini, $\lim\limits_{x \to a} f(x)$ existe, et cette limite vaut $f(a)$. C'est exactement l'égalité $\lim\limits_{x \to a} f(x) = f(a)$ qui résume tout.

## Question

La fonction $f(x) = \dfrac{x^2 - 4}{x - 2}$ est-elle continue en $x = 2$ ?

- [ ] Oui, car $\lim\limits_{x \to 2} f(x) = 4$
- [ ] Oui, car la fonction est un quotient de polynômes
- [x] Non, car $f(2)$ n'est pas définie
- [ ] Non, car la limite n'existe pas

> La limite existe ($= 4$ après simplification), mais $f(2)$ n'est pas définie : la troisième condition échoue, donc pas de continuité en $2$. C'est un trou ; on pourrait prolonger par continuité en posant $f(2) = 4$.

## Question

Quel énoncé est correct pour le théorème des valeurs intermédiaires ?

- [x] Si $f$ est continue sur $[a\,;b]$ et $k$ entre $f(a)$ et $f(b)$, il existe $c \in [a\,;b]$ tel que $f(c) = k$
- [ ] Toute fonction continue admet un zéro
- [ ] Si $f$ est continue sur $[a\,;b]$ et $k$ entre $f(a)$ et $f(b)$, il existe $c$ tel que $f(c) = k$
- [ ] Le TVI garantit l'unicité de la racine

> Le TVI exige la continuité sur **tout** $[a\,;b]$ et donne **au moins un** $c$ **dans cet intervalle** — la mention $c \in [a\,;b]$ est indispensable. Il ne garantit ni l'existence hors de l'intervalle, ni l'unicité (il faut la monotonie pour cela).

## Question

Que vaut $\lim\limits_{x \to 0} \dfrac{\sin 3x}{x}$ et quel prolongement rendre la fonction continue en $0$ ?

- [x] $3$ ; poser $f(0) = 3$
- [ ] $0$ ; poser $f(0) = 0$
- [ ] $1$ ; poser $f(0) = 1$
- [ ] La limite n'existe pas

> En $0$, $\sin 3x \sim 3x$, donc $\dfrac{\sin 3x}{x} \sim \dfrac{3x}{x} = 3$. En définissant $f(0) = 3$, on a $\lim\limits_{x \to 0} f(x) = f(0)$ : la fonction prolongée est continue en $0$.

## Question

La fonction valeur absolue $x \mapsto |x|$ est-elle continue en $0$ ?

- [ ] Non, car elle a un « coin » en $0$
- [x] Oui
- [ ] Non, car elle n'est pas définie en $0$
- [ ] Seulement à droite

> Elle est continue en $0$ mais n'y est pas dérivable.

## Question

La fonction partie entière $x \mapsto E(x)$ est-elle continue en $1$ ?

- [ ] Oui
- [x] Non, elle fait un saut en $1$
- [ ] Oui, car $E(1) = 1$
- [ ] Seulement à gauche

> À gauche de $1$, $E(x) = 0$ ; en $1$, $E(1) = 1$.

## Question

Sur quel ensemble la fonction $x \mapsto \dfrac{1}{x}$ est-elle continue ?

- [ ] $\mathbb{R}$
- [x] $\mathbb{R}^* = \ ]-\infty\,;0[ \,\cup\, ]0\,;+\infty[$
- [ ] $[0\,;+\infty[$
- [ ] Nulle part

> Elle n'est pas définie en $0$.

## Question

Par quelle valeur faut-il prolonger $f(x) = \dfrac{x^2 - 1}{x - 1}$ en $1$ pour la rendre continue ?

- [ ] $0$
- [x] $2$
- [ ] $1$
- [ ] On ne peut pas la prolonger

> $\dfrac{x^2 - 1}{x - 1} = x + 1$ pour $x \neq 1$, qui tend vers $2$.

## Question

Pourquoi l'équation $x^3 + x - 1 = 0$ a-t-elle une solution dans $[0\,;1]$ ?

- [ ] Parce que $f(0) = 0$
- [x] Parce que $f$ est continue, $f(0) = -1 < 0$ et $f(1) = 1 > 0$
- [ ] Parce que $f$ est un polynôme de degré 3
- [ ] Elle n'a pas de solution dans cet intervalle

> Théorème des valeurs intermédiaires.

## Question

$f$ est continue et strictement croissante sur $[a\,;b]$, avec $f(a) < 0 < f(b)$. Combien l'équation $f(x) = 0$ a-t-elle de solutions dans $[a\,;b]$ ?

- [ ] Aucune
- [x] Exactement une
- [ ] Au moins deux
- [ ] Une infinité

> La stricte monotonie garantit l'unicité.

## Question

Sur quel ensemble la fonction $x \mapsto \sqrt{x^2 + 1}$ est-elle continue ?

- [ ] $[0\,;+\infty[$
- [x] $\mathbb{R}$
- [ ] $[1\,;+\infty[$
- [ ] $\mathbb{R}^*$

> $x^2 + 1 > 0$ pour tout $x$ ; une composée de fonctions continues est continue.

## Question

$f(x) = x^2 + 1$ si $x \geq 0$ et $f(x) = x + a$ si $x < 0$. Pour quelle valeur de $a$ la fonction $f$ est-elle continue en $0$ ?

- [ ] $a = 0$
- [x] $a = 1$
- [ ] $a = -1$
- [ ] Pour toute valeur de $a$

> Limite à gauche $a$, valeur en $0$ égale à $1$.

## Question

Par quelle valeur prolonge-t-on $x \mapsto \dfrac{\sin x}{x}$ en $0$ pour la rendre continue ?

- [ ] $0$
- [x] $1$
- [ ] $\pi$
- [ ] On ne peut pas

> $\lim\limits_{x \to 0} \dfrac{\sin x}{x} = 1$.

## Question

Par dichotomie, $f$ continue vérifie $f(1) < 0$ et $f(1{,}5) > 0$. Dans quel intervalle se trouve une solution de $f(x) = 0$ ?

- [ ] $[1{,}5\,;2]$
- [x] $[1\,;1{,}5]$
- [ ] $[0\,;1]$
- [ ] Aucun

> Le changement de signe a lieu entre $1$ et $1{,}5$.

## Question

Une fonction dérivable en $a$ est-elle continue en $a$ ?

- [ ] Non, jamais
- [x] Oui, toujours
- [ ] Seulement si $f(a) = 0$
- [ ] Seulement pour les polynômes

> La réciproque est fausse : $|x|$ est continue en $0$ sans y être dérivable.

## Question

Quelle est l'image d'un intervalle par une fonction continue ?

- [ ] Toujours un point
- [x] Un intervalle
- [ ] Un ensemble fini de points
- [ ] Toujours $\mathbb{R}$

> C'est une conséquence du théorème des valeurs intermédiaires.
