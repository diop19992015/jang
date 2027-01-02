---
titre: Nombres complexes
accroche: Forme algébrique et conjugué · Module, argument, forme trigonométrique · Moivre, racines n-ièmes, équations du second degré
series: S2, S4, S5
ordre: 43
duree: 45
demo: false
statut: publie
objectifs:
  - Forme algébrique et conjugué
  - Module, argument, forme trigonométrique
  - Moivre, racines n-ièmes, équations du second degré
partie: Algèbre et géométrie
source: https://samacours.com/programmes/terminale/mathematiques
---

## L'essentiel du chapitre

:::formule Forme algébrique et conjugué
$$
z = x + i\,y \ (i^2 = -1), \qquad \overline{z} = x - i\,y, \qquad z\,\overline{z} = |z|^2
$$

- $z = t \iff \operatorname{Re}(z) = \operatorname{Re}(t)$ et $\operatorname{Im}(z) = \operatorname{Im}(t)$ ;
- $z$ réel $\iff \overline{z} = z$ ; $z$ purement imaginaire $\iff \overline{z} = -z$ ;
- $\overline{z_1 z_2} = \overline{z_1}\,\overline{z_2}$ et $\overline{z_1 + z_2} = \overline{z_1} + \overline{z_2}$.
:::

:::formule Module
$$
|z| = \sqrt{x^2 + y^2}, \qquad |z_1 z_2| = |z_1|\,|z_2|, \qquad |z_1 + z_2| \leq |z_1| + |z_2|
$$

Division : $\dfrac{z_1}{z_2} = \dfrac{z_1\,\overline{z_2}}{|z_2|^2}$ pour $z_2 \neq 0$.
:::

:::formule Argument et forme trigonométrique
Pour $z \neq 0$, $r = |z|$ et $\theta$ tel que $\cos\theta = \dfrac{x}{r}$, $\sin\theta = \dfrac{y}{r}$ :
$$
z = r(\cos\theta + i\sin\theta) = r\,e^{i\theta}, \qquad \operatorname{Arg}(z) \in \,]\!-\pi\,;\,\pi]
$$

Propriétés modulo $2\pi$ : $\arg(z_1z_2) = \arg z_1 + \arg z_2$, $\arg(z^n) = n\arg z$, $\arg(\overline{z}) = -\arg z$.
:::

:::formule Formule de Moivre
$$
\big(r\,e^{i\theta}\big)^n = r^n\,e^{in\theta}, \qquad \big(\cos\theta + i\sin\theta\big)^n = \cos(n\theta) + i\sin(n\theta)
$$
:::

:::formule Racines $n$-ièmes de $z_0 = r\,e^{i\theta}$
$$
u_k = r^{1/n}\,e^{i(\theta + 2k\pi)/n}, \qquad k = 0, 1, \dots, n-1
$$

$n$ solutions, même module, arguments en progression de raison $\dfrac{2\pi}{n}$ : sommets d'un polygone régulier.
:::

:::formule Équation du second degré dans $\mathbb{C}$
$$
az^2 + bz + c = 0 \ (a \neq 0) \Rightarrow z = \frac{-b \pm \sqrt{\Delta}}{2a}, \qquad \Delta = b^2 - 4ac
$$

Coefficients réels et $\Delta < 0$ : $z = \dfrac{-b \pm i\sqrt{-\Delta}}{2a}$ (deux solutions conjuguées). Cas général : $z = \dfrac{-b \pm \delta}{2a}$ où $\delta^2 = \Delta$ ($\delta$ obtenu avec $x^2 - y^2 = \operatorname{Re}\Delta$, $x^2 + y^2 = |\Delta|$, $2xy = \operatorname{Im}\Delta$).
:::

:::formule Formules d'Euler
$$
\cos\theta = \frac{e^{i\theta} + e^{-i\theta}}{2}, \qquad \sin\theta = \frac{e^{i\theta} - e^{-i\theta}}{2i}
$$
:::

## Méthode express

1. **Identifier les parties** : $z = x + iy$, $\operatorname{Re}(z) = x$, $\operatorname{Im}(z) = y$ (des réels).
2. **Calculer un module** : $|z| = \sqrt{x^2+y^2}$ ; ou plus vite $|z_1z_2| = |z_1||z_2|$ quand c'est un produit.
3. **Diviser** : multiplier numérateur et dénominateur par le conjugué du dénominateur.
4. **Trouver $\operatorname{Arg}(z)$** : $r = |z|$, $\cos\theta = x/r$, $\sin\theta = y/r$, puis choisir $\theta$ dans $]\!-\pi\,;\,\pi]$ selon le quadrant.
5. **Calculer $z^n$** : passer en forme exponentielle, appliquer $r^n e^{in\theta}$, revenir à la forme algébrique si besoin.
6. **Résoudre $z^n = a$** : écrire $a = |a|e^{i\operatorname{Arg}(a)}$, puis $u_k = |a|^{1/n}e^{i(\operatorname{Arg}(a)+2k\pi)/n}$ pour $k = 0$ à $n-1$.
7. **Résoudre $az^2+bz+c=0$** : calculer $\Delta$ ; si $\Delta < 0$ et coefficients réels, $z = \dfrac{-b \pm i\sqrt{-\Delta}}{2a}$.

:::erreur Les erreurs qui coûtent des points
- Prendre $5i$ comme partie imaginaire de $3+5i$ au lieu de $5$.
- Donner $\operatorname{Arg}(z)$ hors de $]\!-\pi\,;\,\pi]$ (ex. $+\dfrac{5\pi}{4}$ au lieu de $-\dfrac{3\pi}{4}$).
- Oublier des racines : $z^n = a$ a toujours $n$ solutions.
- Écrire $\arg(z_1z_2) = \arg z_1 + \arg z_2$ sans « modulo $2\pi$ ».
- Traiter $\Delta < 0$ comme « pas de solution » au lieu de deux solutions conjuguées dans $\mathbb{C}$.
:::

## Vocabulaire

- **$i$** : unité imaginaire, solution de $i^2 = -1$.
- **Forme algébrique** : $z = x + iy$.
- **Partie réelle / partie imaginaire** : $\operatorname{Re}(z) = x$, $\operatorname{Im}(z) = y$ (réels).
- **Conjugué $\overline{z}$** : symétrique par rapport à l'axe des réels.
- **Module $|z|$** : distance à l'origine.
- **Argument** : angle $\theta$ avec $\cos\theta = x/r$, $\sin\theta = y/r$ ; **argument principal** $\operatorname{Arg}(z) \in \,]\!-\pi\,;\,\pi]$.
- **Forme trigonométrique** : $r(\cos\theta + i\sin\theta)$ ; **forme exponentielle** : $r\,e^{i\theta}$.
- **Formule de Moivre** : $(re^{i\theta})^n = r^ne^{in\theta}$.
- **Racine $n$-ième** : l'une des $n$ solutions de $z^n = a$.
