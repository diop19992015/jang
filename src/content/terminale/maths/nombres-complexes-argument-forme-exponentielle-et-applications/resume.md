---
titre: "Nombres complexes : argument, forme exponentielle et applications"
accroche: Argument et notation r e^(iθ) · Formule de Moivre, racines n-ièmes · Équations du second degré dans ℂ · Applications z ↦ az + b en géométrie
series: S1, S3, STIDD
ordre: 17
duree: 45
demo: false
statut: publie
objectifs:
  - Argument et notation r e^(iθ)
  - Formule de Moivre, racines n-ièmes
  - Équations du second degré dans ℂ
  - Applications z ↦ az + b en géométrie
partie: Algèbre
source: https://samacours.com/programmes/terminale/mathematiques
---

## L'essentiel du chapitre

:::formule Argument et forme exponentielle
Pour $z \neq 0$, avec $r = |z|$ et $\theta$ tel que $\cos\theta = \dfrac{x}{r}$, $\sin\theta = \dfrac{y}{r}$ :

$$
z = r(\cos\theta + i\sin\theta) = r\,e^{i\theta}, \qquad e^{i\theta} = \cos\theta + i\sin\theta
$$

L'argument principal $\operatorname{Arg}(z)$ est pris dans $]\!-\pi\,;\,\pi]$ ; tous les arguments sont $\operatorname{Arg}(z) + 2k\pi$.
:::

:::formule Calculs d'arguments
$$
\arg(z_1 z_2) = \arg z_1 + \arg z_2 \ (\text{mod } 2\pi), \qquad \arg(z^n) = n\,\arg z \ (\text{mod } 2\pi)
$$

$\arg(\overline{z}) = -\arg(z)$ et $\arg\left(\dfrac{z_1}{z_2}\right) = \arg z_1 - \arg z_2 \ (\text{mod } 2\pi)$.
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

Les $n$ solutions ont le même module $r^{1/n}$, arguments en progression de raison $\dfrac{2\pi}{n}$ : sommets d'un polygone régulier.
:::

:::formule Équation du second degré à coefficients réels
Si $\Delta = b^2 - 4ac < 0$, les solutions de $az^2+bz+c=0$ sont conjuguées :

$$
z = \frac{-b \pm i\sqrt{-\Delta}}{2a}
$$
:::

:::formule Transformation $z \mapsto az + b$
Avec $a = \rho\,e^{i\varphi}$ : rotation d'angle $\varphi$ autour de $O$, puis homothétie de rapport $\rho$, puis translation du vecteur d'affixe $b$ — une **similitude directe**.

Si $a \neq 1$ : centre $\omega = \dfrac{b}{1-a}$, rapport $|a|$, angle $\operatorname{Arg}(a)$ ; rotation si $|a| = 1$, homothétie si $a$ réel. Si $a = 1$ : translation.

Cas particuliers : $e^{i\varphi}z$ = rotation de centre $O$ ; $-z$ = symétrie centrale de centre $O$ ; $\rho z$ = homothétie de centre $O$ ; $z+b$ = translation.
:::

## Méthode express

1. **Trouver $\operatorname{Arg}(z)$** : calculer $r = |z|$, $\cos\theta = x/r$, $\sin\theta = y/r$, puis choisir l'angle dans $]\!-\pi\,;\,\pi]$ selon le quadrant.
2. **Passer en exponentielle** : $z = r\,e^{i\theta}$ avec $r = |z|$ et $\theta = \operatorname{Arg}(z)$.
3. **Calculer $z^n$** : $(r e^{i\theta})^n = r^n e^{in\theta}$, puis revenir à la forme algébrique si besoin.
4. **Résoudre $z^n = a$** : écrire $a = |a| e^{i\operatorname{Arg}(a)}$, puis $u_k = |a|^{1/n} e^{i(\operatorname{Arg}(a)+2k\pi)/n}$ pour $k = 0, \dots, n-1$.
5. **Résoudre $az^2+bz+c=0$ avec $\Delta < 0$** : $z = \dfrac{-b \pm i\sqrt{-\Delta}}{2a}$ (solutions conjuguées).
6. **Reconnaître $z \mapsto az+b$** : si $a = 1$, translation ; sinon centre $\omega = \dfrac{b}{1-a}$, rapport $|a|$, angle $\operatorname{Arg}(a)$.

:::erreur Les erreurs qui coûtent des points
- Donner $\operatorname{Arg}(z)$ hors de $]\!-\pi\,;\,\pi]$ (par exemple $+\dfrac{5\pi}{4}$ au lieu de $-\dfrac{3\pi}{4}$).
- Oublier des racines : $z^n = a$ a toujours $n$ solutions ($k$ va de $0$ à $n-1$).
- Écrire que $\arg(z_1z_2) = \arg z_1 + \arg z_2$ **sans** le mot « modulo $2\pi$ ».
- Traiter $\Delta < 0$ comme « pas de solution » : dans $\mathbb{C}$, il y a deux solutions conjuguées.
:::

## Vocabulaire

- **Argument** : angle $\theta$ tel que $z = r(\cos\theta + i\sin\theta)$ ; **argument principal** $\operatorname{Arg}(z) \in \,]\!-\pi\,;\,\pi]$.
- **Forme trigonométrique** : $r(\cos\theta + i\sin\theta)$.
- **Forme exponentielle** : $r\,e^{i\theta}$, avec $e^{i\theta} = \cos\theta + i\sin\theta$.
- **Formule de Moivre** : $(re^{i\theta})^n = r^ne^{in\theta}$.
- **Racine $n$-ième** : l'une des $n$ solutions de $z^n = a$.
- **Similitude directe** : composition d'une rotation, d'une homothétie et d'une translation ($z \mapsto az+b$).
