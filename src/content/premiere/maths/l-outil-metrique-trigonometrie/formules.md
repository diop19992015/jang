## Valeurs remarquables

:::formule Tableau des valeurs
| $x$ | $0$ | $\dfrac{\pi}{6}$ | $\dfrac{\pi}{4}$ | $\dfrac{\pi}{3}$ | $\dfrac{\pi}{2}$ | $\pi$ |
| --- | --- | --- | --- | --- | --- | --- |
| $\sin x$ | $0$ | $\dfrac{1}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{\sqrt{3}}{2}$ | $1$ | $0$ |
| $\cos x$ | $1$ | $\dfrac{\sqrt{3}}{2}$ | $\dfrac{\sqrt{2}}{2}$ | $\dfrac{1}{2}$ | $0$ | $-1$ |
:::

:::formule Identités fondamentales
$$
\sin^2 x + \cos^2 x = 1 \qquad \tan x = \frac{\sin x}{\cos x} \quad (\cos x \neq 0)
$$
:::

:::remarque Symétries et périodes
- $\sin(-x) = -\sin x$ ; $\cos(-x) = \cos x$ ;
- $\sin(\pi - x) = \sin x$ ; $\cos(\pi - x) = -\cos x$ ;
- $\sin\left(\dfrac{\pi}{2} - x\right) = \cos x$ ; $\cos\left(\dfrac{\pi}{2} - x\right) = \sin x$ ;
- périodes : $2\pi$ pour $\sin$ et $\cos$, $\pi$ pour $\tan$.
:::

## Formules d'addition

:::formule Sinus
$$
\boxed{\sin(a + b) = \sin a \cos b + \cos a \sin b} \qquad \boxed{\sin(a - b) = \sin a \cos b - \cos a \sin b}
$$
:::

:::formule Cosinus
$$
\boxed{\cos(a + b) = \cos a \cos b - \sin a \sin b} \qquad \boxed{\cos(a - b) = \cos a \cos b + \sin a \sin b}
$$
:::

:::formule Tangente
$$
\tan(a + b) = \frac{\tan a + \tan b}{1 - \tan a \tan b} \qquad \tan(a - b) = \frac{\tan a - \tan b}{1 + \tan a \tan b}
$$
:::

:::formule Cas particuliers
$$
\sin\left(a + \frac{\pi}{2}\right) = \cos a \qquad \cos\left(a + \frac{\pi}{2}\right) = -\sin a
$$
$$
\sin(a + \pi) = -\sin a \qquad \cos(a + \pi) = -\cos a
$$
:::

:::exemple Calcul type
$\cos 75° = \cos(45° + 30°) = \dfrac{\sqrt{2}}{2} \cdot \dfrac{\sqrt{3}}{2} - \dfrac{\sqrt{2}}{2} \cdot \dfrac{1}{2} = \dfrac{\sqrt{6} - \sqrt{2}}{4}$.
:::

## Duplication et linéarisation

:::formule Duplication
$$
\boxed{\sin 2a = 2\sin a \cos a} \qquad \boxed{\cos 2a = \cos^2 a - \sin^2 a = 2\cos^2 a - 1 = 1 - 2\sin^2 a}
$$
$$
\tan 2a = \frac{2\tan a}{1 - \tan^2 a}
$$
:::

:::formule Linéarisation (carrés)
$$
\boxed{\sin^2 a = \frac{1 - \cos 2a}{2}} \qquad \boxed{\cos^2 a = \frac{1 + \cos 2a}{2}}
$$
:::

:::formule Linéarisation inverse (produits)
$$
\sin a \cos b = \frac{\sin(a+b) + \sin(a-b)}{2} \qquad \cos a \cos b = \frac{\cos(a-b) + \cos(a+b)}{2}
$$
$$
\sin a \sin b = \frac{\cos(a-b) - \cos(a+b)}{2}
$$
:::

