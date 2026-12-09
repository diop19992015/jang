# Repères et méthodes — BAC 2024 Mathématiques (S1, S3)

> Formules du programme mobilisées par le sujet, barème et méthodes de résolution.

## 1. Grille de l'épreuve (repères)

| Partie | Barème | Ce qui est noté |
| --- | --- | --- |
| Exercice 1 (espace) | **4 pts** | coordonnées, produit vectoriel, plan, volume, isométries |
| Exercice 2 (arithmétique) | **5 pts** | Euclide, Bézout/Gauss, congruences, bases |
| Problème A | **5,5 pts** | limites, points fixes, dérivée, tableau, suites |
| Problème B | **3,25 pts** | équation log, symétrie, bijection réciproque |
| Problème C | **2,25 pts** | dérivation d'une intégrale à paramètre, aire, cercle |

Durée : **4 heures** ; coefficient **8** ; calculatrices sans formules ni tracés de courbe autorisées.

## 2. Formules de géométrie dans l'espace

### Vecteur normal et plan

$$
\overrightarrow{n} = \overrightarrow{AG} \wedge \overrightarrow{AC} \;\Longrightarrow\; (AGC) : \overrightarrow{AM} \cdot \overrightarrow{n} = 0
$$

### Droite perpendiculaire à un plan

$$
\overrightarrow{OE} = -\overrightarrow{n} \;\Longrightarrow\; (OE) \perp (AGC)
$$

### Volume d'un tétraèdre

$$
V_{OAGC} = \frac{1}{6} \times IO \times \left\| \overrightarrow{AG} \wedge \overrightarrow{AC} \right\|
$$

### Composition de deux réflexions

$$
s' \circ s \text{ (plans sécants)} = \text{rotation d'axe } (OI), \quad |\theta| = \left| \left( \overrightarrow{IA}\,;\;\overrightarrow{IG} \right) \right| = \frac{2\pi}{3}
$$

## 3. Formules d'arithmétique

### Algorithme d'Euclide et équation de Bézout

$$
\text{PGCD}(a,\, b) = d \;\Longrightarrow\; ax + by = d \text{ est résoluble dans } \mathbb{Z} \times \mathbb{Z}
$$

### Théorème de Gauss

$$
20855 \mid 11474(x - 3059) \text{ et } \gcd(11474\,;\;20855) = 1 \;\Longrightarrow\; 20855 \mid (x - 3059)
$$

$$
x = 3059 + 20855k \;\Longrightarrow\; y = -1683 - 11474k \qquad (k \in \mathbb{Z})
$$

### Changement de base (de $p$ vers 10)

$$
\overline{a_n \dots a_1 a_0}_p = a_n p^n + \dots + a_1 p + a_0
$$

### Divisibilité par 5 (prix de l'article)

$$
S \text{ multiple de } 5 \;\Longleftrightarrow\; S \equiv 0 \pmod{5}
$$

## 4. Formules d'analyse du problème

### Fonction de la partie A

$$
f_n(x) = e^{\left(n + \frac{1}{2}\right)x} \sqrt{2 - e^{x}}, \qquad D_{f_n} = \;]-\infty\,;\;\ln 2]
$$

### Dérivée (produit de trois facteurs)

$$
f_n'(x) = \frac{4n + 2 - 2(n + 1)e^{x}}{2\sqrt{2 - e^{x}}} \times e^{\left(n + \frac{1}{2}\right)x}
$$

### Point de maximum

$$
f_n'(x) \geqslant 0 \;\Longleftrightarrow\; x \leqslant \ln\left(\frac{2n + 1}{n + 1}\right), \qquad \alpha_n = \left(\frac{2n + 1}{n + 1}\right)^{n + \frac{1}{2}} \sqrt{\frac{1}{n + 1}}
$$

### Limites de suites

$$
U_n = \ln\left(\frac{2n + 1}{n + 1}\right) \;\longrightarrow\; \ln 2, \qquad \ln(V_n) \longrightarrow +\infty \;\Longrightarrow\; V_n \longrightarrow +\infty
$$

### Logarithme et symétrie (partie B)

$$
g(t) = \ln\varphi(t) = \frac{1}{2}\ln(2t - t^{2}), \qquad g(2 - \beta) = g(\beta) \;\Longrightarrow\; \text{axe } x = 1
$$

### Dérivée de $g$ et réciproque

$$
g'(t) = \frac{1 - t}{2t - t^{2}}, \qquad h^{-1}(t) = 1 - \sqrt{1 - e^{2t}}
$$

### Intégrale à paramètre (partie C)

$$
F_n(\theta) = \int_{0}^{1 + \sin\theta} \varphi_n(t)\, dt \;\Longrightarrow\; F_n'(\theta) = \cos\theta \times \varphi_n(1 + \sin\theta)
$$

$$
F_0'(\theta) = \cos^{2}\theta, \qquad F_n'(\theta) = \cos^{2}\theta\,(1 + \sin\theta)^{n}
$$

### Aire et cercle

$$
\mathcal{A} = \left(F_0(0) - F_1(0)\right) \times U_a = \frac{1}{3} \times 16 = \frac{16}{3}\ \text{cm}^2
$$

$$
y^{2} = 2x - x^{2} \;\Longleftrightarrow\; (x - 1)^{2} + y^{2} = 1 \;\Longrightarrow\; \Omega(1\,;\;0),\; R = 1
$$

## 5. Méthodes et barème

- **Espace (Ex. 1)** : poser les coordonnées avant tout calcul ; l'équation du plan vient toujours du produit vectoriel ; vérifier chaque résultat par un contre-exemple géométrique (le cube aide).
- **Arithmétique (Ex. 2)** : écrire l'algorithme d'Euclide ligne à ligne (la démarche est notée) ; dans les congruences, réduire tous les coefficients modulo $p$ **avant** de résoudre ; pour les bases, écrire le développement complet avant de regrouper.
- **Problème** : chaque question est indépendante — ne jamais sauter une question même si la précédente bloque ; le tableau de variations doit faire apparaître $-\infty$, le maximum $\alpha_n$ et la valeur 0 en $\ln 2$.
- **Partie C** : reconnaître $F_n = \psi_n \circ U$ avant de dériver ; l'aire se calcule toujours en différence de primitives évaluées.
- **Unités** : l'unité graphique de 4 cm donne $U_a = 16\ \text{cm}^2$ — l'aire finale doit être en $\text{cm}^2$.

## 6. Conventions de rédaction

- Les résultats finaux sont **encadrés** et portent l'unité quand il y en a une ($\text{cm}$, $\text{cm}^2$, « articles »).
- Les congruences s'écrivent $\equiv \pmod{p}$ ; l'ensemble des solutions s'écrit avec un entier $k$ libre.
- Une démonstration (rotation, bijectivité, dérivabilité) exige **une phrase de conclusion** : « Par suite… ».
