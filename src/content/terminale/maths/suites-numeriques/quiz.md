---
titre: Quiz — Suites numériques
demo: false
---

## Question

$(u_n)$ est arithmétique avec $u_0 = 4$ et raison $r = 3$. Que vaut $u_{10}$ ?

- [x] $34$
- [ ] $30$
- [ ] $40$
- [ ] $13$

> Terme général : $u_n = u_0 + n\,r$, donc $u_{10} = 4 + 10 \times 3 = 34$.

## Question

Une suite géométrique a pour raison $q = \dfrac{1}{2}$ et $u_0 = 8$. Que vaut $u_5$ ?

- [ ] $4$
- [ ] $\dfrac{1}{2}$
- [x] $\dfrac{1}{4}$
- [ ] $1{,}6$

> $u_n = u_0 \times q^n$, donc $u_5 = 8 \times \left(\dfrac{1}{2}\right)^5 = 8 \times \dfrac{1}{32} = \dfrac{8}{32} = \dfrac{1}{4}$.

## Question

$(u_n)$ est géométrique de raison $q = -\dfrac{3}{4}$. Que peut-on dire ?

- [ ] Elle diverge car $q$ est négatif.
- [ ] Elle diverge vers $+\infty$.
- [ ] Elle est constante.
- [x] Elle converge vers $0$, car $|q| = 0{,}75 < 1$.

> Le critère porte sur $|q|$ : $\left|-\dfrac{3}{4}\right| = \dfrac{3}{4} < 1$, donc $u_n = u_0\left(-\dfrac{3}{4}\right)^n \to 0$. Les signes alternent (oscillation), mais la suite converge bien vers $0$.

## Question

Soit $(u_n)$ définie par $u_0 = 1$ et $u_{n+1} = u_n + \dfrac{1}{2}$. Que peut-on affirmer ?

- [ ] Elle est géométrique de raison $\dfrac{1}{2}$.
- [ ] Elle converge vers $0$.
- [ ] Elle est constante.
- [x] Elle est arithmétique de raison $\dfrac{1}{2}$ et elle diverge.

> $u_{n+1} - u_n = \dfrac{1}{2}$ est constant : c'est une suite arithmétique de raison $\dfrac{1}{2}$. Comme la raison est positive, $u_n = 1 + \dfrac{n}{2} \to +\infty$ : elle diverge.

## Question

Comment reconnaît-on une suite arithmétique ?

- [ ] Le quotient $\dfrac{u_{n+1}}{u_n}$ est constant
- [x] La différence $u_{n+1}-u_n$ est constante
- [ ] Ses termes sont tous positifs
- [ ] Elle converge vers $0$

> La différence constante est la raison $r$.

## Question

$(u_n)$ est arithmétique avec $u_3=11$ et $u_7=23$. Que vaut sa raison ?

- [ ] $12$
- [x] $3$
- [ ] $4$
- [ ] $\dfrac{23}{11}$

> $u_7=u_3+4r$, donc $4r=12$ et $r=3$.

## Question

Combien de termes compte la somme $u_1+u_2+\dots+u_{50}$ ?

- [ ] $49$
- [x] $50$
- [ ] $51$
- [ ] $100$

> Nombre de termes de $u_p$ à $u_m$ : $m-p+1=50-1+1=50$.

## Question

Que vaut $1+2+3+\dots+100$ ?

- [ ] $10\,000$
- [x] $5\,050$
- [ ] $5\,000$
- [ ] $10\,100$

> Somme arithmétique de $100$ termes : $100\times\dfrac{1+100}{2}=5\,050$.

## Question

$(u_n)$ est arithmétique de premier terme $u_0=2$ et de raison $3$. Que vaut $u_0+u_1+\dots+u_{99}$ ?

- [ ] $15\,000$
- [x] $15\,050$
- [ ] $30\,100$
- [ ] $299$

> $u_{99}=2+99\times3=299$ et $S=\dfrac{100\times(2+299)}{2}=15\,050$.

## Question

