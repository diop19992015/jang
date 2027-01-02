---
titre: Sujet type BAC — Statistique complète
difficulte: 3
type: bac
indices:
  - Construis un tableau d'effectifs et de fréquences à partir des données.
  - Calcule la moyenne pondérée avant les écarts.
  - Interprète chaque indicateur dans le contexte (prix, FCFA/kg).
---

## Énoncé

Une enquête a été menée sur 12 marchés de la région de Dakar pour relever le prix du kilogramme de poisson frais (en FCFA) :

900 ; 1000 ; 1000 ; 1100 ; 1100 ; 1100 ; 1200 ; 1200 ; 1300 ; 1300 ; 1400 ; 1500

**Partie A — Statistiques de position**

1. Donner l’effectif total, le mode et l’étendue des prix.
2. Calculer la moyenne des prix.
3. Déterminer la médiane des prix.
4. Calculer le premier et le troisième quartile.

**Partie B — Statistiques de dispersion**

5. Calculer la variance puis l’écart-type des prix.
6. Sur les marchés de Thiès, une enquête semblable donne un prix moyen voisin de 1 175 FCFA, avec un écart-type de 60 FCFA. Comparer la dispersion des prix dans les deux régions.

**Partie C — Interprétation**

7. Un rédacteur affirme : « Le prix moyen a augmenté de 200 FCFA en un an, les prix sont donc plus variables. » Que pensez-vous de ce raisonnement ? Justifier.

## Solution

**Partie A**

**1.** L’effectif total est le nombre de marchés relevés :

$$
N=12.
$$

Le mode est le prix le plus fréquent : **1 100 FCFA** (effectif 3).

L’étendue :

$$
R=1500-900=600 \text{ FCFA}.
$$

**2.** Moyenne :

$$
\sum x_i=900+2\times1000+3\times1100+2\times1200+2\times1300+1400+1500
$$

$$
=900+2000+3300+2400+2600+1400+1500=14100.
$$

$$
\bar{x}=\frac{14100}{12}=1175 \text{ FCFA}.
$$

**3.** $N=12$ est pair : la médiane est la moyenne des valeurs d’indice 6 et 7 (série ordonnée) :

$$
\text{Médiane}=\frac{1100+1200}{2}=1150 \text{ FCFA}.
$$

**4.** Rangs : $(N+1)/4=3{,}25$ et $3(N+1)/4=9{,}75$.

- $Q_1$ : entre les valeurs d’indice 3 (1000) et 4 (1100), on prend leur moyenne :

$$
Q_1=\frac{1000+1100}{2}=1050 \text{ FCFA}.
$$

- $Q_3$ : entre les valeurs d’indice 9 (1300) et 10 (1300) :

$$
Q_3=1300 \text{ FCFA}.
$$

**Partie B**

**5.** On calcule $\sum x_i^2$ :

$$
900^2+2\times1000^2+3\times1100^2+2\times1200^2+2\times1300^2+1400^2+1500^2
$$

$$
=810000+2000000+3630000+2880000+3380000+1960000+2250000=16\,910\,000.
$$

$$
\frac{\sum x_i^2}{N}=\frac{16\,910\,000}{12}\approx1\,409\,166{,}67.
$$

Variance :

$$
V=1\,409\,166{,}67-1175^2=1\,409\,166{,}67-1\,380\,625=28\,541{,}67.
$$

Écart-type :

$$
\sigma=\sqrt{28\,541{,}67}\approx168{,}9 \text{ FCFA}.
$$

**6.** Les moyennes sont voisines, on peut donc comparer les écarts-types : environ 169 FCFA dans la région de Dakar contre 60 FCFA à Thiès. Les prix relevés à Dakar sont près de trois fois plus dispersés : d’un marché à l’autre, le prix du poisson y varie beaucoup plus. Comparer des écarts-types n’a de sens que si les moyennes sont proches.

**Partie C**

**7.** L’argument est **invalide** : une hausse de la moyenne (niveau des prix) et la variabilité (dispersion) sont deux informations distinctes. Une moyenne plus élevée ne dit rien sur les écarts : il faudrait comparer les écart-types ou les étendues des deux années pour conclure que les prix sont devenus plus variables. On peut avoir une hausse de la moyenne avec des prix plus stables.

:::remarque Ce que le correcteur attend
- Tableau d’effectifs et fréquences correct (1 point).
- Moyenne et médiane justifiées (1,5 point).
- Quartiles avec la règle de rang (1 point).
- Variance et écart-type avec la formule complète (1,5 point).
- Interprétation critique de l’affirmation finale (1 point).
:::
