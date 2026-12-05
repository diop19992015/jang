---
titre: Sujet type BAC — Lignes trigonométriques
difficulte: 3
type: bac
annee: 2023
indices:
  - Applique la règle des signes du quadrant avant toute calcul de valeur.
  - Utilise l'identité cos² + sin² = 1 pour faire des vérifications.
  - Dans le triangle, nomme bien l'opposé et l'adjacent par rapport à l'angle donné.
---

## Énoncé

**Partie A — Valeurs trigonométriques**

1. Calculer avec justification du signe :
   a) $\sin\dfrac{5\pi}{6}$ ; b) $\cos\dfrac{5\pi}{3}$ ; c) $\tan\dfrac{3\pi}{4}$

2. Soit $\alpha$ un angle tel que $\sin\alpha=\dfrac{3}{5}$ et $\alpha$ appartient au deuxième quadrant.
   a) Calculer $\cos\alpha$.
   b) Calculer $\tan\alpha$.
   c) Calculer $\cos(\alpha+\pi)$ et $\sin(-\alpha)$.

**Partie B — Application géométrique**

Un lampadaire de la corniche de Dakar éclaire une route. Le sommet du lampadaire est en $A$, le pied du mât en $B$, et un point de la route est en $C$. On sait que $AB=9$ m, que $\widehat{BCA}=30°$ et que l’angle en $B$ est droit.

3. Justifier que le triangle $ABC$ est rectangle en $B$ et calculer la longueur $AC$.
4. Calculer $BC$.
5. Calculer $\cos\widehat{CAB}$ et $\sin\widehat{CAB}$.

**Partie C — Identité trigonométrique**

6. Si $\cos\alpha=\dfrac{\sqrt{5}}{3}$ avec $\alpha$ dans le premier quadrant, calculer $\sin\alpha$ puis $\tan\alpha$.

## Solution

**Partie A**

**1.** a) $\dfrac{5\pi}{6}$ est dans le 2e quadrant, sinus positif, angle associé $\pi-\dfrac{5\pi}{6}=\dfrac{\pi}{6}$ :

$$
\sin\frac{5\pi}{6}=\sin\frac{\pi}{6}=\frac{1}{2}.
$$

b) $\dfrac{5\pi}{3}$ est dans le 4e quadrant ($3\pi/2<5\pi/3<2\pi$), cosinus positif. Angle associé : $2\pi-\dfrac{5\pi}{3}=\dfrac{\pi}{3}$ :

$$
\cos\frac{5\pi}{3}=\cos\frac{\pi}{3}=\frac{1}{2}.
$$

c) $\dfrac{3\pi}{4}$ est dans le 2e quadrant, tangente négative, angle associé $\dfrac{\pi}{4}$ :

$$
\tan\frac{3\pi}{4}=-\tan\frac{\pi}{4}=-1.
$$

**2.** $\alpha$ est dans le 2e quadrant : $\cos\alpha<0$.

a) Identité $\cos^2\alpha+\sin^2\alpha=1$ :

$$
\cos^2\alpha=1-\sin^2\alpha=1-\frac{9}{25}=\frac{16}{25},
$$

donc $\cos\alpha=\pm\dfrac{4}{5}$, et comme $\alpha$ est dans le 2e quadrant :

$$
\cos\alpha=-\frac{4}{5}.
$$

b) $\tan\alpha=\dfrac{\sin\alpha}{\cos\alpha}=\dfrac{3/5}{-4/5}=-\dfrac{3}{4}$.

c) Angles associés :

$$
\cos(\alpha+\pi)=-\cos\alpha=\frac{4}{5}, \qquad
\sin(-\alpha)=-\sin\alpha=-\frac{3}{5}.
$$

**Partie B**

**3.** L’angle $\widehat{ABC}$ est droit par hypothèse : le triangle $ABC$ est donc rectangle en $B$. L’hypoténuse est le côté opposé à l’angle droit, soit $[AC]$.

Relation métrique dans le triangle rectangle :

$$
AC=\frac{AB}{\sin\widehat{C}}=\frac{9}{\sin30°}=\frac{9}{1/2}=18 \text{ m}.
$$

**4.** Dans le triangle rectangle en $B$, pour l’angle $\widehat{C}=30°$ :

$$
\tan\widehat{C}=\frac{AB}{BC} \iff \tan30°=\frac{9}{BC} \iff \frac{\sqrt{3}}{3}=\frac{9}{BC}.
$$

Donc

$$
BC=\frac{9}{\sqrt{3}/3}=\frac{27}{\sqrt{3}}=9\sqrt{3} \approx 15{,}6 \text{ m}.
$$

Autre méthode : $BC=\sqrt{AC^2-AB^2}=\sqrt{324-81}=\sqrt{243}=9\sqrt{3}$ m.

**5.** Pour l’angle $\widehat{CAB}$ (en $A$) :

- adjacent $=AB=9$,
- opposé $=BC=9\sqrt{3}$,
- hypoténuse $=AC=18$.

$$
\cos\widehat{CAB}=\frac{9}{18}=\frac{1}{2}, \qquad
\sin\widehat{CAB}=\frac{9\sqrt{3}}{18}=\frac{\sqrt{3}}{2}.
$$

Cohérence : $\widehat{CAB}=60°$, car les angles aigus d’un triangle rectangle sont complémentaires ($90°-30°=60°$). ✔

**Partie C**

**6.** $\alpha$ est dans le premier quadrant : $\sin\alpha>0$.

$$
\sin^2\alpha=1-\cos^2\alpha=1-\frac{5}{9}=\frac{4}{9},
$$

donc $\sin\alpha=\sqrt{\dfrac{4}{9}}=\dfrac{2}{3}$ (racine positive).

$$
\tan\alpha=\frac{\sin\alpha}{\cos\alpha}=\frac{2/3}{\sqrt{5}/3}=\frac{2}{\sqrt{5}}=\frac{2\sqrt{5}}{5}.
$$

:::remarque Ce que le correcteur attend
- Justification des signes pour chaque angle associé (1,5 points).
- Utilisation de $\cos^2+\sin^2=1$ avec le bon signe (1,5 points).
- Identification de l’hypoténuse et relations métriques (1,5 points).
- Valeurs de cosinus et sinus avec vérification de cohérence (1 point).
- Calcul de $\tan$ rationalisé (0,5 point).
:::
