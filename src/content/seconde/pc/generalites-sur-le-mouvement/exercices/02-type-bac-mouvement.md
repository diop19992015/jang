---
titre: Sujet type BAC — Relativité du mouvement et vitesses
difficulte: 3
type: bac
annee: 2023
indices:
  - Pour chaque situation, cite le référentiel avant de conclure (repos ou mouvement).
  - Convertis systématiquement : km → m, min → s, km/h → m/s (÷ 3,6).
  - Pour la rotation : f = n/t, puis ω = 2πf et T = 1/f.
---

## Énoncé

**Contexte.** Le 15 février 2023, un autocar part de Dakar pour Touba, distance $d = 190\ \mathrm{km}$. Il effectue le trajet en $\Delta t = 3\ \mathrm{h}\,30\ \mathrm{min}$, avec une pause de $30\ \mathrm{min}$ à Kaolack. À bord, un passager travaille sur une tablette posée sur ses genoux ; les roues du car ont un rayon de $0{,}5\ \mathrm{m}$ et tournent à $600\ \mathrm{tr/min}$ en roulage.

**Partie A — Relativité du mouvement** (3 points)

1. Dire si la tablette est en mouvement ou au repos par rapport à l’autocar, puis par rapport au sol. Justifier chaque réponse. (1,5 pt)
2. Pendant la pause de Kaolack, la tablette est-elle en mouvement par rapport au sol ? Justifier. (0,5 pt)
3. Quel référentiel choisit-on pour étudier le trajet de l’autocar ? (1 pt)

**Partie B — Vitesse moyenne** (4 points)

4. Calculer la durée totale du trajet en secondes. (1 pt)
5. Calculer la vitesse moyenne **sur la totalité du trajet** (y compris la pause), en $\mathrm{m/s}$. (1,5 pt)
6. Calculer la vitesse moyenne **du roulage** (sans la pause) en $\mathrm{km/h}$, puis en $\mathrm{m/s}$. (1,5 pt)

**Partie C — Rotation des roues** (3 points)

7. Donner la fréquence de rotation des roues en $\mathrm{Hz}$. (1 pt)
8. Donner la vitesse angulaire $\omega$ en $\mathrm{rad/s}$. (1 pt)
9. Donner la période d’un tour complet. (1 pt)

**Barème total : 10 points**

## Solution

**1. La tablette.**

- Par rapport à **l’autocar** : la tablette ne change pas de position → elle est **au repos**.
- Par rapport **au sol** : l’autocar se déplace, la tablette avec lui → elle est **en mouvement**.

Le mouvement est **relatif** : la même tablette est simultanément au repos (référentiel autocar) et en mouvement (référentiel sol).

**2. Pendant la pause.**

Pendant la pause, l’autocar est immobile : la tablette est **au repos aussi par rapport au sol** (le référentiel autocar et le référentiel sol coïncident alors en état de mouvement).

**3. Référentiel.**

On choisit le **référentiel terrestre** (le sol), assimilable à un référentiel galiléen : c’est par rapport à lui qu’on décrira la trajectoire et les vitesses de l’autocar.

**4. Durée totale.**

$$
\Delta t_{\text{tot}} = 3\ \mathrm{h}\,30\ \mathrm{min} = 3{,}5\ \mathrm{h} = 3{,}5 \times 3600 = 12\ 600\ \mathrm{s}
$$

**5. Vitesse moyenne totale.**

Distance $d = 190\ \mathrm{km} = 190\ 000\ \mathrm{m}$.

$$
v_m = \frac{d}{\Delta t_{\text{tot}}} = \frac{190\ 000}{12\ 600} \approx 15{,}1\ \mathrm{m/s}
$$

soit environ $54{,}3\ \mathrm{km/h}$.

**6. Vitesse du roulage.**

Durée de roulage :

$$
\Delta t_r = 3{,}5\ \mathrm{h} - 0{,}5\ \mathrm{h} = 3\ \mathrm{h}
$$

$$
v_r = \frac{190\ \mathrm{km}}{3\ \mathrm{h}} \approx 63{,}3\ \mathrm{km/h}
$$

En $\mathrm{m/s}$ :

$$
v_r = \frac{63{,}3}{3{,}6} \approx 17{,}6\ \mathrm{m/s}
$$

La vitesse du roulage ($17{,}6\ \mathrm{m/s}$) est supérieure à la vitesse moyenne totale ($15{,}1\ \mathrm{m/s}$) : la pause abaisse le bilan.

**7. Fréquence.**

Données : $n = 600\ \mathrm{tr/min}$.

$$
f = \frac{600}{60} = 10\ \mathrm{Hz}
$$

Les roues font $10$ tours par seconde.

**8. Vitesse angulaire.**

$$
\omega = 2\pi f = 2\pi \times 10 = 20\pi \approx 62{,}8\ \mathrm{rad/s}
$$

**9. Période.**

$$
T = \frac{1}{f} = \frac{1}{10} = 0{,}1\ \mathrm{s}
$$

Un tour complet dure $0{,}1\ \mathrm{s}$. (Vérification : $\omega T = 62{,}8 \times 0{,}1 \approx 2\pi$ ✓.)

:::methode Ce que le correcteur attend
- Chaque affirmation de mouvement **accompagnée de son référentiel**.
- Les conversions **écrites** : $3{,}5\ \mathrm{h} = 12\ 600\ \mathrm{s}$, $600\ \mathrm{tr/min} = 10\ \mathrm{Hz}$.
- Les formules posées puis remplacées avec leurs unités ($\mathrm{m/s}$, $\mathrm{Hz}$, $\mathrm{rad/s}$, $\mathrm{s}$).
- La distinction explicite entre vitesse moyenne totale et vitesse de roulage.
:::

:::erreur Pièges classiques
1. Calculer la vitesse avec $3\ \mathrm{h}\,30$ sans convertir ($3{,}5\ \mathrm{h} = 12\ 600\ \mathrm{s}$).
2. Oublier de retirer la pause pour la vitesse de roulage (ou l’oublier pour la vitesse totale).
3. Écrire $\omega = f$ : il faut $\omega = 2\pi f$.
4. Dire que la tablette est « toujours en mouvement » sans citer le référentiel.
:::
