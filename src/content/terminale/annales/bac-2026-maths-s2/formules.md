# Repères et méthodes — BAC 2026 Mathématiques (S2, S4, S5)

> Formules du programme mobilisées par le sujet, barème et méthodes de résolution.

## 1. Grille de l'épreuve (repères)

| Partie | Barème | Ce qui est noté |
| --- | --- | --- |
| Exercice 1 (complexes) | **6 pts** | racines, barycentre, nature de triangles, cercle, trigonométrie |
| Exercice 2 (probabilités) | **4 pts** | traduction des données, probabilités totales, interprétation |
| Problème A | **1,5 pt** | variations de $g$, signe |
| Problème B | **7,5 pts** | définition, continuité, dérivabilité, limites, asymptotes, tableau, tracé |
| Problème C | **1 pt** | bijection réciproque et ses asymptotes |

Durée : **4 heures** ; coefficient **5** ; calculatrices sans formules ni tracés de courbe autorisées.

## 2. Formules de nombres complexes

### Divisions et modules

$$
\frac{z_1}{z_2} = \frac{z_1 \overline{z_2}}{|z_2|^{2}}, \qquad \left|\frac{z_1}{z_2}\right| = \frac{|z_1|}{|z_2|}, \qquad \arg\left(\frac{z_1}{z_2}\right) = \arg(z_1) - \arg(z_2) \;[2\pi]
$$

### Discriminant d'un trinôme à coefficients complexes

$$
az^{2} + bz + c \;\\Longrightarrow\\; \Delta' = \left(\frac{b}{2}\right)^{2} - ac, \qquad z = -\frac{b}{2} \pm \sqrt{\Delta'}
$$

### Barycentre

$$
z_D = \frac{\lambda_A z_A + \lambda_B z_B + \lambda_C z_C}{\lambda_A + \lambda_B + \lambda_C} \qquad \left(\text{ici } \{(A\,;\,1),\,(B\,;\,-1),\,(C\,;\,1)\} \Rightarrow z_D = z_A - z_B + z_C\right)
$$

### Nature d'un triangle avec les affixes

$$
\text{Pythagore : } AB^{2} + BC^{2} = AC^{2} \;\\Longrightarrow\\; \text{rectangle en } B
$$

$$
\frac{z_A - z_D}{z_C - z_D} = i \;\\Longrightarrow\\; DA = DC \;\text{ et }\; \left(\overrightarrow{DC}\,;\,\overrightarrow{DA}\right) = \frac{\pi}{2} \;\\Longrightarrow\\; \text{rectangle isocèle en } D
$$

### Cercle circonscrit à un triangle rectangle

