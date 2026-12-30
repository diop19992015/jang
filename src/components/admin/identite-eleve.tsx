import type { Parcours } from "@/lib/account/parcours";
import type { Eleve } from "@/lib/admin/eleves";
import { fr } from "@/lib/i18n/fr";
import { NIVEAU_LABELS, SERIE_LABELS } from "@/lib/types";

const t = fr.admin.eleves;

export function nomClasse({ niveau, serie }: Parcours): string {
  return serie ? `${NIVEAU_LABELS[niveau]} · Série ${SERIE_LABELS[serie]}` : NIVEAU_LABELS[niveau];
}

const DATE = new Intl.DateTimeFormat("fr-FR", { dateStyle: "long", timeZone: "Africa/Dakar" });

export function dateLongue(iso: string | null): string {
  const date = iso ? new Date(iso) : null;
  return date && !Number.isNaN(date.getTime()) ? DATE.format(date) : t.aucun;
}

export function nomEleve(eleve: Pick<Eleve, "nom" | "prenom">): string {
  return eleve.nom || eleve.prenom || t.sansNom;
}

/** Repère de l'élève, toujours montré près de son numéro d'élève. */
export function contactEleve(eleve: Pick<Eleve, "email" | "telephone">): string {
  return eleve.email || eleve.telephone || t.sansEmail;
}

/** Liste « libellé : valeur ». `courtes` : deux colonnes même sur téléphone. */
export function Lignes({ lignes, courtes = false }: { lignes: [string, React.ReactNode][]; courtes?: boolean }) {
  return (
    <dl className={`mt-2 grid gap-x-4 gap-y-1.5 text-[0.8rem] ${courtes ? "grid-cols-2" : "sm:grid-cols-2"}`}>
      {lignes.map(([libelle, valeur]) => (
        <div key={libelle}>
          <dt className="text-[0.7rem] text-ink-muted">{libelle}</dt>
          <dd className={`wrap-anywhere text-ink ${libelle === t.numero ? "font-mono tracking-wider" : ""}`}>
            {valeur}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** Ce qui distingue deux élèves du même nom. */
export function IdentiteEleve({ eleve }: { eleve: Eleve }) {
  return (
    <Lignes
      lignes={[
        [t.numero, eleve.numero],
        [t.email, eleve.email || t.aucun],
        [t.telephone, eleve.telephone || t.aucun],
        [t.confirme, eleve.confirme ? t.oui : t.non],
        [t.nomComplet, eleve.nom || t.aucun],
        [t.prenomApp, eleve.prenom || t.aucun],
        [t.connexion, eleve.connexion],
        [t.inscrit, dateLongue(eleve.inscritLe)],
        [t.vu, dateLongue(eleve.vuLe)],
        [t.premium, dateLongue(eleve.premiumJusquAu)],
      ]}
    />
  );
}
