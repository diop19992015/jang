---
titre: Sujet type BAC — Interaction entre objets : la force
difficulte: 3
type: bac
annee: 2023
indices:
  - Pour chaque force, identifie les DEUX corps et le type d’action (contact ou à distance).
  - Représente chaque vecteur à partir de son point d’application, avec direction, sens, nom et échelle.
  - Action-réaction : écris les forces avec des indices A sur B / B sur A, jamais sur le même corps.
---

## Énoncé

**Contexte.** Un élève tire un caisson de masse $m = 40\ \mathrm{kg}$ à l’aide d’un câble horizontal, sur le sol d’une cour. Le caisson avance à vitesse constante. On note : $\vec{T}$ la traction du câble sur le caisson ($T = 120\ \mathrm{N}$), $\vec{P}$ le poids du caisson, $\vec{N}$ la réaction du sol sur le caisson, $\vec{f}$ la force de frottement du sol sur le caisson. On donne $g = 9{,}8\ \mathrm{N/kg}$.

**Partie A — Familles d’actions** (3 points)

1. Parmi $\vec{T}$, $\vec{P}$, $\vec{N}$ et $\vec{f}$, identifier les forces qui sont des **actions de contact** et celles qui sont des **actions à distance**. Justifier. (1,5 pts)
2. Pour $\vec{P}$, citer les deux corps en interaction. Pour $\vec{N}$, citer les deux corps et le point d’application. (1,5 pts)

**Partie B — Représentation** (3 points)

3. Calculer le module du poids $P$ du caisson. (1 pt)
4. On utilise l’échelle $1\ \mathrm{cm} \leftrightarrow 40\ \mathrm{N}$. Quelle longueur représente $\vec{P}$ ? Et quelle longueur représenterait $\vec{T} = 120\ \mathrm{N}$ ? (1 pt)
5. Décrire les quatre caractéristiques du vecteur $\vec{N}$ (direction, sens, point d’application, valeur si possible). (1 pt)

**Partie C — Action-réaction** (4 points)

6. Énoncer le principe des interactions. (1 pt)
7. L’élève tire le câble avec une force de $120\ \mathrm{N}$. Quelle force le câble exerce-t-il sur la main de l’élève ? Sur quel corps s’applique-t-elle ? (1,5 pts)
8. Le caisson tire le câble vers lui avec $120\ \mathrm{N}$ : le câble, lui, tire le caisson avec $120\ \mathrm{N}$ en sens opposé. Pourquoi ces deux forces ne s’annulent-elles pas ? (1 pt)
9. Le caisson avance à vitesse constante : en une phrase, expliquer ce que cela implique pour la somme des forces horizontales qu’il subit. (0,5 pt)

**Barème total : 10 points**

## Solution

**1. Familles d’actions.**

- $\vec{T}$ (traction du câble) : **action de contact** — le câble touche le caisson à son point d’accroche.
- $\vec{f}$ (frottement du sol) : **action de contact** — le caisson touche le sol.
- $\vec{N}$ (réaction du sol) : **action de contact** — contact entre le caisson et le sol.
- $\vec{P}$ (poids) : **action à distance** — la Terre attire le caisson sans le toucher (pesanteur, champ gravitationnel).

**2. Corps en interaction.**

- Pour $\vec{P}$ : les deux corps sont la **Terre** et le **caisson** (force exercée par la Terre sur le caisson).
- Pour $\vec{N}$ : les deux corps sont le **sol** et le **caisson** (force exercée par le sol sur le caisson) ; elle s’applique à la **base du caisson** (surface de contact avec le sol).

**3. Poids du caisson.**

$$
P = m \cdot g = 40 \times 9{,}8 = 392\ \mathrm{N}
$$

**4. Longueurs à l’échelle.**

Pour $\vec{P}$ :

$$
\ell_P = \frac{392}{40} = 9{,}8\ \mathrm{cm}
$$

Pour $\vec{T}$ :

$$
\ell_T = \frac{120}{40} = 3\ \mathrm{cm}
$$

Les deux vecteurs sont tracés **à la même échelle** : $\vec{P}$ ($9{,}8\ \mathrm{cm}$) est plus long que $\vec{T}$ ($3\ \mathrm{cm}$), ce qui est cohérent avec $392\ \mathrm{N} > 120\ \mathrm{N}$.

**5. Vecteur $\vec{N}$.**

- **Point d’application** : base du caisson (au sol).
- **Direction** : verticale.
- **Sens** : vers le **haut** (le sol soutient le caisson).
- **Valeur** : le caisson est immobile verticalement, donc $N = P = 392\ \mathrm{N}$.

**6. Principe des interactions.**

Si le corps A exerce une force sur le corps B, alors B exerce simultanément sur A une force de **même module**, de **même direction** et de **sens opposé** : $\vec{F}_{A \text{ sur } B} = -\vec{F}_{B \text{ sur } A}$. Les deux forces s’appliquent sur **deux corps différents**.

**7. Force du câble sur la main.**

Par action-réaction : la main tire le câble avec $120\ \mathrm{N}$, donc le câble tire la main avec aussi $120\ \mathrm{N}$, même direction, **sens opposé**. Cette force s’applique sur la **main de l’élève** (et non sur le câble).

**8. Pourquoi elles ne s’annulent pas.**

Le caisson tire le câble et le câble tire le caisson : les deux forces s’appliquent sur **deux corps différents** (caisson d’un côté, câble de l’autre). Une annulation exigerait deux forces opposées sur **un même corps** — le caisson, lui, ne subit que la traction du câble vers l’avant.

**9. Vitesse constante.**

Un mobile à vitesse constante (rectiligne) n’est pas accéléré : la somme des forces horizontales qu’il subit est **nulle** ($T = f$, traction et frottement se compensent) — c’est la traduction de l’équilibre du caisson.

:::methode Ce que le correcteur attend
- Chaque force **identifiée par une paire de corps** et un type d’action justifié par le contact ou son absence.
- Les **conversions de l’échelle écrites** : $392/40$, $120/40$.
- Action-réaction formulée avec des **indices précis** et l’idée « deux corps différents ».
- La réponse finale « $T = f$ » exprimée clairement pour la vitesse constante.
:::

:::erreur Pièges classiques
1. Classer le poids comme force de contact (il est exercé par la Terre, sans contact).
2. Dessiner $\vec{N}$ vers le bas ou au centre du caisson.
3. Oublier que $\vec{P}$ et $\vec{N}$ s’appliquent, elles, sur le **même corps** (le caisson) : c’est bien le cas où elles peuvent se compenser, contrairement à l’action-réaction.
4. Confondre l’action-réaction « câble sur caisson » avec « caisson sur câble » : elles n’agissent pas sur le même corps.
:::
