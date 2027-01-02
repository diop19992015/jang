---
titre: Applications affines et applications affines par intervalles
accroche: Programme officiel — Activités numériques.
ordre: 2
duree: 90
demo: false
objectifs:
  - Reconnaître et écrire une application affine y = ax + b
  - Construire le graphe d’une application affine et lire son sens de variation
  - Déterminer images et antécédents sur un intervalle
  - Résoudre un problème par une application affine
---

## L’essentiel du chapitre

:::formule Application affine
$$
y = ax + b
$$
$a$ : coefficient directeur (pente) · $b$ : terme constant (ordonnée à l’origine, point d’abscisse $0$).
:::

:::formule Sens de variation
$$
a > 0 \implies \text{croissante} \qquad a < 0 \implies \text{décroissante} \qquad a = 0 \implies \text{constante}
$$
:::

:::formule Image et antécédent
- Image de $c$ : on remplace $x$ par $c$ dans $y = ax+b$.
- Antécédent de $y_0$ : $ax + b = y_0$, donc
$$
x = \frac{y_0 - b}{a}
$$
:::

:::formule Déterminer $a$ et $b$
$$
a = \frac{f(x_2) - f(x_1)}{x_2 - x_1} \qquad b = f(x_1) - ax_1
$$
:::

:::formule Sur un intervalle
Si $a > 0$ et $x \in [c\,; d]$, alors $y \in [f(c)\,; f(d)]$.
Si $a < 0$, alors $y \in [f(d)\,; f(c)]$ (bornes inversées).
:::

:::formule Applications par intervalles
On applique **l’expression de la tranche** dans laquelle se trouve $x$ :
$$
P(x) = 750x \ (0 \leqslant x \leqslant 20) \qquad P(x) = 15000 + 700(x-20) \ (x > 20)
$$
:::

:::formule Valeur absolue
$$
|x| = x \ (x \geqslant 0) \qquad |x| = -x \ (x < 0)
$$
Exemple : $|x - 2| + 1 = x - 1$ si $x \geqslant 2$ et $-x + 3$ si $x < 2$.
:::

## Méthode express

1. **Reconnaître** : la forme est-elle $ax + b$ ? Si oui, lire $a$ et $b$.
2. **Table de valeurs** : calculer $ax+b$ pour chaque $x$ choisi.
3. **Graphe** : reporter $A(0\,; b)$ et un second point, tracer la droite.
4. **Variation** : regarder **uniquement** le signe de $a$.
5. **Image** : remplacer $x$. **Antécédent** : résoudre $ax+b = y_0$.
6. **Problème** : écrire $y = ax+b$, déterminer $a$ et $b$ avec les données, calculer, conclure avec l’unité.

:::erreur Les erreurs qui coûtent des points
1. Oublier le terme constant $b$ (prise en charge, fixe, ordonnée à l’origine).
2. Confondre image et antécédent : « image » = calcul direct, « antécédent » = équation.
3. Se tromper de sens de variation en regardant $b$ au lieu du signe de $a$.
4. Inverser les bornes de l’image d’un intervalle quand $a < 0$.
5. Utiliser la mauvaise expression d’une application par intervalles.
6. Donner une réponse sans unité (FCFA, km, mm) ou sans phrase de conclusion.
:::

## Vocabulaire

- **Application affine** : application de la forme $y = ax + b$.
- **Coefficient directeur $a$** : variation de $y$ quand $x$ augmente de $1$ (pente de la droite).
- **Terme constant $b$** : valeur de $y$ pour $x = 0$, ordonnée à l’origine.
- **Table de valeurs** : tableau donnant les images des $x$ choisis.
- **Graphe** : courbe (ici une droite) représentant l’application dans un repère.
- **Croissante / décroissante** : $y$ augmente / diminue quand $x$ augmente.
- **Image** : valeur de $y$ obtenue pour une valeur donnée de $x$.
- **Antécédent** : valeur de $x$ qui donne une valeur donnée de $y$.
- **Application linéaire** : application affine avec $b = 0$ ($y = ax$).
- **Application par intervalles** : expression différente selon la tranche de $x$.
- **Valeur absolue** $|x|$ : distance de $x$ à zéro.