$$
\text{centre} = \text{milieu de l'hypoténuse}, \qquad r = \frac{1}{2} \times \text{hypoténuse}
$$

### Forme trigonométrique et valeurs exactes

$$
3 - 3i = 3\sqrt{2}e^{-i\frac{\pi}{4}}, \qquad 1 + i\sqrt{3} = 2e^{i\frac{\pi}{3}}
$$

$$
Z = \frac{3\sqrt{2}}{2}e^{-i\frac{7\pi}{12}} \;\\Longrightarrow\\; \cos\frac{-7\pi}{12} = \frac{\sqrt{2} - \sqrt{6}}{4}, \qquad \sin\frac{-7\pi}{12} = -\frac{\sqrt{2} + \sqrt{6}}{4}
$$

## 3. Formules de probabilités (exercice 2)

### Traduction des données

$$
p(A_1) = 0{,}47, \quad p(B_1) = 0{,}53, \quad p(A_2/A_1) = 0{,}9, \quad p(A_2/B_1) = 0{,}2
$$

### Formule des probabilités totales

$$
p(A_2) = p(A_1) \times p(A_2/A_1) + p(B_1) \times p(A_2/B_1)
$$

$$
p(A_2) = 0{,}47 \times 0{,}9 + 0{,}53 \times 0{,}2 = \boxed{0{,}529}
$$

## 4. Formules du problème

### Partie A : la fonction $g$

$$
g(x) = \frac{e^{x}}{1 + 2e^{x}} - \ln(1 + 2e^{x}), \qquad g'(x) = -\frac{e^{x} + 4e^{2x}}{(1 + 2e^{x})^{2}} < 0
$$

$$
\lim_{x \to -\infty} g(x) = 0, \qquad \lim_{x \to +\infty} g(x) = -\infty \;\\Longrightarrow\\; \forall x \in \mathbb{R},\; g(x) < 0
$$

### Partie B : la fonction $f$

$$
f(x) = \begin{cases} e^{-2x}\ln(1 + 2e^{x}) & x \geqslant 0 \\ x + \ln\left|\dfrac{3x - 3}{x + 1}\right| & x < 0 \end{cases}
$$

**Limites :**

$$
\lim_{x \to 0^{-}} f(x) = \lim_{x \to 0^{+}} f(x) = f(0) = \ln 3
$$

$$
\lim_{x \to +\infty} f(x) = 0, \qquad \lim_{x \to -\infty} f(x) = -\infty, \qquad \lim_{x \to -1} f(x) = +\infty
$$

**Changement de variable $t = 1 + 2e^{x}$ :**

$$
e^{-2x} = \frac{4}{(t - 1)^{2}} \;\\Longrightarrow\\; f = \frac{4t}{(t - 1)^{2}} \times \frac{\ln t}{t} \;\\Longrightarrow\\; \lim_{t \to +\infty} f = 0
$$

**Dérivées :**

$$
f'(x) = 2e^{-2x}g(x) < 0 \quad (x > 0), \qquad f'(x) = 1 + \frac{2}{x^{2} - 1} = \frac{x^{2} + 1}{x^{2} - 1} \quad (x < 0)
$$

**Asymptotes de $(C_f)$ :**

$$
x = -1 \;(\text{verticale}), \qquad y = 0 \;(\text{horizontale en } +\infty), \qquad y = x + \ln 3 \;(\text{oblique en } -\infty)
$$

**Dérivabilité en 0 :**

$$
f'_g(0) = -1, \qquad f'_d(0) = -2\ln 3 + \frac{2}{3} \simeq -1{,}53 \;\\Longrightarrow\\; f \text{ non dérivable en } 0
$$

### Partie C : la réciproque $h^{-1}$

$$
h = f_{|]-\infty\,;\,-1[} \text{ croissante} \;\\Longrightarrow\\; h : ]-\infty\,;\,-1[ \xrightarrow{\;\sim\;} \mathbb{R}
$$

$$
\text{Asymptotes de } (C_{h^{-1}}) : \boxed{y = x - \ln 3} \text{ et } \boxed{y = -1}
$$

## 5. Méthodes et barème

- **Complexes (Ex. 1)** : un calcul de $P(z_0)$ coûte 0,25 pt — fais-le toujours. Pour les racines, cherche d'abord une racine carrée de $\Delta'$ sous la forme $a + bi$. La nature d'un triangle : distances d'abord, Pythagore ensuite.
- **Sondage (Ex. 2)** : traduis **chaque phrase** en probabilité avant tout calcul (1,5 pt sur 4 sont attribués à cette traduction), pose l'arbre, applique la formule des probabilités totales, termine par une phrase de conclusion en nombres (« 529 sur 1000 : on confirme »).
- **Problème** : chaque question est indépendante. Ne jamais sauter : les questions « montrer que $f'(x) = \ldots$ » sont des points faciles.
- **Valeur absolue** : avant de dériver, écris toujours l'expression **sans** valeur absolue en distinguant les cas de signe.
- **Dérivabilité en un point** : calcule la dérivée à gauche (définition) et la dérivée à droite **séparément**, compare, puis donne la conclusion géométrique (demi-tangentes).
- **Asymptotes** : en $+\infty$ et $-\infty$ (horizontale : limite de $f$ ; oblique : limite de $f(x) - (ax+b)$), aux bornes (verticale : limite infinie).
- **Réciproque** : image la courbe par $y = x$ ; les asymptotes se transforment aussi (vertical ↔ horizontal, $y = ax+b \to y = \frac{x}{a} - \frac{b}{a}$).

## 6. Conventions de rédaction

- Les résultats finaux sont **encadrés** et portent l'unité quand il y en a une (cm, cm²).
- Les arguments s'écrivent avec la mention $[2\pi]$ ; les valeurs approchées avec la virgule française ($0{,}529$, $1{,}10$).
- Une démonstration exige **une phrase de conclusion** : « Par suite… ».
- Les tableaux de variations doivent mentionner les asymptotes par un tiret « — » dans la colonne concernée.