:::remarque Choix de la formule de duplication
$\sin a$ connu $\Rightarrow \cos 2a = 1 - 2\sin^2 a$ ; $\cos a$ connu $\Rightarrow \cos 2a = 2\cos^2 a - 1$. On choisit la forme qui évite tout calcul supplémentaire.
:::

## Équations trigonométriques

:::formule Solutions générales
| Équation | Condition | Solutions ($k \in \mathbb{Z}$) |
| --- | --- | --- |
| $\sin x = a$ | $\lvert a\rvert \leq 1$ | $x = \arcsin a + 2k\pi$ ou $x = \pi - \arcsin a + 2k\pi$ |
| $\cos x = a$ | $\lvert a\rvert \leq 1$ | $x = \pm\arccos a + 2k\pi$ |
| $\tan x = a$ | $a \in \mathbb{R}$ | $x = \arctan a + k\pi$ |
:::

:::formule Solutions remarquables
$$
\sin x = \frac{1}{2} \Rightarrow x = \frac{\pi}{6} + 2k\pi \ \text{ou} \ \frac{5\pi}{6} + 2k\pi \qquad \cos x = \frac{1}{2} \Rightarrow x = \pm\frac{\pi}{3} + 2k\pi
$$
$$
\cos x = -1 \Rightarrow x = \pi + 2k\pi \qquad \tan x = 1 \Rightarrow x = \frac{\pi}{4} + k\pi
$$
:::

:::methode Méthode en 4 étapes
1. Ramener à une seule fonction ($\sin$, $\cos$ ou $\tan$).
2. Vérifier $\lvert a \rvert \leq 1$ (sinon : aucune solution).
3. Écrire **toutes** les familles avec $k \in \mathbb{Z}$.
4. Filtrer dans l'intervalle donné si nécessaire.
:::

:::erreur Pièges des équations
- Oublier la deuxième famille du sinus.
- Mélanger le signe $\pm$ (cosinus) et le complément $\pi - a$ (sinus).
- Période $2k\pi$ au lieu de $k\pi$ pour la tangente.
- Diviser une équation par $\sin x$ ou $\cos x$ en oubliant le cas où cette fonction s'annule.
:::

## Inéquations trigonométriques

:::methode Résoudre une inéquation
1. Résoudre l'équation associée (bornes).
2. Étudier le signe de chaque membre entre les bornes (cercle trigonométrique ou tableau).
3. Réunir les intervalles vérifiant l'inéquation.
4. Périodiser par $2k\pi$ si l'énoncé le demande.
:::

:::exemple $\cos x \geq \dfrac{1}{2}$ sur $[0\,;2\pi[$

Bornes : $x = \dfrac{\pi}{3}$ et $x = \dfrac{5\pi}{3}$. Solution : $x \in \left[0\,;\,\dfrac{\pi}{3}\right] \cup \left[\dfrac{5\pi}{3}\,;\,2\pi\right[$.
:::

:::remarque Sens des intervalles
Un $\leq$ (ou $\geq$) donne des intervalles **fermés** aux bornes ; un $<$ (ou $>$) les donne **ouverts**. Toujours vérifier si la borne appartient à la solution.
:::

## À mémoriser absolument

- Le tableau des valeurs remarquables de $\sin$ et $\cos$ en $0$, $\dfrac{\pi}{6}$, $\dfrac{\pi}{4}$, $\dfrac{\pi}{3}$, $\dfrac{\pi}{2}$.
- $\sin(a+b)$, $\cos(a+b)$ : signes $+$ pour le sinus, $-$ pour le cosinus.
- $\cos 2a$ : trois formes ; $\sin^2 a = \dfrac{1 - \cos 2a}{2}$, $\cos^2 a = \dfrac{1 + \cos 2a}{2}$.
- Solutions : sinus $= a$ et $\pi - a$ ; cosinus $= \pm a$ ; tangente $= a + k\pi$.
- Toujours $k \in \mathbb{Z}$, toujours $\lvert a \rvert \leq 1$ pour $\sin$ et $\cos$.
