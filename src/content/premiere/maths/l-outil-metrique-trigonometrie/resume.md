---
titre: "L’outil métrique : trigonométrie"
accroche: Formules d’addition, de duplication, de linéarisation · Équations et inéquations trigonométriques
series: S2, S4, S5
ordre: 48
duree: 45
demo: false
statut: publie
objectifs:
  - Formules d’addition, de duplication, de linéarisation
  - Équations et inéquations trigonométriques
partie: Géométrie
source: https://samacours.com/programmes/premiere/mathematiques
---

## L’essentiel du chapitre

:::formule Formules d'addition
$$
\sin(a \pm b) = \sin a \cos b \pm \cos a \sin b
$$
$$
\cos(a \pm b) = \cos a \cos b \mp \sin a \sin b
$$
$$
\tan(a \pm b) = \frac{\tan a \pm \tan b}{1 \mp \tan a \tan b}
$$
:::

:::formule Duplication
$$
\sin 2a = 2\sin a \cos a \qquad \cos 2a = \cos^2 a - \sin^2 a = 2\cos^2 a - 1 = 1 - 2\sin^2 a
$$
$$
\tan 2a = \frac{2\tan a}{1 - \tan^2 a}
$$
:::

:::formule Linéarisation
$$
\boxed{\sin^2 a = \frac{1 - \cos 2a}{2}} \qquad \boxed{\cos^2 a = \frac{1 + \cos 2a}{2}}
$$

Produits $\to$ sommes : $\sin a \cos b = \dfrac{\sin(a+b) + \sin(a-b)}{2}$.
:::

:::formule Familles de solutions
- $\sin x = a \in [-1\,;\,1]$ : $x = \arcsin a + 2k\pi$ ou $x = \pi - \arcsin a + 2k\pi$ ;
- $\cos x = a \in [-1\,;\,1]$ : $x = \pm\arccos a + 2k\pi$ ;
- $\tan x = a$ : $x = \arctan a + k\pi$ ($k \in \mathbb{Z}$).
:::

:::formule Identités utiles
$$
\sin^2 x + \cos^2 x = 1 \qquad \sin(\pi - x) = \sin x \qquad \cos(\pi - x) = -\cos x
$$
$$
\sin\left(\frac{\pi}{2} - x\right) = \cos x \qquad \cos(-x) = \cos x \qquad \sin(-x) = -\sin x
$$
:::

## Méthode express

1. **Valeurs remarquables** : $0$, $\dfrac{\pi}{6}$, $\dfrac{\pi}{4}$, $\dfrac{\pi}{3}$, $\dfrac{\pi}{2}$ — les connaître par cœur.
2. **Formule** : repérer l'angle ($75° = 45° + 30°$, $2a$ pour un carré…) puis écrire la bonne formule.
3. **Équation** : ramener à $\sin x = a$, $\cos x = a$ ou $\tan x = a$ ; vérifier $\lvert a\rvert \leq 1$.
4. **Toutes les familles** de solutions avec $k \in \mathbb{Z}$, puis filtrer sur l'intervalle donné.
5. **Inéquation** : résoudre l'équation associée pour les bornes, étudier le signe, réunir, périodiser.

:::erreur Les erreurs qui coûtent des points
1. $\sin(a+b) \neq \sin a + \sin b$ : jamais de « distributivité » sur le sinus.
2. Oublier la deuxième famille de solutions du sinus ($\pi - \arcsin a$).
3. Utiliser $\pm$ pour le sinus et $a$ / $\pi - a$ pour le cosinus (c'est l'inverse).
4. Période $2k\pi$ pour la tangente : elle vaut $k\pi$.
5. Oublier le signe $+$ du cosinus dans la linéarisation : $\cos^2 a = \dfrac{1 + \cos 2a}{2}$.
6. Conclure sur une inéquation sans étudier le signe : la courbe change de sens entre les bornes.
:::

## Vocabulaire

- **Formule d'addition** : exprimer le sinus ou le cosinus d'une somme ou d'une différence.
- **Duplication** : sinus ou cosinus de $2a$ à partir de $a$.
- **Linéarisation** : transformer un carré ou un produit en une somme (et inversement).
- **$\arcsin a$** : angle de $[-\frac{\pi}{2}\,;\,\frac{\pi}{2}]$ de sinus $a$.
- **$\arccos a$** : angle de $[0\,;\,\pi]$ de cosinus $a$.
- **Famille de solutions** : ensemble de toutes les solutions, paramétré par $k \in \mathbb{Z}$.
- **Valeur remarquable** : sinus ou cosinus de $\dfrac{\pi}{6}$, $\dfrac{\pi}{4}$, $\dfrac{\pi}{3}$… connu sans calcul.
- **Borne** : solution de l'équation associée qui délimite les intervalles d'une inéquation.