Comment reconnaît-on une suite géométrique (à termes non nuls) ?

- [ ] La différence $u_{n+1}-u_n$ est constante
- [x] Le quotient $\dfrac{u_{n+1}}{u_n}$ est constant
- [ ] $u_n$ est un polynôme en $n$
- [ ] Elle est toujours croissante

> Le quotient constant est la raison $q$ : $u_{n+1}=q\,u_n$.

## Question

$(v_n)$ est géométrique avec $v_0=3$ et $q=2$. Que vaut $v_4$ ?

- [ ] $24$
- [x] $48$
- [ ] $11$
- [ ] $96$

> $v_4=3\times2^4=3\times16=48$.

## Question

Que vaut $1+2+4+\dots+2^9$ ?

- [ ] $512$
- [x] $1\,023$
- [ ] $1\,024$
- [ ] $2\,047$

> Somme géométrique de $10$ termes, de premier terme $1$ et de raison $2$ : $\dfrac{1-2^{10}}{1-2}=2^{10}-1=1\,023$.

## Question

Pourquoi ne peut-on pas utiliser $u_0\dfrac{1-q^N}{1-q}$ lorsque $q=1$ ?

- [x] Le dénominateur $1-q$ serait nul
- [ ] La suite n'existe pas
- [ ] La somme est alors infinie
- [ ] Parce que $q^N$ n'est pas défini

> Pour $q=1$, tous les termes valent $u_0$ et la somme vaut $N\times u_0$.

## Question

$(u_n)$ est géométrique de raison $q=1{,}5$ et $u_0=2$. Quelle est sa limite ?

- [ ] $0$
- [ ] $3$
- [x] $+\infty$
- [ ] Elle n'a pas de limite

> $q>1$ et $u_0>0$ : $u_n=2\times1{,}5^n\to+\infty$.

## Question

$(u_n)$ est géométrique de raison $q=-1$ et $u_0=4$. Que peut-on dire ?

- [ ] Elle converge vers $0$
- [ ] Elle converge vers $4$
- [x] Elle prend alternativement les valeurs $4$ et $-4$ : elle diverge
- [ ] Elle tend vers $-\infty$

> Une suite qui oscille entre deux valeurs distinctes n'a pas de limite.

## Question

Que vaut $\lim\limits_{n\to+\infty}\left(\dfrac{2}{3}\right)^n$ ?

- [x] $0$
- [ ] $1$
- [ ] $\dfrac23$
- [ ] $+\infty$

> $0<\dfrac23<1$, donc $q^n\to0$.

## Question

Pour tout $n$, $u_{n+1}-u_n=\dfrac{1}{(n+1)(n+2)}$. Que peut-on en déduire ?

- [ ] $(u_n)$ est décroissante
- [x] $(u_n)$ est strictement croissante
- [ ] $(u_n)$ est constante
- [ ] On ne peut rien dire

> La différence est strictement positive pour tout $n$.

## Question

Une suite $(u_n)$ est croissante et majorée par $5$. Que peut-on affirmer ?

- [ ] Elle tend vers $+\infty$
- [x] Elle converge vers une limite $\ell\leq5$
- [ ] Elle converge forcément vers $5$
- [ ] Elle est constante

> Théorème de la convergence monotone. La limite est inférieure ou égale au majorant, sans être forcément égale à $5$.

## Question

$(u_n)$ converge et vérifie $u_{n+1}=\dfrac{u_n+3}{2}$. Quelle est sa limite ?

- [ ] $\dfrac32$
- [x] $3$
- [ ] $6$
- [ ] $0$

> En passant à la limite : $\ell=\dfrac{\ell+3}{2}$, soit $2\ell=\ell+3$, donc $\ell=3$.

## Question

$u_0=3$ et $u_{n+1}=2u_n-1$. Que vaut $u_2$ ?

- [ ] $5$
- [x] $9$
- [ ] $17$
- [ ] $11$

> $u_1=2\times3-1=5$, puis $u_2=2\times5-1=9$.
