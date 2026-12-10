# Révision express — BAC 2023 Mathématiques (S1, S3)

> Ce qu'il faut maîtriser pour refaire le sujet dans les temps : 4 h, coefficient 8, 20 points.

## Structure du sujet et barème

| Partie | Contenu | Points |
| --- | --- | --- |
| Exercice 1 | Similitude directe, ellipse, tangente, conique transformée | **4 pts** |
| Exercice 2 | Bases de numération, congruences modulo 7, loi et espérance | **5 pts** |
| Problème A | $f_m(x) = \frac{1}{2}\ln\frac{m+x}{m-x}$ : définition, parité, bijection | **2,5 pts** |
| Problème B | $f_1$ : variations, tangente $y = x$, transformations | **2,25 pts** |
| Problème C | Intégrales avec $(f_1)^{-1}$ : aire et volume | **3,5 pts** |
| Problème D | Suites d'intégrales $F_n$, développement limité | **2,75 pts** |

## Exercice 1 — les 3 résultats clés

| Question | Réponse |
| --- | --- |
| 1a | $f(z) = \frac{1-i\sqrt{3}}{4}z$ : centre $O$, rapport $\frac{1}{2}$, angle $-\frac{\pi}{3}$ |
| 1b | Image du cercle de centre A, rayon 6 : cercle de centre $Z_C$, **rayon 3** |
| 2a | $\frac{x^2}{16} + \frac{y^2}{12} = 1$ : $a = 4$, $b = 2\sqrt{3}$, $c = 2$, $e = \frac{1}{2}$, foyers $(\pm 2\,;0)$, directrices $x = \pm 8$ |
| 2b | Tangente en $E(2\,;3)$ : $\boxed{x + 2y = 8}$ |
| 3a | En remplaçant $x' = \frac{x+y\sqrt{3}}{4}$, $y' = \frac{y-x\sqrt{3}}{4}$ dans l'équation de $(\mathcal{E})$, on retrouve $15x^2 + 13y^2 - 2\sqrt{3}xy = 768$ |
| 3b | $(\Gamma)$ : centre $O$, grand axe $y = \sqrt{3}x$, $a = 8$, $b = 4\sqrt{3}$, $c = 4$, $e = \frac{1}{2}$, foyers $(\pm 2\,;\pm 2\sqrt{3})$, directrices $x + \sqrt{3}y = \pm 32$ |

**Méthode** : une similitude multiplie **toutes les longueurs** par le rapport et laisse **inchangée l'excentricité**.

## Exercice 2 — arithmétique et probabilités

| Nombre | Écriture | Reste mod 7 |
| --- | --- | --- |
| $a = \overline{1001}_2$ | $9$ | $2$ |
| $b = \overline{431}_5$ | $116$ | $4$ |
| $c = \overline{7E6}_{16}$ | $2022$ | $6$ |
| $d = 2023$ | $2023$ | $0$ |

- $2^6 \equiv 4^6 \equiv 6^6 \equiv 1\,[7]$ donc $S_{6n} \equiv 3\,[7]$.
- $2023 \equiv 1\,[6]$ donc $S_{2023} \equiv 2 + 4 + 6 = 12 \equiv \boxed{5}\,[7]$.
- Tirage : reste 0 (poids 3), 2 (poids 2), 4 (poids 4), 6 (poids 6) sur 15.
- $E(Y) = \frac{56}{15}$ donc $E(X) = 2E(Y) = \frac{112}{15} \approx 7{,}47$.
- $p(X > E(X)) = p(X \in \{8,10,12\}) = \frac{124}{225} \approx 0{,}551$.

## Problème — les formules à connaître

Domaine :

$$
\frac{m+x}{m-x} > 0 \iff x^2 < m^2 \iff D_m = \,]\,-|m|\,;\,|m|\,[
$$

Dérivée et réciproque ($m > 0$) :

$$
f_m'(x) = \frac{m}{m^2 - x^2} > 0, \qquad (f_m)^{-1}(y) = m\,\frac{e^{2y} - 1}{e^{2y} + 1}
$$

Intégrale-clé (Partie C) :

$$
\int_0^y (f_1)^{-1}(t)\,\mathrm{d}t = \ln\left(\frac{e^{y} + e^{-y}}{2}\right)
$$

Dérivée de la réciproque :

$$
\left((f_1)^{-1}(x)\right)' = 1 - \left((f_1)^{-1}(x)\right)^{2}
$$

## Les étapes du problème

| Étape | Résultat |
| --- | --- |
| A.1 à A.3 | $D_m = ]-\vert m\vert ;\vert m\vert [$, $f_m$ impaire, bijection sur $\mathbb{R}$, $f_{-m} = -f_m$ |
| B.1-B.2 | $f_1$ croissante de $-\infty$ à $+\infty$ ; tangente $y = x$ ; courbe **dessous** si $x<0$, **dessus** si $x>0$ |
| B.4 | $C_{f_{-1}}$ = symétrie d'origine ; $C_{(f_1)^{-1}}$ = symétrie d'axe $y = x$ |
| C.1 | $\Phi \circ f_1$ primitive de $x f_1'(x)$, d'où le changement de variable $t = f_1(u)$ |
| C.2 | $\int_0^y (f_1)^{-1} = \ln\frac{e^y+e^{-y}}{2}$ ; $\mathcal{A} = 9\ln\frac{e+e^{-1}}{2} \approx 3{,}90\ \text{cm}^2$ |
| C.3 | $V = \pi\left(\ln\sqrt{2} - \frac{1}{3}\right) \approx 0{,}042$ (soit $\approx 1{,}12\ \text{cm}^3$) |
| D.1 | $0 \leqslant F_n(x) \leqslant x\left((f_1)^{-1}(x)\right)^n \to 0$ |
| D.2 | $F_{n+2} = F_n - \frac{(f_1^{-1}(x))^{n+1}}{n+1}$, d'où $F_{2n}(x) = x - \sum \frac{u^{2p-1}}{2p-1}$ |
| D.3 | $\frac{1}{3} + \frac{1}{3\cdot 3^3} + \cdots \to f_1(1/3) = \boxed{\ln\sqrt{2} \approx 0{,}347}$ |

## Erreurs classiques

- Écrire $D_m = ]-m\,;m[$ alors que $m$ peut être négatif : toujours $]\,-|m|\,;\,|m|\,[$.
- Oublier que le repère du problème a une **unité graphique de 3 cm** : aire $\times 9$, volume $\times 27$.
- Dans 2.b, calculer l'intégrale sans revenir à la variable $y$ : il faut éliminer $x$ via $x = \frac{e^{2y}-1}{e^{2y}+1}$.
- Dans D.2.a, oublier de changer les bornes et le $\mathrm{d}t$ quand on pose $u = (f_1)^{-1}(t)$.
- Dans l'exercice 2, confondre $S_{6n}$ et $S_{n+6}$ : c'est l'exposant qui se multiplie.
- Compter le nombre de jetons sans vérifier : $2 + 4 + 6 + 3 = 15$ (contrôle obligatoire).
