---
titre: Quiz — BAC 2023 Mathématiques (S1, S3)
demo: false
---

## Question

$f$ est la similitude directe de centre $O$, de rapport $\dfrac{1}{2}$ et d'angle $-\dfrac{\pi}{3}$. Quelle est l'image par $f$ du cercle de centre A et de rayon 6 ?

- [ ] un cercle de centre O et de rayon 6
- [ ] un cercle de centre A et de rayon 12
- [x] un cercle de centre $C = f(A)$ et de rayon 3
- [ ] une droite perpendiculaire à $(OA)$

> Une similitude de rapport $k$ transforme un cercle en un cercle : le centre devient l'image du centre ($C = f(A)$) et le rayon est multiplié par $k = \frac{1}{2}$, soit $6 \times \frac{1}{2} = 3$. L'angle de la rotation ne change ni la nature, ni la taille du cercle.

## Question

On pose $S_n = 2^n + 4^n + 6^n$. Quel est le reste de la division euclidienne de $S_{2023}$ par 7 ?

- [ ] $0$
- [ ] $3$
- [ ] $2$
- [x] $5$

> $2^6 \equiv 4096 \equiv 1$, $4^6 \equiv 1$ et $6 \equiv -1$ donc $6^6 \equiv 1\,[7]$. Or $2023 = 6 \times 337 + 1$, donc $S_{2023} \equiv 2 + 4 + 6 = 12 \equiv 5\,[7]$. Le reste 3 correspondrait à $S_{6n}$, qui vaut $1 + 1 + 1 = 3$.

## Question

$f_m(x) = \dfrac{1}{2}\ln\left(\dfrac{m+x}{m-x}\right)$ avec $m$ réel non nul. Quel est le domaine de définition de $f_m$ ?

- [ ] $]\,-m\,;\,m\,[$
- [ ] $\mathbb{R} \setminus \{m\}$
- [x] $]\,-|m|\,;\,|m|\,[$
- [ ] $]\,-m\,;\,0[\ \cup\ ]0\,;\,m\,[$

> La condition est $\frac{m+x}{m-x} > 0$, soit $(m+x)(m-x) > 0$, c'est-à-dire $m^2 - x^2 > 0$ et $x \neq m$ : on obtient $x^2 < m^2$, donc $|x| < |m|$. L'option $]-m\,;m[$ ne convient que si $m > 0$ ; si $m < 0$, cet intervalle est vide alors que $f_{-2}$, par exemple, est bien définie sur $]-2\,;2[$. La condition $x \neq 0$ n'est pas exigée : le logarithme s'annule en $x = 0$ mais reste défini.

## Question

Soit $(f_1)^{-1}$ la bijection réciproque de $f_1(x) = \dfrac{1}{2}\ln\dfrac{1+x}{1-x}$. Quelle est la valeur de

$$
\lim_{n \to +\infty}\left(\frac{1}{3} + \frac{1}{3 \times 3^{3}} + \cdots + \frac{1}{(2n-1) \times 3^{2n-1}}\right)
$$

- [ ] $0$
- [ ] $\dfrac{1}{3}$
- [x] $\ln\sqrt{2} \approx 0{,}347$
- [ ] $\ln 2 \approx 0{,}693$

> La question 3.a de la partie D donne $x + \frac{x^3}{3} + \cdots + \frac{x^{2n-1}}{2n-1} = f_1(x) - F_{2n}(f_1(x))$ pour $x \in [0\,;1[$. En prenant $x = \frac{1}{3}$ et en faisant tendre $n$ vers $+\infty$ (la limite de $F_{2n}$ vaut 0), on obtient $f_1\left(\frac{1}{3}\right) = \frac{1}{2}\ln 2 = \ln\sqrt{2}$. Le résultat n'est ni 0 ni $\frac{1}{3}$ : c'est la somme de toute la série.
