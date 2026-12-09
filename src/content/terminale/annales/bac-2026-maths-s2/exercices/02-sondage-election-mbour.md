---
titre: Sujet type BAC — Sondage électoral et probabilités totales (d'après BAC 2026)
difficulte: 2
type: bac
annee: 2026
indices:
  - Traduis d'abord chaque phrase de l'énoncé en probabilité (p(A₁), p(B₂/A₁)…).
  - Dessine l'arbre en deux branches : déclaration puis vote réel.
  - Pour la dernière question, utilise la formule de Bayes : p(A₁/A₂) = p(A₁ ∩ A₂)/p(A₂).
---

## Énoncé

**Sujet type BAC — Exercice 2 (04 points).**

*Contexte : en prévision de l'élection du maire de la ville de Mbour, prévue en 2027, entre deux candidats A et B, un institut de sondage recueille les intentions de vote de futurs électeurs.*

Parmi les 1200 personnes interrogées, 60 % affirment vouloir voter pour le candidat A et les autres pour le candidat B.

Compte tenu du profil des candidats, l'institut estime que 20 % des personnes déclarant vouloir voter pour le candidat A ne disent pas la vérité et votent en réalité pour le candidat B, tandis que 10 % des personnes déclarant vouloir voter pour le candidat B ne disent pas la vérité et votent en réalité pour le candidat A.

Un agent de l'institut affirme qu'il y a 520 chances sur 1000 pour qu'une personne choisie au hasard vote effectivement pour le candidat A.

1. Traduire les informations fournies en probabilités, puis construire l'arbre pondéré de l'expérience. **(1 pt)**
2. Calculer la probabilité qu'une personne choisie au hasard vote effectivement pour le candidat A. **(1,5 pt)**
3. À l'aide des informations fournies et des outils mathématiques au programme, confirme ou infirme les propos de l'agent. **(0,5 pt)**
4. Parmi les personnes qui votent effectivement pour le candidat A, quelle proportion avait déclaré vouloir voter pour lui ? **(1 pt)**

## Solution

**1. Traduction des données et arbre pondéré.**

Posons :

- $A_1$ : « la personne déclare vouloir voter pour A » ;
- $B_1$ : « la personne déclare vouloir voter pour B » ;
- $A_2$ : « la personne vote effectivement pour A » ;
- $B_2$ : « la personne vote effectivement pour B ».

D'après l'énoncé :

$$
p(A_1) = 0{,}6, \qquad p(B_1) = 1 - 0{,}6 = 0{,}4
$$

$$
p(B_2 / A_1) = 0{,}2 \;\Longrightarrow\; p(A_2 / A_1) = 1 - 0{,}2 = 0{,}8
$$

$$
p(A_2 / B_1) = 0{,}1 \;\Longrightarrow\; p(B_2 / B_1) = 1 - 0{,}1 = 0{,}9
$$

**Arbre pondéré :**

- 1ʳᵉ branche : déclaration A ($0{,}6$) ou déclaration B ($0{,}4$) ;
- 2ᵉ branche : depuis $A_1$ → vote A ($0{,}8$) ou vote B ($0{,}2$) ; depuis $B_1$ → vote A ($0{,}1$) ou vote B ($0{,}9$).

*Vérification : $0{,}6 + 0{,}4 = 1$ ✓ et chaque paire de second niveau vaut 1 ✓.*

**2. Probabilité du vote réel pour A (formule des probabilités totales).**

$$
p(A_2) = p(A_1) \times p(A_2 / A_1) + p(B_1) \times p(A_2 / B_1)
$$

$$
p(A_2) = 0{,}6 \times 0{,}8 + 0{,}4 \times 0{,}1 = 0{,}48 + 0{,}04
$$

$$
\boxed{p(A_2) = 0{,}52}
$$

**En effectif** (contrôle avec les 1200 personnes) :

- déclarants A : $0{,}6 \times 1200 = 720$ personnes, dont $0{,}2 \times 720 = 144$ votent réellement B → $720 - 144 = 576$ votent réellement A ;
- déclarants B : $0{,}4 \times 1200 = 480$ personnes, dont $0{,}1 \times 480 = 48$ votent réellement A ;
- total des votants réels pour A : $576 + 48 = 624$ personnes, soit $\dfrac{624}{1200} = 0{,}52$ ✓

$$
\boxed{p(A_2) = 0{,}52 = \frac{520}{1000}}
$$

**3. Verdict sur l'agent.**

L'agent affirme « 520 chances sur 1000 », ce qui correspond à la probabilité $0{,}52$ calculée en 2.

$$
\boxed{\text{On confirme les propos de l'agent : il y a bien 520 chances sur 1000.}}
$$

**4. Proportion des « déclarants A » parmi les votants réels pour A (Bayes).**

On cherche $p(A_1 / A_2)$. Par la formule de Bayes :

$$
p(A_1 / A_2) = \frac{p(A_1) \times p(A_2 / A_1)}{p(A_2)} = \frac{0{,}6 \times 0{,}8}{0{,}52} = \frac{0{,}48}{0{,}52}
$$

$$
\boxed{p(A_1 / A_2) = \frac{12}{13} \approx 0{,}923}
$$

*En effectif : $\dfrac{576}{624} = \dfrac{12}{13}$ ✓.*

**Interprétation : environ 92,3 % des électeurs qui votent réellement pour A avaient déclaré voter pour lui ; les 7,7 % restants sont les « cachés » qui ont déclaré voter pour B (48 personnes sur 624).**

> **Point de vigilance** — bien distinguer $p(A_2 / A_1)$ (« parmi ceux qui déclarent A, qui votent A ») et $p(A_1 / A_2)$ (« parmi ceux qui votent A, qui déclaraient A ») : les deux fractions se ressemblent mais ne se calculent pas de la même manière. Et n'oublie pas de compléter chaque probabilité conditionnelle par son complément ($0{,}8$ et $0{,}1$ donnent $0{,}2$ et $0{,}9$).
