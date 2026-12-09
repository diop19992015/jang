---
titre: Quiz — BAC 2026 Mathématiques (S1, S3)
demo: false
---

## Question

Le nombre $\delta$ est donné en base 16 par $\delta = 189E1_{16} - 187D8_{16}$. Que vaut $\delta$ ?

- [ ] $\delta = 51$, car on soustrait les chiffres chiffre par chiffre
- [ ] $\delta = 1\,008\,331$, car on concatène les développements
- [x] $\delta = 521$, car $189E1_{16} = 100\,833$ et $187D8_{16} = 100\,312$
- [ ] $\delta = 16$, car $E - D = 1$ et les autres chiffres s'annulent

> On développe chacun des nombres en base 16 : $189E1_{16} = 1\times16^4 + 8\times16^3 + 9\times16^2 + 14\times16 + 1 = 100\,833$ et $187D8_{16} = 100\,312$. Leur différence vaut bien $521$, qui est premier (aucun diviseur jusqu'à $\sqrt{521}\simeq22,8$). Les autres propositions confondent base 16 et base 10 ou soustraient terme à terme.

## Question

Avec le codage $y \equiv 7x + 5\,[26]$ (A → 0, B → 1, … Z → 25), quelle est la lettre codée correspondant à la lettre **N** ?

- [ ] **V**, car $7 \times 14 + 5 = 103 \equiv 21\,[26]$
- [ ] **R**, car $13 + 5 = 18$ en comptant à partir de 1
- [x] **S**, car $x = 13$ donne $y \equiv 96 \equiv 18\,[26]$
- [ ] **M**, car $7 \times 13 = 91 \equiv 13\,[26]$

> Le rang de N dans l'alphabet est $x = 13$, donc $y \equiv 7 \times 13 + 5 = 96$. Or $96 = 3 \times 26 + 18$, donc $y \equiv 18\,[26]$, et la lettre de rang 18 est **S**. La première option utilise le rang 14 (lettre O), la deuxième oublie le rang de départ, la dernière oublie le $+5$.

## Question

Dans l'exercice 2, deux tirages sont effectués : deux premiers dans $U_1$ (probabilité $\frac{2}{15}$) puis deux boules **avec remise** dans $U_2$ ; sinon, deux boules **sans remise** dans $U_3$ (probabilité $\frac{13}{15}$). Quelle est la probabilité que $\Psi_{\alpha,\beta}$ soit une translation ?

- [ ] $\dfrac{43}{90}$, car toute isométrie est une translation
- [ ] $\dfrac{109}{450}$, en prenant $\beta = 0$ quel que soit $\alpha$
- [x] $\dfrac{1}{45}$, car il faut $\alpha = 4$ et $\beta = 0$, ce qui ne vient que de $U_2$
- [ ] $\dfrac{1}{90}$, car il faut aussi le cas $\alpha = 2$

> $z' = \frac{\alpha}{4}e^{i\frac{\pi\beta}{24}}z + i$ est une translation si et seulement si $\frac{\alpha}{4} = 1$ et $e^{i\frac{\pi\beta}{24}} = 1$, c'est-à-dire $\alpha = 4$ et $\beta = 0$. Seul $U_2$ contient la marque 4 : $\frac{2}{15}\times\frac{2}{6}\times\frac{3}{6} = \frac{1}{45}$. Le cas $\alpha = 2$ donne une homothétie, et $\frac{43}{90}$ est la probabilité d'isométrie (translation **ou** rotation).

## Question

Pour $n \geqslant 2$, la fonction du problème est $f_n(x) = \frac{1}{n!}(2+x)^n e^{-x}$. Quelle dérivée et quel maximum obtient-on ?

- [ ] $f_n'(x) = \frac{1}{n!}e^{-x}(2+x)^{n-1}(n - 2 - x)$ avec un maximum $y_n = f_n(n)$
- [ ] $f_n'(x) = \frac{1}{n!}e^{-x}(2+x)^{n-1}(x + n - 2)$ avec un maximum $y_n = f_n(-2)$
- [x] $f_n'(x) = \frac{1}{n!}e^{-x}(2+x)^{n-1}(-x + n - 2)$ avec un maximum $y_n = \dfrac{e^2}{n!}\left(\dfrac{n}{e}\right)^n$
- [ ] $f_n'(x) = \frac{n}{n!}(2+x)^{n-1}e^{-x}$, sans point critique

> On dérive un produit : $f_n'(x) = \frac{1}{n!}[n(2+x)^{n-1}e^{-x} - (2+x)^n e^{-x}] = \frac{1}{n!}e^{-x}(2+x)^{n-1}(n - 2 - x)$, et $n - 2 - x = -x + n - 2$. Le signe s'annule en $x = n - 2$, où $f_n(n-2) = \frac{1}{n!}n^n e^{-(n-2)} = \frac{e^2}{n!}\left(\frac{n}{e}\right)^n$. Les autres réponses oublient un facteur de la dérivée ou placent le maximum au mauvais endroit.
