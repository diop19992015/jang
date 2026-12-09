# Repères et méthodes — BAC 2025 Mathématiques (S2, S4, S5)

> Formules du programme mobilisées par le sujet, barème et méthodes de résolution.

## 1. Grille de l'épreuve (repères)

| Partie | Barème | Ce qui est noté |
| --- | --- | --- |
| Exercice 1 (complexes) | **5,5 pts** | propriétés, factorisation, similitude, image de cercle |
| Exercice 2 (probabilités) | **6 pts** | Bernoulli, complément, logarithmes, calcul de bénéfice |
| Problème A | **2 pts** | dérivée, tableau, bijection, encadrement d'une racine |
| Problème B | **5,75 pts** | limites, continuité, dérivabilité, signe, tableau, tracé |
| Problème C | **0,75 pt** | bijection réciproque, aire par intégration par parties |

Durée : **4 heures** ; coefficient **5** ; calculatrices sans formules ni tracés de courbe autorisées.

## 2. Formules de nombres complexes

### Propriétés algébriques

$$
\left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|}, \qquad |z_1 z_2| = |z_1|\,|z_2|
$$

$$
\arg\left(\frac{z_1}{z_2}\right) = \arg(z_1) - \arg(z_2) \;[2\pi], \qquad \arg(z_1 z_2) = \arg(z_1) + \arg(z_2) \;[2\pi]
$$

### Angle orienté entre deux vecteurs

$$
\left(\overrightarrow{AB}\,;\;\overrightarrow{AC}\right) = \arg\left(\frac{z_C - z_A}{z_B - z_A}\right)
$$

### Similitude plane directe $S : z \mapsto az + b$

$$
\begin{cases} a z_A + b = z_A \\ a z_B + b = z_C \end{cases} \;\Longrightarrow\; a = \frac{z_C - z_A}{z_B - z_A}, \qquad k = |a|, \qquad \theta = \arg(a) \;[2\pi]
$$

$$
\text{Image d'un cercle : centre } S(\text{centre}), \quad \text{rayon } k \times \text{rayon}
$$

## 3. Formules de probabilités (Bernoulli)

$$
p(A) = 1 - p^{n} \qquad \text{« au moins un succès »}
$$

$$
\left(\frac{49}{50}\right)^{n} \leqslant 0{,}001 \;\Longrightarrow\; n \ln\frac{49}{50} \leqslant \ln 0{,}001 \;\Longrightarrow\; n \geqslant \frac{\ln 0{,}001}{\ln \frac{49}{50}}
$$

$$
\text{Bénéfice} = \text{prix de vente} - \text{prix de revient}
$$

## 4. Formules d'analyse du problème

### La fonction $g$ (partie A)

$$
g(x) = 1 - x\ln x \;\Longrightarrow\; g'(x) = -\ln x - 1 < 0 \text{ sur } [1\,;\;+\infty[
$$

$$
g\left([1\,;\;+\infty[\right) = \;]-\infty\,;\;1], \qquad 1{,}7 < \alpha < 1{,}8
$$

### La fonction $f$ (partie B)

$$
f(x) = \begin{cases} (-x + 1)\ln(-x + 1) & x < 1 \\ e^{-x + 1}\ln x & x \geqslant 1 \end{cases}
$$

$$
\lim_{t \to 0^{+}} t\ln t = 0, \qquad \lim_{x \to +\infty} \frac{\ln x}{x} = 0, \qquad \lim_{x \to -\infty} x e^{x} = 0
$$

$$
f'(x) = -\ln(-x + 1) - 1 \;\;(x < 1), \qquad f'(x) = \frac{g(x)\,e^{-x + 1}}{x} \;\;(x > 1)
$$

### Limites en $+\infty$

$$
f(x) = e\,\frac{\ln x}{e^{x}} \;\Longrightarrow\; \lim_{x \to +\infty} f(x) = 0 \;\Longrightarrow\; y = 0 \text{ asymptote horizontale}
$$

### Réciproque et aire (partie C)

$$
h = f_{|[\alpha\,;\;+\infty[} \;\text{décroissante}\; \Longrightarrow\; h^{-1} \text{ définie sur } \;]0\,;\;f(\alpha)]
$$

$$
u.a = 2\text{ cm} \times 2\text{ cm} = 4\text{ cm}^2
$$

$$
\mathcal{A}(\xi) = \left(\int_{-1}^{0} (-x + 1)\ln(-x + 1)\,dx\right) \times u.a = \left(8\ln 2 - 3\right)\text{ cm}^2
$$

## 5. Méthodes et barème

- **Complexes (Ex. 1)** : rappelle d'abord les quatre propriétés (0,25 pt chacune), c'est du point gratuit. Pour une racine imaginaire pure, sépare réel et imaginaire et forme un **système de deux équations**. Pour la similitude, pose $h(z)=az+b$ et résous le système ; l'écriture analytique vient en identifiant réel et imaginaire.
- **Probabilités (Ex. 2)** : traduis d'abord les données en probabilités ($q=1/50$, $p=49/50$), écris la formule du complément, puis linéarise avec $\ln$ — **attention au signe du coefficient de $n$**.
- **Problème** : chaque question est indépendante — ne jamais sauter une question même si la précédente bloque. Les questions « rappeler les limites » rapportent des points sans calcul : écris-les.
- **Dérivabilité en un point** : calcule **séparément** les dérivées à gauche et à droite avec la définition $\dfrac{f(x)-f(1)}{x-1}$, puis compare ; la conclusion géométrique (demi-tangentes) porte un demi-point.
- **Aire** : repère toujours l'unité graphique avant de conclure ($u.a = 4\text{ cm}^2$ ici) et intégre par parties en choisissant $u$ = partie polynomiale, $v'$ = partie logarithme.

## 6. Conventions de rédaction

- Les résultats finaux sont **encadrés** et portent l'unité quand il y en a une ($\text{cm}^2$, FCFA).
- Les congruences et les arguments s'écrivent avec la mention $[2\pi]$.
- Une démonstration (bijectivité, dérivabilité, asymptote) exige **une phrase de conclusion** : « Par suite… ».
- Les valeurs approchées s'écrivent avec la virgule française : $0{,}999$, $1{,}75$.
