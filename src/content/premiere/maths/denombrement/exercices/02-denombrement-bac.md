---
titre: Sujet type BAC — Dénombrement : comités, mots et binôme
difficulte: 3
type: bac
annee: 2023
indices:
  - Pour les délégations, la mission 1 et la mission 2 forment deux cas exclusifs : additionne.
  - Pour le nombre de mots, distingue « lettres distinctes » (arrangement) de « répétition autorisée » (p-liste).
  - Pour le coefficient, utilise la formule du binôme de Newton avec $n = 6$.
---

## Énoncé

Dans un lycée, $10$ élèves sont candidats à deux missions distinctes.

**Partie A — Délégations**

1. On choisit une délégation de $4$ élèves **sans classement** (les $4$ formeront un même groupe). Combien de délégations sont possibles ?
2. Dans la délégation, on désigne un **chef de mission** puis un **secrétaire** (deux élèves différents). Combien de choix de binômes (chef + secrétaire) sont possibles, une fois la délégation de $4$ choisie ?
3. On souhaite maintenant choisir $4$ élèves et les **classer** dans $4$ rôles distincts (chef, secrétaire, trésorier, porte-parole). Combien de possibilités ?

**Partie B — Mots**

On considère l'alphabet $\mathcal{A} = \{A\,;B\,;C\,;D\,;E\,;F\}$ (6 lettres).

4. Combien de **mots de 5 lettres** peut-on former si les répétitions sont **autorisées** ?
5. Combien de **mots de 5 lettres** peut-on former si les lettres doivent être **toutes différentes** et l'ordre compte ?
6. Combien de **comités de 5 lettres** (groupes de 5 lettres, sans ordre) peut-on former si les lettres doivent être toutes différentes ?

**Partie C — Binôme de Newton**

7. Développer $(a + b)^6$ en utilisant la formule du binôme de Newton.
8. Donner le coefficient de $x^4$ dans le développement de $(2 + x)^6$.

## Solution

**Partie A**

**1.** Un groupe sans classement parmi $10$ : c'est une **combinaison** :
$$
\binom{10}{4} = \frac{10!}{4!\,6!} = \frac{10 \times 9 \times 8 \times 7}{4 \times 3 \times 2 \times 1} = \frac{5040}{24} = \boxed{210}
$$

*(1 point)*

**2.** Une fois la délégation de $4$ choisie, il faut désigner un chef **parmi les 4** (4 choix), puis un secrétaire **parmi les 3 restants** (3 choix). Par le **principe multiplicatif** :
$$
4 \times 3 = \boxed{12}
$$

*(Remarque : c'est un arrangement $A_4^2 = 4 \times 3 = 12$.)*

*(1 point)*

**3.** Choisir $4$ élèves **parmi $10$** puis les classer dans $4$ rôles : deux méthodes équivalentes.

*Méthode 1 (combinaison × classement) :* $\dbinom{10}{4} \times 4! = 210 \times 24 = 5040$.

*Méthode 2 (arrangement) :*
$$
A_{10}^4 = 10 \times 9 \times 8 \times 7 = \boxed{5040}
$$

*(2 points — 1 point pour l’identification de l’arrangement, 1 point pour le résultat)*

**Partie B**

**4.** Répétitions autorisées : pour chacune des $5$ positions, $6$ lettres sont disponibles. C'est une **p-liste** de longueur $5$ sur $6$ lettres :
$$
6^5 = \boxed{7776}
$$

*(1 point)*

**5.** Lettres toutes différentes, ordre compté : **arrangement** de $5$ lettres parmi $6$ :
$$
A_6^5 = 6 \times 5 \times 4 \times 3 \times 2 = \boxed{720}
$$

*(1 point)*

**6.** Groupes de $5$ lettres sans ordre, toutes différentes : **combinaison** :
$$
\binom{6}{5} = \binom{6}{1} = \boxed{6}
$$

*Remarque :* choisir $5$ lettres sur $6$, c'est laisser tomber exactement $1$ lettre : il y a bien $6$ possibilités $ \checkmark$

*(1 point)*

**Partie C**

**7.** Avec $n = 6$, les coefficients sont $\dbinom{6}{k}$ pour $k = 0$ à $6$ :
$$
\binom{6}{0} = 1, \quad \binom{6}{1} = 6, \quad \binom{6}{2} = 15, \quad \binom{6}{3} = 20, \quad \binom{6}{4} = 15, \quad \binom{6}{5} = 6, \quad \binom{6}{6} = 1.
$$

Donc :
$$
\boxed{(a + b)^6 = a^6 + 6a^5b + 15a^4b^2 + 20a^3b^3 + 15a^2b^4 + 6ab^5 + b^6}
$$

*(Vérification : $1 + 6 + 15 + 20 + 15 + 6 + 1 = 64 = 2^6 = (1+1)^6$ $ \checkmark$)*

*(1 point)*

**8.** Dans $(2 + x)^6$, on identifie $a = 2$, $b = x$, $n = 6$. Le terme en $x^4$ correspond à $k = 4$ :
$$
\binom{6}{4} a^{6-4} x^4 = 15 \times 2^2 \times x^4 = 15 \times 4 \times x^4 = 60x^4.
$$

$$
\boxed{\text{Coefficient de } x^4 : 60}
$$

*(2 points — 1 point pour identifier $\dbinom{6}{4}$, 1 point pour le facteur $2^2$ et le résultat)*

:::methode Ce que le correcteur attend
- L’**identification** du type de dénombrement écrite sur la copie (« groupe sans ordre → combinaison », « rôles distincts → arrangement », « répétition → $n^p$ »).
- Le **principe multiplicatif** explicité (étapes du calcul : $4 \times 3$).
- Les factoriels **simplifiées** visiblement (pas besoin de calculer $10!$).
- Le binôme développé avec **tous les coefficients** et vérification par la somme $= 2^6$.
- Les résultats toujours **entiers et cohérents** : $\binom{10}{4} = 210 \leq A_{10}^4 = 5040 \leq 10^4$.
:::
