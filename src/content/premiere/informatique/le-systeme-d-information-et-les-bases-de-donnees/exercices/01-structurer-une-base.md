---
titre: Structurer une base de données
difficulte: 2
type: entrainement
indices:
  - Une table par sujet, une clé primaire par table.
  - Le lien se fait par une clé étrangère.
---

## Énoncé

Une auto-école de Saint-Louis enregistre dans un seul tableau : numéro d’élève, nom, téléphone, numéro de moniteur, nom du moniteur, date de la leçon. Le nom et le téléphone de chaque élève sont recopiés à chaque leçon.

**1.** Quel problème pose cette organisation ?

**2.** Proposer une base avec trois tables, en indiquant les clés primaires et étrangères.

## Solution

**1.** **Redondance** : le nom et le téléphone de l’élève (et le nom du moniteur) sont saisis à chaque leçon ; une modification oubliée crée des **incohérences**.

**2.**
- ELEVE (**NumEleve**, NomEleve, TelEleve)
- MONITEUR (**NumMoniteur**, NomMoniteur)
- LECON (**NumLecon**, DateLecon, #NumEleve, #NumMoniteur)

Chaque information n’est enregistrée qu’une fois ; LECON est reliée aux deux autres tables par ses clés étrangères.
