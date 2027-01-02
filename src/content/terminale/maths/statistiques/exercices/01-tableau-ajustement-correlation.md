---
titre: Tableau à deux variables, droite d'ajustement et corrélation
difficulte: 1
type: entrainement
indices:
  - Somme les lignes et les colonnes pour obtenir les marges, puis vérifie le total.
  - Pour la droite : calcule d'abord x̄ et ȳ, puis S_xx et S_xy avec un tableau de synthèse.
  - r_xy se calcule avec S_yy en plus : n'oublie pas cette somme.
---

## Énoncé

**Partie A — Lecture d'un tableau à deux variables**

Le tableau ci-dessous croise le lieu de résidence ($X$) et le mode de transport ($Y$) pour $n$ habitants d'une ville :

| $X \backslash Y$ | Marche | Bus | Marge $X$ |
| --- | --- | --- | --- |
| Centre | 6 | 2 | ? |
| Périphérie | 3 | 4 | ? |
| Marge $Y$ | ? | ? | Total : ? |

1. Compléter les marges et le total général.
2. Quel est le nombre d'habitants du centre **et** utilisant le bus ? Dans quelles marges cet effectif est-il compté ?

**Partie B — Ajustement linéaire**

On considère les quatre couples de données $(x\,;\,y)$ suivants :

$$
(1\,;\,2), \quad (2\,;\,3), \quad (3\,;\,5), \quad (4\,;\,6).
$$

3. Calculer $\bar{x}$ et $\bar{y}$.
4. Calculer $S_{xx}$ et $S_{xy}$, puis déterminer l'équation de la droite de régression de $Y$ en $X$.
5. Calculer $S_{yy}$ puis le coefficient de corrélation $r_{xy}$ ; interpréter sa valeur.

**Partie C — Prévision**

6. En utilisant la droite trouvée, estimer $y$ pour $x = 5$. Cette estimation présente-t-elle un risque particulier ? Justifier.

## Solution

**Partie A**

**1.** Marges ligne :

- Centre : $6 + 2 = 8$ ;
- Périphérie : $3 + 4 = 7$.

Marges colonne :

- Marche : $6 + 3 = 9$ ;
- Bus : $2 + 4 = 6$.

Total général : $8 + 7 = 9 + 6 = 15$. Les deux calculs concordent, ce qui valide le tableau.

**2.** La case « Centre + Bus » contient l'effectif $2$ : il y a $2$ habitants du centre qui prennent le bus. Cet effectif est compté **dans la marge « Centre » ($8$) et dans la marge « Bus » ($6$)** — c'est normal : chaque individu possède simultanément une modalité de $X$ et une modalité de $Y$, et le total $15$ compte chaque habitant **une seule fois**.

**Partie B**

**3.** Avec $n = 4$ :

$$
\bar{x} = \frac{1+2+3+4}{4} = \frac{10}{4} = 2{,}5, \qquad
\bar{y} = \frac{2+3+5+6}{4} = \frac{16}{4} = 4.
$$

**4.** Tableau de synthèse :

| $x_i$ | $y_i$ | $x_i - \bar{x}$ | $y_i - \bar{y}$ | $(x_i-\bar{x})^2$ | $(x_i-\bar{x})(y_i-\bar{y})$ |
| --- | --- | --- | --- | --- | --- |
| $1$ | $2$ | $-1{,}5$ | $-2$ | $2{,}25$ | $3$ |
| $2$ | $3$ | $-0{,}5$ | $-1$ | $0{,}25$ | $0{,}5$ |
| $3$ | $5$ | $0{,}5$ | $1$ | $0{,}25$ | $0{,}5$ |
| $4$ | $6$ | $1{,}5$ | $2$ | $2{,}25$ | $3$ |
| **Somme** | | $0$ | $0$ | $S_{xx} = 5$ | $S_{xy} = 7$ |

Donc

$$
b = \frac{S_{xy}}{S_{xx}} = \frac{7}{5} = 1{,}4, \qquad a = \bar{y} - b\bar{x} = 4 - 1{,}4 \times 2{,}5 = 4 - 3{,}5 = 0{,}5.
$$

La droite de régression de $Y$ en $X$ a pour équation

$$
\hat{y} = 1{,}4\,x + 0{,}5.
$$

**5.** La dernière colonne manquante $(y_i - \bar{y})^2$ donne $4$, $1$, $1$, $4$, donc $S_{yy} = 10$. Alors

$$
r_{xy} = \frac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}} = \frac{7}{\sqrt{5 \times 10}} = \frac{7}{\sqrt{50}} \approx 0{,}99.
$$

Interprétation : $r_{xy} \approx 0{,}99$ est **positif** et très proche de $1$ : il y a une **corrélation linéaire positive très forte**, les points du nuage sont presque alignés sur une droite croissante.

**Partie C**

**6.** Pour $x = 5$ :

$$
\hat{y} = 1{,}4 \times 5 + 0{,}5 = 7 + 0{,}5 = 7{,}5.
$$

L'estimation est $\hat{y} = 7{,}5$.

Le risque est celui de l'**extrapolation** : la valeur $x = 5$ se trouve **en dehors** de l'intervalle des données observées ($[1\,;\,4]$). Comme la corrélation est très forte et que $5$ n'est qu'à une unité du dernier point, l'estimation reste raisonnable — mais elle n'est **pas garantie** : rien ne prouve que la relation linéaire se prolonge indéfiniment. Il faut le mentionner dans la réponse.
