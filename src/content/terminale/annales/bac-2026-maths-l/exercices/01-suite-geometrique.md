---
titre: Sujet type BAC — Suite géométrique et intérêts composés (d'après BAC 2026)
difficulte: 2
type: bac
annee: 2026
indices:
  - Repère la raison q : elle vaut 1 + taux en décimal.
  - Attention à la distinction entre le terme d'indice n et la somme S_n.
  - Le « total » demandé est toujours une somme, jamais un seul terme.
---

## Énoncé

**Sujet type BAC — Exercice 2 (5 points). Séries L.**

Une coopérative de producteurs de mangues de la région de **Cassamance** décide de promouvoir sa filière sur les réseaux sociaux. Le premier jour, sa vidéo de présentation est visionnée **800 fois**. Chaque jour suivant, le nombre de nouvelles visionnages augmente de **15 %** par rapport à la veille.

1. Modélise le nombre de nouvelles visionnages par une suite géométrique ; précise le premier terme et la raison. *(1,5 pt)*
2. Détermine le nombre de nouvelles visionnages du **20ᵉ jour**. *(1,5 pt)*
3. Calcule le nombre **total** de visionnages cumulés au bout de **20 jours**, arrondi à l'unité. *(2 pt)*

## Solution

**1.** Le nombre de nouvelles visionnages augmente d'un **facteur constant** de $1 + 0{,}15 = 1{,}15$ chaque jour : c'est une **suite géométrique**.

$$
u_1 = 800, \qquad q = 1{,}15
$$

$$
u_{n+1} = 1{,}15 \, u_n
$$

**2.** Terme général d'une suite géométrique :

$$
u_n = u_1 \, q^{\,n-1}
$$

$$
u_{20} = 800 \times 1{,}15^{19}
$$

Calcul (calculatrice autorisée) : $1{,}15^{19} \approx 14{,}2318$.

$$
u_{20} \approx 800 \times 14{,}2318 \approx 11\,385
$$

**Le 20ᵉ jour compte environ 11 385 nouveaux visionnages.**

**3.** Le **total cumulé** est la somme des 20 premiers termes :

$$
S_{20} = u_1 \times \frac{q^{20} - 1}{q - 1} = 800 \times \frac{1{,}15^{20} - 1}{0{,}15}
$$

$$
1{,}15^{20} \approx 16{,}3665
$$

$$
S_{20} \approx 800 \times \frac{16{,}3665 - 1}{0{,}15} = 800 \times \frac{15{,}3665}{0{,}15} = 800 \times 102{,}4433
$$

$$
\boxed{S_{20} \approx 81\,955 \text{ visionnages}}
$$

**Contrôle de cohérence** : $S_{20}$ doit être supérieur à $u_{20} \approx 11\,385$ et de l'ordre de $u_{20} \times \dfrac{q}{q-1} \approx 86\,000$ — la valeur obtenue est du bon ordre de grandeur. ✓

**Erreurs classiques** : confondre $u_{20}$ (seul le 20ᵉ jour) et $S_{20}$ (total demandé) ; oublier le $-1$ au numérateur de la somme ; utiliser $q = 0{,}15$ au lieu de $q = 1{,}15$.
