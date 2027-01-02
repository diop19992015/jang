---
titre: Termes généraux, sommes et reconnaissance de suites
difficulte: 1
type: entrainement
indices:
  - Calcule d’abord $u_{n+1} - u_n$ puis $\dfrac{u_{n+1}}{u_n}$ pour identifier le type de chaque suite.
  - Pour la somme arithmétique, cherche le dernier terme avant d’appliquer la formule.
  - Pour la somme géométrique, vérifie que $q \neq 1$ avant d’appliquer la formule.
---

## Énoncé

On considère les trois suites suivantes :

$$
(u_n) : u_0 = 7, \quad u_{n+1} = u_n - 4
$$
$$
(v_n) : v_0 = 5, \quad v_{n+1} = 2\,v_n
$$
$$
(w_n) : w_0 = 3, \quad w_1 = 9, \quad w_2 = 27, \quad w_3 = 81
$$

1. Dire, pour chacune des trois suites, si elle est arithmétique ou géométrique, et donner sa raison.
2. Donner le terme général de $(u_n)$, puis calculer $u_{20}$.
3. Donner le terme général de $(v_n)$, puis calculer $v_6$.
4. Calculer la somme $S_u = u_0 + u_1 + \dots + u_{19}$.
5. Calculer la somme $S_v = v_0 + v_1 + \dots + v_5$.
6. Le terme général de $(w_n)$ est-il de la forme $w_n = 3 \cdot q^n$ ? Justifier.

## Solution

**1. Type et raison des suites.**

Pour $(u_n)$ : on calcule la différence $u_{n+1} - u_n = -4$, qui est **constante**. Donc $(u_n)$ est **arithmétique** de raison
$$
\boxed{r = -4}
$$

Pour $(v_n)$ : on calcule le rapport $\dfrac{v_{n+1}}{v_n} = \dfrac{2\,v_n}{v_n} = 2$ (car $v_n \neq 0$ pour tout $n$ : $v_n = 5 \cdot 2^n > 0$). Le rapport est **constant**, donc $(v_n)$ est **géométrique** de raison
$$
\boxed{q = 2}
$$

Pour $(w_n)$, on ne connaît que les premiers termes ; on admet que la régularité observée se poursuit. Vérifions les rapports :
$$
\frac{w_1}{w_0} = \frac{9}{3} = 3, \qquad \frac{w_2}{w_1} = \frac{27}{9} = 3, \qquad \frac{w_3}{w_2} = \frac{81}{27} = 3.
$$
Le rapport est constant : $(w_n)$ est **géométrique** de raison
$$
\boxed{q = 3}
$$

*(Vérification des différences pour $(w_n)$ : $9 - 3 = 6$ mais $27 - 9 = 18$ : les différences ne sont pas constantes, ce n'est donc pas une suite arithmétique.)*

**2. Terme général de $(u_n)$.**

Suite arithmétique : $u_n = u_0 + n r$ avec $u_0 = 7$ et $r = -4$ :
$$
\boxed{u_n = 7 - 4n}
$$

Pour $n = 20$ :
$$
u_{20} = 7 - 4 \times 20 = 7 - 80 = \boxed{-73}
$$

**3. Terme général de $(v_n)$.**

Suite géométrique : $v_n = v_0 \, q^n$ avec $v_0 = 5$ et $q = 2$ :
$$
\boxed{v_n = 5 \cdot 2^n}
$$

Pour $n = 6$ :
$$
v_6 = 5 \times 2^6 = 5 \times 64 = \boxed{320}
$$

**4. Somme $S_u = u_0 + u_1 + \dots + u_{19}$.**

Il y a $19 - 0 + 1 = 20$ termes. Dernier terme :
$$
u_{19} = 7 - 4 \times 19 = 7 - 76 = -69.
$$

Formule arithmétique (nombre de termes × (premier + dernier) ÷ 2) :
$$
S_u = 20 \times \frac{u_0 + u_{19}}{2} = 20 \times \frac{7 + (-69)}{2} = 20 \times \frac{-62}{2} = 20 \times (-31) = \boxed{-620}
$$

*Vérification par le nombre de termes :* $u_0 + \dots + u_{19} = \sum_{k=0}^{19} (7 - 4k) = 20 \times 7 - 4 \times \dfrac{19 \times 20}{2} = 140 - 760 = -620$ $ \checkmark$

**5. Somme $S_v = v_0 + v_1 + \dots + v_5$.**

Il y a $6$ termes, $q = 2 \neq 1$, donc on utilise la formule géométrique :
$$
S_v = v_0 \, \frac{1 - q^6}{1 - q} = 5 \times \frac{1 - 2^6}{1 - 2} = 5 \times \frac{1 - 64}{-1} = 5 \times \frac{-63}{-1} = 5 \times 63 = \boxed{315}
$$

*Vérification directe :* $v_0 + \dots + v_5 = 5 + 10 + 20 + 40 + 80 + 160 = 315$ $ \checkmark$

**6. Terme général de $(w_n)$.**

$(w_n)$ est géométrique de raison $q = 3$ et de premier terme $w_0 = 3$, donc bien
$$
\boxed{w_n = 3 \cdot 3^n = 3^{n+1}}
$$

*Vérifications :* $w_0 = 3^1 = 3$ $ \checkmark$ ; $w_1 = 3^2 = 9$ $ \checkmark$ ; $w_3 = 3^4 = 81$ $ \checkmark$

:::remarque Méthode
Toujours commencer par **identifier** la suite (différence ou rapport constant), puis écrire le terme général, puis seulement appliquer la formule de somme — en comptant soigneusement le nombre de termes.
:::
