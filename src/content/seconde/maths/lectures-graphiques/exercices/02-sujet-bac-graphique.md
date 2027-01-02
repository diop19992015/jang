---
titre: Sujet type BAC — Lecture de graphique et interpolation
difficulte: 3
type: bac
indices:
  - Lis attentivement le titre, les axes et l'échelle avant de calculer.
  - Applique la formule d'interpolation avec l'intervalle contenant la valeur demandée.
  - Compare les taux de variation en rapportant toujours à la valeur de départ.
---

## Énoncé

On donne ci-dessous l’évolution de la population urbaine de Dakar (en millions d’habitants ; valeurs arrondies et indicatives, composées pour l’exercice) :

| Année | 2010 | 2015 | 2020 | 2025 |
| --- | --- | --- | --- | --- |
| Population (millions) | 2,75 | 3,10 | 3,50 | 3,95 |

**Partie A — Lecture et interprétation**

1. Calculer le taux de variation de la population entre 2010 et 2015.
2. Calculer la variation moyenne annuelle entre 2010 et 2025 (en habitants par an).
3. Sur quelle période l’augmentation annuelle a-t-elle été la plus forte ? Justifier par un calcul.

**Partie B — Interpolation**

4. En supposant une évolution régulière entre 2015 et 2020, estimer la population de Dakar en 2018.
5. En déduire le nombre d’habitants supplémentaires en 2018 par rapport à 2015.

**Partie C — Projection et critique**

6. Estimer la population de 2030 en prolongeant le rythme observé entre 2020 et 2025.
7. Expliquer pourquoi cette projection doit être utilisée avec prudence.

## Solution

**Partie A**

**1.** Taux de variation entre 2010 et 2015 :

$$
t=\frac{3{,}10-2{,}75}{2{,}75}\times100=\frac{0{,}35}{2{,}75}\times100\approx12{,}7\,\%.
$$

La population a augmenté d’environ **12,7 %**.

**2.** Variation totale entre 2010 et 2025 :

$$
3{,}95-2{,}75=1{,}20 \text{ million sur } 15 \text{ ans}.
$$

Variation moyenne annuelle :

$$
\frac{1{,}20}{15}=0{,}08 \text{ million/an} = 80\,000 \text{ habitants par an}.
$$

**3.** Calculons les variations quinquennales :

- 2010-2015 : $3{,}10-2{,}75=0{,}35$ M, soit $0{,}35/5=0{,}07$ M/an ;
- 2015-2020 : $3{,}50-3{,}10=0{,}40$ M, soit $0{,}40/5=0{,}08$ M/an ;
- 2020-2025 : $3{,}95-3{,}50=0{,}45$ M, soit $0{,}45/5=0{,}09$ M/an.

L’augmentation annuelle a été la plus forte sur **2020-2025** (90 000 habitants par an).

**Partie B**

**4.** Pour $x=2018$, intervalle $[2015\,;2020]$ avec $y_1=3{,}10$ et $y_2=3{,}50$ :

$$
y=3{,}10+\frac{3{,}50-3{,}10}{2020-2015}\times(2018-2015)=3{,}10+\frac{0{,}40}{5}\times3
$$

$$
y=3{,}10+0{,}08\times3=3{,}10+0{,}24=3{,}34 \text{ millions}.
$$

**5.** La population estimée de 2018 est donc **3,34 millions**, soit :

$$
3{,}34-3{,}10=0{,}24 \text{ million (240 000 habitants)} \text{ de plus qu'en 2015}.
$$

**Partie C**

**6.** Le rythme entre 2020 et 2025 est de $0{,}09$ million par an. Sur cinq ans supplémentaires :

$$
y_{2030}=3{,}95+5\times0{,}09=3{,}95+0{,}45=4{,}40 \text{ millions}.
$$

**7.** Cette projection est une **extrapolation** : elle suppose que le rythme d’accroissement reste identique alors que déclin des naissances, aménagement de la périphérie, exode ou politique de logement peuvent modifier fortement la tendance. Elle doit donc être présentée comme une estimation, pas comme une prévision certaine.

:::remarque Ce que le correcteur attend
- Les taux calculés avec la valeur initiale en dénominateur (1 point).
- La variation moyenne avec l’unité correcte (1 point).
- La comparaison justifiée par trois calculs (1 point).
- L’interpolation avec la formule et l’intervalle cités (1,5 point).
- La projection et sa critique méthodologique (1,5 point).
:::
