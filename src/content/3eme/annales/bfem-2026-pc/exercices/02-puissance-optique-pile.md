---
titre: Sujet type BFEM — Puissance, optique et pile (d'après BFEM 2026)
difficulte: 3
type: bfem
annee: 2026
indices:
  - Convertis d'abord toutes les unités : km/h en m/s, min en s, mA en A.
  - Cherche la vergence avec C = 1/f puis identifie le défaut par le signe.
  - Compare la consommation totale Q = I × t à la capacité de la pile avant de conclure.
---

## Énoncé

**Contexte.** À **Dakar**, Ibrahima est chauffeur de car rapide. Son véhicule roule à vitesse constante $v = 54\ \mathrm{km/h}$ sous l'effet d'une force motrice $F = 3{,}0 \times 10^{3}\ \mathrm{N}$ pendant 10 minutes, sur une avenue rectiligne.

1. Détermine la puissance de la force motrice. *(1,5 pts)*
2. Calcule le travail de cette force pendant les 10 minutes. *(1,5 pts)*
3. Donne la longueur de l'avenue parcourue. *(1 pt)*

**Optique.** L'ophtalmologue de Ibrahima lui prescrit des lunettes : œil droit $+2\ \delta$, œil gauche $-1\ \delta$.

4. Quel est le défaut de chaque œil et quel type de verre corrige chacun ? *(1,5 pts)*
5. Calcule les distances focales des deux verres. *(1 pt)*

**Pile.** Son téléphone est alimenté par une pile de capacité $Q_0 = 7\ 200\ \mathrm{C}$. L'appareil consomme un courant $I = 50\ \mathrm{mA}$.

6. Quelle est la durée maximale d'utilisation du téléphone ? *(1,5 pts)*

## Solution

**1.** Conversion de la vitesse :

$$
v = 54\ \mathrm{km/h} = \frac{54}{3{,}6} = 15\ \mathrm{m/s}
$$

Puissance :

$$
P = F \times v = 3{,}0\times10^{3} \times 15 = 4{,}5 \times 10^{4}\ \mathrm{W} \qquad (\text{soit } 45\ \mathrm{kW})
$$

**Réponse : $P = 4{,}5 \times 10^{4}$ W.**

**2.** Temps : $t = 10\ \mathrm{min} = 600\ \mathrm{s}$.

$$
W = P \times t = 4{,}5\times10^{4} \times 600 = 2{,}7 \times 10^{7}\ \mathrm{J}
$$

*Vérification par l'autre voie* : $W = F \times L$ (cf. question 3) : $3{,}0\times10^{3} \times 9\ 000 = 2{,}7\times10^{7}$ J ✓.

**Réponse : $W = 2{,}7 \times 10^{7}$ J.**

**3.** Longueur de l'avenue :

$$
L = v \times t = 15 \times 600 = 9\ 000\ \mathrm{m} = 9\ \mathrm{km}
$$

**Réponse : 9 km.**

**4.** Œil droit : vergence **positive** ($+2\ \delta$) → **hypermétropie**, corrigée par une **lentille convergente**.
Œil gauche : vergence **négative** ($-1\ \delta$) → **myopie**, corrigée par une **lentille divergente**.

**5.** $f = 1/C$ :

$$
f_{\text{droit}} = \frac{1}{+2} = +0{,}5\ \mathrm{m} \qquad f_{\text{gauche}} = \frac{1}{-1} = -1\ \mathrm{m}
$$

**Réponses : verre droit convergent, $f = +0{,}5$ m ; verre gauche divergent, $f = -1$ m.**

**6.** Conversion : $I = 50\ \mathrm{mA} = 0{,}05\ \mathrm{A}$.

$$
t_{\max} = \frac{Q_0}{I} = \frac{7\ 200}{0{,}05} = 144\ 000\ \mathrm{s}
$$

Soit, en heures :

$$
t_{\max} = \frac{144\ 000}{3\ 600} = 40\ \mathrm{h}
$$

**Réponse : le téléphone peut fonctionner 40 heures au maximum (environ 1,7 jour d'autonomie).**
