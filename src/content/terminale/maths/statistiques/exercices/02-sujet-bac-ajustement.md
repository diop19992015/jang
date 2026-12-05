---
titre: Sujet type BAC — Ajustement linéaire et corrélation
difficulte: 3
type: bac
annee: 2023
indices:
  - Trace le nuage de points avant tout calcul : il donne le sens de la réponse attendue.
  - Remplis le tableau de synthèse (x_i − x̄, y_i − ȳ, carrés, produit) puis somme les colonnes.
  - L'interprétation de r_xy doit citer le signe, la force et le contexte — sans jamais parler de cause.
---

## Énoncé

Une enquête porte sur $n = 4$ groupes d'élèves : pour chaque groupe, on relève la durée moyenne hebdomadaire d'étude personnelle $x$ (en heures) et la moyenne obtenue au dernier devoir de mathématiques $y$ (sur $20$). Les résultats sont :

| Groupe | A | B | C | D |
| --- | --- | --- | --- | --- |
| $x$ (heures) | $1$ | $2$ | $3$ | $4$ |
| $y$ (sur 20) | $5$ | $9$ | $10$ | $14$ |

**Partie A — Données et moyennes**

1. Calculer la moyenne $\bar{x}$ des durées d'étude et la moyenne $\bar{y}$ des notes.
2. Calculer $S_{xx} = \sum (x_i - \bar{x})^2$, $S_{yy} = \sum (y_i - \bar{y})^2$ et $S_{xy} = \sum (x_i - \bar{x})(y_i - \bar{y})$ (présenter un tableau de synthèse).

**Partie B — Droite de régression et corrélation**

3. Déterminer l'équation de la droite de régression de $Y$ en $X$ (méthode des moindres carrés).
4. Calculer le coefficient de corrélation linéaire $r_{xy}$ et l'interpréter dans le contexte de l'enquête.

**Partie C — Prévision**

5. Estimer, par la droite trouvée, la moyenne $y$ d'un groupe étudiant $5$ heures par semaine. Quelle prudence faut-il rappeler ?

## Solution

**Partie A**

**1.** Moyennes :

$$
\bar{x} = \frac{1+2+3+4}{4} = \frac{10}{4} = 2{,}5 \text{ h}, \qquad
\bar{y} = \frac{5+9+10+14}{4} = \frac{38}{4} = 9{,}5.
$$

**2.** Tableau de synthèse :

| $x_i$ | $y_i$ | $x_i - \bar{x}$ | $y_i - \bar{y}$ | $(x_i-\bar{x})^2$ | $(y_i-\bar{y})^2$ | $(x_i-\bar{x})(y_i-\bar{y})$ |
| --- | --- | --- | --- | --- | --- | --- |
| $1$ | $5$ | $-1{,}5$ | $-4{,}5$ | $2{,}25$ | $20{,}25$ | $6{,}75$ |
| $2$ | $9$ | $-0{,}5$ | $-0{,}5$ | $0{,}25$ | $0{,}25$ | $0{,}25$ |
| $3$ | $10$ | $0{,}5$ | $0{,}5$ | $0{,}25$ | $0{,}25$ | $0{,}25$ |
| $4$ | $14$ | $1{,}5$ | $4{,}5$ | $2{,}25$ | $20{,}25$ | $6{,}75$ |
| **Somme** | | $0$ | $0$ | $S_{xx} = 5$ | $S_{yy} = 41$ | $S_{xy} = 14$ |

Donc

$$
S_{xx} = 5, \qquad S_{yy} = 41, \qquad S_{xy} = 14.
$$

Contrôle : la somme des écarts vaut bien $0$ dans les deux colonnes.

**Partie B**

**3.** Coefficient directeur puis ordonnée à l'origine :

$$
b = \frac{S_{xy}}{S_{xx}} = \frac{14}{5} = 2{,}8, \qquad
a = \bar{y} - b\,\bar{x} = 9{,}5 - 2{,}8 \times 2{,}5 = 9{,}5 - 7 = 2{,}5.
$$

La droite de régression de $Y$ en $X$ a pour équation

$$
\hat{y} = 2{,}5 + 2{,}8\,x.
$$

Interprétation des coefficients : chaque heure d'étude supplémentaire correspond en moyenne à une note supérieure de $2{,}8$ points ; la droite part de $2{,}5$ à l'origine.

**4.** Coefficient de corrélation :

$$
r_{xy} = \frac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}} = \frac{14}{\sqrt{5 \times 41}} = \frac{14}{\sqrt{205}} \approx \frac{14}{14{,}32} \approx 0{,}98.
$$

Interprétation : $r_{xy} \approx 0{,}98$ est **positif** (les notes augmentent avec le temps d'étude : droite croissante, cohérente avec le nuage de points) et **très proche de $1$** : la corrélation linéaire est **forte**, les quatre points sont presque alignés. En revanche, cette corrélation **ne prouve pas** que l'étude **cause** les bonnes notes : elle traduit seulement une association nette dans cet échantillon.

**Partie C**

**5.** Pour $x_0 = 5$ heures :

$$
\hat{y} = 2{,}5 + 2{,}8 \times 5 = 2{,}5 + 14 = 16{,}5.
$$

La moyenne estimée est donc environ $16{,}5$ sur $20$.

Prudences à rappeler : (1) la valeur $5$ h est **hors** de l'intervalle des données observées ($[1\,;\,4]$), on extrapole ; (2) l'estimation n'est qu'une **tendance moyenne**, l'échantillon est petit ($n = 4$) ; (3) la relation reste **corrélation** et non causalité — d'autres facteurs (aptitude, cours suivis…) influencent la note.

:::remarque Barème indicatif (10 points)
Partie A : 4,5 points ($1{,}5 + 3$). Partie B : 4 points ($2 + 2$). Partie C : 1,5 points ($1$ pour le calcul + $0{,}5$ pour la prudence). Un $r_{xy}$ sans interprétation complète (signe **et** force **et** contexte) perd la moitié de la question 4 ; une prévision sans phrase de prudence perd le demi-point de la question 5.
:::
