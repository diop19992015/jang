# Repères et méthodes — BAC 2023 Mathématiques (S1, S3)

> Formules du programme mobilisées par le sujet, barème et méthodes de résolution.

## 1. Grille de l'épreuve

| Partie | Barème | Ce qui est noté |
| --- | --- | --- |
| Exercice 1 | **4 points** | Similitude (centre, rapport, angle), étude d'ellipse, tangente, conique transformée |
| Exercice 2 | **5 points** | Passages de base, congruences, loi de $X$, espérance, probabilité |
| Problème A | **2,5 points** | Domaine, parité, limites, variations, bijection réciproque |
| Problème B | **2,25 points** | Tableau de $f_1$, position par rapport à $y = x$, transformations |
| Problème C | **3,5 points** | Intégrale de la réciproque, aire, volume de rotation |
| Problème D | **2,75 points** | Encadrement, récurrence sur $F_n$, limite d'une série |

Durée : **4 heures** ; coefficient **8** ; repère du problème à **unité graphique 3 cm**.

## 2. Formules du sujet

Similitude directe $f(z) = \alpha z + \beta$ (centre, rapport, angle) :

$$
|\alpha| = k, \qquad \arg(\alpha) = \theta, \qquad f(z) = k\,e^{i\theta} z + \beta
$$

Tangente à l'ellipse $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$ en $E(x_E\,;\,y_E)$ :

$$
\frac{x_E x}{a^2} + \frac{y_E y}{b^2} = 1
$$

Passage de base $p$ en base 10 :

$$
\overline{a_k \cdots a_1 a_0}_p = a_k p^k + \cdots + a_1 p + a_0
$$

Congruences (exercice 2) :

$$
a \equiv b\,[n] \;\Longrightarrow\; a^m \equiv b^m\,[n], \qquad a \equiv b,\ c \equiv d \;\Longrightarrow\; a + c \equiv b + d\,[n]
$$

Espérance :

$$
E(X) = \sum_x x\,p(X = x), \qquad E(Y_1 + Y_2) = E(Y_1) + E(Y_2)
$$

Fonction réciproque (problème) :

$$
\left(f^{-1}\right)'(y) = \frac{1}{f'\big(f^{-1}(y)\big)}
$$

$$
f_m'(x) = \frac{m}{m^2 - x^2}, \qquad (f_m)^{-1}(y) = m\,\frac{e^{2y} - 1}{e^{2y} + 1}
$$

Intégrales du problème :

$$
\int_0^y (f_1)^{-1}(t)\,\mathrm{d}t = \ln\left(\frac{e^y + e^{-y}}{2}\right)
$$

$$
V = \pi \int_a^b \big(f^{-1}(t)\big)^2\,\mathrm{d}t
$$

## 3. Méthodes pas à pas

### Étudier une conique transformée par similitude

1. Écrire $f(z) = \alpha z + \beta$ et résoudre le système $f(Z_A) = Z_C$, $f(Z_D) = Z_B$.
2. Lire $|\alpha|$ (rapport) et $\arg \alpha$ (angle) ; $\beta = 0$ signifie centre en $O$.
3. Pour montrer $(\Gamma) = f^{-1}((\mathcal{E}))$ : calculer $x'$, $y'$ en fonction de $x$, $y$ et porter dans l'équation de $(\mathcal{E})$.
4. En déduire les éléments de $(\Gamma)$ : **longueurs $\times k$**, angles $+\theta$, **excentricité inchangée**.

### Résoudre une question de congruences

1. Décomposer l'exposant : $2023 = 6 \times 337 + 1$.
2. Réduire chaque base modulo 7 au degré utile ($2^6 \equiv 4^6 \equiv 6^6 \equiv 1$).
3. Remplacer et réduire la somme finale.

### Étudier la réciproque de $f_1$

$$
y = \frac{1}{2}\ln\frac{1+x}{1-x} \;\Longrightarrow\; x = \frac{e^{2y}-1}{e^{2y}+1}
$$

Puis, pour toute intégrale de $(f_1)^{-1}$ : poser $t = f_1(u)$ (ou $u = (f_1)^{-1}(t)$), **changer les bornes et $\mathrm{d}t = f_1'(u)\,\mathrm{d}u$**.

### Traiter la partie D

1. Encadrer : $0 \leqslant F_n(x) \leqslant x\,u(x)^n$ avec $|u(x)| < 1$ → limite 0.
2. Écrire $u^{n+2} = u^n - u^n(1 - u^2) = u^n - u^n u'$ pour enchaîner $F_{n+2}$ sur $F_n$.
3. Repartir de $F_2 = x - u(x)$ et sommer pour obtenir $F_{2n}$.
4. évaluer en $x = f_1(1/3)$ pour obtenir la série.

## 4. Conventions et barème

- Les éléments caractéristiques d'une conique se donnent **tous** : nature, centre, axes, $a$, $b$, $c$, excentricité, foyers, directrices, sommets.
- Une similitude se décrit par **trois** éléments : centre, rapport, angle.
- Les congruences s'écrivent avec le modulo entre crochets : $S_{6n} \equiv 3\,[7]$.
- **Unité graphique 3 cm** : aire $\times 9$, volume $\times 27$ quand on demande cm² ou cm³.
- Toute limite d'intégrale doit être justifiée (théorème de la croissance comparée ou encadrement).

## 5. Repère de contrôle rapide

| Manipulation | Résultat attendu |
| --- | --- |
| $f(z) = \frac{1-i\sqrt{3}}{4}z$ | centre $O$, rapport $\frac{1}{2}$, angle $-\frac{\pi}{3}$ |
| Image du rayon 6 | rayon **3** |
| $x^2 + \frac{4}{3}y^2 = 16$ | $a = 4$, $b = 2\sqrt{3}$, $e = \frac{1}{2}$, directrices $x = \pm 8$ |
| Tangente en $(2\,;3)$ | $x + 2y = 8$ |
| $\overline{7E6}_{16}$ | $2022$ (reste 6 mod 7) |
| $S_{2023} \bmod 7$ | $5$ |
| $E(X)$ | $\frac{112}{15} \approx 7{,}47$ |
| $\int_0^1 (f_1)^{-1}$ | $\ln\frac{e+e^{-1}}{2} \approx 0{,}434$ → $\mathcal{A} \approx 3{,}90\ \text{cm}^2$ |
| $f_1(1/3)$ | $\ln\sqrt{2} \approx 0{,}347$ |
