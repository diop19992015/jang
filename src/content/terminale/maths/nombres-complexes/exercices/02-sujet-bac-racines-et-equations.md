---
titre: Sujet type BAC — Puissances, racines n-ièmes et équation du second degré
difficulte: 3
type: bac
annee: 2023
indices:
  - Écris z sous forme exponentielle avant tout calcul de puissance.
  - Pour z³ = 8i, écris 8i sous la forme r e^{iθ} puis fais varier k de 0 à 2.
  - Pour l'équation du second degré, calcule d'abord Δ : s'il est négatif, les solutions sont conjuguées.
---

## Énoncé

On considère le complexe $z = \sqrt{3} + i$.

**Partie A — Forme exponentielle et puissance**

1. Déterminer le module et l'argument principal de $z$, puis écrire $z$ sous forme exponentielle.
2. Calculer $z^6$ à l'aide de la formule de Moivre, puis vérifier le résultat en passant par la forme algébrique.

**Partie B — Racines n-ièmes**

3. Résoudre dans $\mathbb{C}$ l'équation $z^3 = 8i$.

**Partie C — Équation du second degré**

4. Résoudre dans $\mathbb{C}$ l'équation $w^2 - 4w + 13 = 0$.
5. On sait que $2 + i$ est une solution de l'équation $w^2 + aw + 5 = 0$, où $a$ est un réel. Déterminer la valeur de $a$, puis donner l'autre solution de l'équation.

**Partie D — Combinaison des deux parties**

6. Soit $u$ l'une des solutions de $z^3 = 8i$ dont l'argument principal est compris entre $0$ et $\dfrac{\pi}{2}$. Écrire $u$ sous forme algébrique, puis calculer $u^2 + 4$.

## Solution

**Partie A**

**1.** Module de $z = \sqrt{3} + i$ :

$$
|z| = \sqrt{(\sqrt{3})^2 + 1^2} = \sqrt{3 + 1} = 2.
$$

Argument : $\cos\theta = \dfrac{\sqrt{3}}{2}$ et $\sin\theta = \dfrac{1}{2}$, avec le point $(\sqrt{3}\,;\,1)$ dans le premier quadrant, donc

$$
\operatorname{Arg}(z) = \frac{\pi}{6} \quad \text{(dans } ]\!-\pi\,;\,\pi]\text{)}.
$$

Forme exponentielle :

$$
z = 2\,e^{i\pi/6}.
$$

**2.** Par la formule de Moivre :

$$
z^6 = 2^6\,e^{i \cdot 6 \cdot \pi/6} = 64\,e^{i\pi} = 64(\cos\pi + i\sin\pi) = -64.
$$

Vérification en forme algébrique : $z^2 = 3 + 2i\sqrt{3} - 1 = 2 + 2i\sqrt{3}$, puis

$$
z^4 = (z^2)^2 = (2 + 2i\sqrt{3})^2 = 4 + 8i\sqrt{3} - 12 = -8 + 8i\sqrt{3},
$$

$$
z^6 = z^4 \cdot z^2 = (-8 + 8i\sqrt{3})(2 + 2i\sqrt{3}) = -16 - 16i\sqrt{3} + 16i\sqrt{3} + 16i^2 \cdot 3 = -16 - 48 = -64.
$$

Les deux calculs concordent : $z^6 = -64$.

**Partie B**

**3.** On écrit $8i = 8\,e^{i\pi/2}$ (module $8$, argument $\dfrac{\pi}{2}$). Les trois racines cubiques ont pour module $8^{1/3} = 2$ et pour arguments $\dfrac{\pi/2 + 2k\pi}{3}$ avec $k = 0, 1, 2$ :

- $k = 0$ : $u_0 = 2\,e^{i\pi/6} = 2\left(\dfrac{\sqrt{3}}{2} + i\dfrac{1}{2}\right) = \sqrt{3} + i$ ;
- $k = 1$ : $u_1 = 2\,e^{i(\pi/2 + 2\pi)/3} = 2\,e^{i5\pi/6} = 2\left(-\dfrac{\sqrt{3}}{2} + i\dfrac{1}{2}\right) = -\sqrt{3} + i$ ;
- $k = 2$ : $u_2 = 2\,e^{i(\pi/2 + 4\pi)/3} = 2\,e^{i3\pi/2} = 2(0 - i) = -2i$.

L'équation $z^3 = 8i$ admet donc les trois solutions $z = \sqrt{3} + i$, $z = -\sqrt{3} + i$ et $z = -2i$.

(Contrôle : $(\sqrt{3}+i)^2 = 2 + 2i\sqrt{3}$, donc $(\sqrt{3}+i)^3 = (2+2i\sqrt{3})(\sqrt{3}+i) = 2\sqrt{3} + 2i + 6i + 2i^2\sqrt{3} = 2\sqrt{3} + 8i - 2\sqrt{3} = 8i$ ✓.)

**Partie C**

**4.** Le trinôme $w^2 - 4w + 13$ a des coefficients réels, de discriminant

$$
\Delta = 16 - 52 = -36 < 0.
$$

Les deux solutions sont conjuguées :

$$
w = \frac{4 \pm i\sqrt{36}}{2} = \frac{4 \pm 6i}{2} = 2 \pm 3i.
$$

Vérification pour $w = 2 + 3i$ : $w^2 = 4 + 12i - 9 = -5 + 12i$, donc $w^2 - 4w + 13 = -5 + 12i - 8 - 12i + 13 = 0$ ✓.

**5.** L'équation $w^2 + aw + 5 = 0$ a des coefficients réels ($a$ est réel) : ses solutions non réelles viennent donc par paires conjuguées. Comme $2 + i$ en est une solution, l'autre solution est $\overline{2+i} = 2 - i$.

On vérifie le produit : $(2+i)(2-i) = 4 + 1 = 5$ ✓, ce qui correspond bien au terme constant $5$ du trinôme.

Par Viète, la somme des solutions vaut $-a$ :

$$
(2 + i) + (2 - i) = 4 = -a \quad \Longrightarrow \quad a = -4.
$$

L'équation est donc $w^2 - 4w + 5 = 0$, dont les deux solutions sont $2 + i$ et $2 - i$.

**Partie D**

**6.** L'argument de $u$ vaut $\dfrac{\pi/2 + 2k\pi}{3}$ ; celui qui tombe dans $\left[0\,;\,\dfrac{\pi}{2}\right[$ est obtenu pour $k = 0$, soit $\dfrac{\pi}{6}$. Donc

$$
u = 2\,e^{i\pi/6} = \sqrt{3} + i.
$$

(On retrouve $z$ du début du sujet.) Alors

$$
u^2 = (\sqrt{3} + i)^2 = 3 + 2i\sqrt{3} - 1 = 2 + 2i\sqrt{3},
$$

$$
u^2 + 4 = 6 + 2i\sqrt{3}.
$$

:::remarque Barème indicatif (10 points)
Partie A : 3 points ($1{,}5 + 1{,}5$). Partie B : 2 points. Partie C : 3 points ($1{,}5 + 1{,}5$). Partie D : 2 points. Oublier un des trois facteurs $e^{i2k\pi/3}$ à la question 3 fait perdre la moitié des points ; l'argument hors de $]\!-\pi\,;\,\pi]$ à la question 1 annule le début de la question 2 ; donner $a$ sans justifier par la somme des solutions (Viète) perd le point de la question 5.
:::
