# Repères et méthodes — BAC 2025 Mathématiques (série L)

> Formules du programme mobilisées par le sujet, barème et méthodes de résolution.

## 1. Grille de l'épreuve

| Partie | Barème | Ce qui est noté |
| --- | --- | --- |
| Exercice 1 (QCM) | **5 points** | 1 point par item **justifié** — la justification vaut autant que la réponse |
| Exercice 2 | **5 points** | Choix du modèle, calcul des coefficients, prévision à $10^{-2}$ |
| Problème | **10 points** | Limites + interprétations, dérivée, variations, tangente, tracé, primitive, aire |

Durée : **3 heures** ; coefficient **2**.

## 2. Formules du sujet

Limites remarquables :

$$
\lim_{x \to -\infty} e^x = 0, \qquad \lim_{x \to +\infty} \frac{\ln x}{x} = 0, \qquad \lim_{x \to -\infty} x e^x = 0
$$

Dérivée d'un produit (problème et item 2) :

$$
(uv)' = u'v + uv' \;\Rightarrow\; (x e^x)' = e^x + x e^x = e^x(1+x)
$$

Suite géométrique (item 3) :

$$
u_n = u_0 \, q^n, \qquad u_{10} = 4 \times \left(\frac{1}{2}\right)^{10} = \frac{1}{256}
$$

Composition de fonctions (item 4) :

$$
(g \circ f)(x) = \frac{f(x) - 2}{f(x) + 1} = \frac{2x^2 - 1}{2(x^2 + 1)}
$$

Régression linéaire (exercice 2) :

$$
b = \frac{S_{xy}}{S_{xx}}, \qquad S_{xx} = \sum x_i^2 - n\bar{x}^2, \qquad S_{xy} = \sum x_i y_i - n\bar{x}\bar{y}, \qquad a = \bar{y} - b\bar{x}
$$

Primitive et aire (attention à l'unité du repère !) :

$$
\int_1^{\ln 4} (x e^x - 1)\,\mathrm{d}x = \Big[x e^x - e^x - x\Big]_1^{\ln 4} = 6\ln 2 - 3 \approx 1{,}16 \ \text{unités}^2
$$

$$
1 \ \text{unité}^2 = 4\ \text{cm}^2 \ \text{(unité 2 cm)} \;\Rightarrow\; \mathcal{A} \approx 4{,}64\ \text{cm}^2
$$

## 3. Méthodes pas à pas

### Justifier un item de QCM

1. Écrire la **définition** ou la **règle** utilisée (dérivée, limite, formule de suite).
2. Faire le calcul explicitement.
3. Comparer à chaque proposition, dire pourquoi les autres sont fausses.

### Modéliser un tableau (exercice 2)

$$
\text{nuage de points} \;\to\; \text{modèle justifié} \;\to\; \bar{x},\ \bar{y} \;\to\; S_{xx},\ S_{xy} \;\to\; a, b \;\to\; \text{prévision}
$$

### Étudier $f(x) = x e^x - 1$

$$
D_f \;\to\; \text{limites (} -1 \text{ en } -\infty\text{)} \;\to\; f'(x) = e^x(1+x) \;\to\; \text{variations} \;\to\; \text{tangente} \;\to\; \text{tracé} \;\to\; \text{primitive et aire}
$$

**Vérification permanente :** $e^x$ est toujours strictement positif, donc $f'(x)$ a le signe de $(1 + x)$.

## 4. Conventions et barème

- « Interpréter graphiquement » = **nommer une asymptote** ou un point particulier : une limite seule ne suffit pas.
- Le tableau de variations doit mentionner : limites aux bornes, sens de variation, valeur du minimum.
- L'aire se calcule avec une primitive **après** avoir vérifié le signe de f sur l'intervalle.
- Unité du repère : $1\ \text{cm} \to 1\ \text{unité}^2 = 1\ \text{cm}^2$ ; $2\ \text{cm} \to 1\ \text{unité}^2 = 4\ \text{cm}^2$.

## 5. Repère de contrôle rapide

| Manipulation | Résultat attendu |
| --- | --- |
| $\lim_{x \to -\infty}(e^x - x)$ | $+\infty$ |
| $(x^2 \ln x)'$ | $2x\ln x + x$ |
| $u_0 = 4$, $q = 1/2$ : $u_{10}$ | $1/256$ |
| $(g \circ f)(0)$ avec $f(x)=2x^2+1$, $g(x)=\frac{x-2}{x+1}$ | $-1/2$ |
| $f(x) = x e^x - 1$ : minimum | $-1 - 1/e \approx -1{,}37$ en $x = -1$ |
| Tangente en $x = 0$ | $y = x - 1$ |
| $\int_1^{\ln 4} f$ en cm² | $\approx 4{,}64$ |
