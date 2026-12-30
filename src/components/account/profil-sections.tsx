"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { CalendarDays, Check, Database, Download, Lock, RotateCcw, Trash2, User } from "lucide-react";

import { SupprimerCompte } from "@/components/account/supprimer-compte";
import { useAccount } from "@/components/providers/account-provider";
import { useAi } from "@/components/providers/ai-provider";
import { useNotes } from "@/components/providers/notes-provider";
import { useProfile } from "@/components/providers/profile-provider";
import { useProgress } from "@/components/providers/progress-provider";
import { useSettings } from "@/components/providers/settings-provider";
import { useUi } from "@/components/providers/ui-provider";
import { Section } from "@/components/settings/settings-view";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/primitives";
import { fr } from "@/lib/i18n/fr";
import { SERIE_DETAIL } from "@/lib/series";

/** Le parcours scolaire et les données personnelles : tout ce qui concerne l'élève, pas l'appareil. */
export function ProfilSections() {
  const router = useRouter();
  const { profile, updateProfile, resetProfile } = useProfile();
  const { etat, rafraichir } = useAccount();
  const { settings, reset: resetSettings } = useSettings();
  const { progress, reset: resetProgress } = useProgress();
  const { notes, reset: resetNotes } = useNotes();
  const { conversations, remaining } = useAi();
  const { toast } = useUi();

  const [prenom, setPrenom] = useState(profile?.prenom ?? "");
  const [dateExamen, setDateExamen] = useState(profile?.dateExamen ?? "");
  const [objectif, setObjectif] = useState(profile?.objectif ?? "");

  const chapitresMaitrises = useMemo(
    () => Object.values(progress.statuts).filter((statut) => statut === "maitrise").length,
    [progress.statuts],
  );

  const enregistrerParcours = () => {
    updateProfile({
      prenom: prenom.trim(),
      dateExamen: dateExamen || null,
      objectif: objectif.trim() || null,
    });
    toast(fr.reglages.parcoursEnregistre, "success");
  };

  const exporterDonnees = () => {
    const payload = { exportedAt: new Date().toISOString(), profile, progress, notes, settings };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "jang-sauvegarde.json";
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast(fr.reglages.donneesExportees, "success");
  };

  const effacerProgression = () => {
    if (!window.confirm(fr.reglages.confirmerProgression)) return;
    resetProgress();
    toast(fr.reglages.progressionEffacee, "success");
  };

  const effacerTout = async () => {
    if (!window.confirm(fr.reglages.effacerConfirmer)) return;
    resetProgress();
    resetNotes();
    resetSettings();
    resetProfile();
    toast(fr.reglages.donneesEffacees, "success");
    if (etat.connecte) {
      // Le niveau appartient au compte : il revient avec lui.
      await rafraichir();
      router.replace("/tableau-de-bord");
      return;
    }
    router.replace("/commencer");
  };

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
      <Section
        icon={<User size={17} aria-hidden="true" />}
        title={fr.reglages.parcours}
        description={fr.reglages.parcoursAide}
        action={
          <Badge tone={profile?.examen === "BAC" ? "accent" : "neutral"}>
            {profile?.examen ?? "—"}
          </Badge>
        }
      >
        <div className="space-y-3">
          <label className="block">
            <span className="mb-1 block text-[0.72rem] text-ink-muted">
              {fr.reglages.prenom}
            </span>
            <input
              value={prenom}
              onChange={(event) => setPrenom(event.target.value)}
              className="input"
              maxLength={40}
              placeholder={fr.commencer.prenomPlaceholder}
            />
          </label>

          {/* Un compte, un niveau, une série : affichés, jamais modifiables ici. */}
          <div className="rounded-xl border border-line bg-[var(--surface)] px-3 py-2.5">
            <p className="text-[0.72rem] text-ink-muted">
              {fr.reglages.niveau}
              {profile?.serie ? ` · ${fr.reglages.serie}` : ""}
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 text-[0.9rem] font-semibold text-ink">
              <Lock size={13} className="text-ink-muted" aria-hidden="true" />
              {profile ? fr.niveaux[profile.niveau] : "—"}
              {profile?.serie ? ` · ${fr.series[profile.serie]}` : ""}
            </p>
            {profile?.serie && (
              <p className="mt-0.5 text-[0.7rem] leading-relaxed text-ink-muted">
                {SERIE_DETAIL[profile.serie]}
              </p>
            )}
            {etat.connecte && (
              <p className="mt-1 text-[0.7rem] leading-relaxed text-ink-muted">
                {fr.reglages.parcoursDefinitif}
              </p>
            )}
          </div>

          <div className="grid gap-2 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 flex items-center gap-1 text-[0.72rem] text-ink-muted">
                <CalendarDays size={11} aria-hidden="true" />
                {fr.reglages.dateExamen}
              </span>
              <input
                type="date"
                value={dateExamen ?? ""}
                onChange={(event) => setDateExamen(event.target.value)}
                className="input py-1.5 text-[0.8rem]"
              />
            </label>

            <label className="block">
              <span className="mb-1 block text-[0.72rem] text-ink-muted">
                {fr.reglages.objectif}
              </span>
              <input
                value={objectif}
                onChange={(event) => setObjectif(event.target.value)}
                className="input py-1.5 text-[0.8rem]"
                placeholder={fr.commencer.objectifPlaceholder}
                maxLength={80}
              />
            </label>
          </div>

          <div className="flex flex-wrap items-center gap-2 border-t border-line pt-3">
            <Button size="sm" onClick={enregistrerParcours}>
              <Check size={14} aria-hidden="true" />
              {fr.actions.enregistrer}
            </Button>
            {/* Sans comptes (développement local), le choix reste libre. */}
            {!etat.connecte && (
              <Button variant="quiet" size="sm" onClick={() => router.push("/commencer")}>
                {fr.commencer.modifier}
              </Button>
            )}
          </div>
        </div>
      </Section>

      <Section
        icon={<Database size={17} aria-hidden="true" />}
        title={fr.reglages.compte}
        description={fr.reglages.donneesAide}
      >
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-xl border border-line bg-[var(--surface)] px-3 py-2.5">
              <p className="font-display text-lg font-semibold text-ink">{notes.length}</p>
              <p className="text-[0.64rem] uppercase tracking-[0.12em] text-ink-muted">
                {fr.commun.notes}
              </p>
            </div>
            <div className="rounded-xl border border-line bg-[var(--surface)] px-3 py-2.5">
              <p className="font-display text-lg font-semibold text-ink">
                {conversations.length}
              </p>
              <p className="text-[0.64rem] uppercase tracking-[0.12em] text-ink-muted">
                {fr.ai.historique}
              </p>
            </div>
            <div className="rounded-xl border border-line bg-[var(--surface)] px-3 py-2.5">
              <p className="font-display text-lg font-semibold text-ink">
                {chapitresMaitrises}
              </p>
              <p className="text-[0.64rem] uppercase tracking-[0.12em] text-ink-muted">
                {fr.tableau.chapitresMaitrises}
              </p>
            </div>
            <div className="rounded-xl border border-line bg-[var(--surface)] px-3 py-2.5">
              <p className="font-display text-lg font-semibold text-ink">
                {remaining === null ? "∞" : remaining}
              </p>
              <p className="text-[0.64rem] uppercase tracking-[0.12em] text-ink-muted">
                {fr.reglages.quotaIa}
              </p>
            </div>
          </div>

          <p className="text-[0.68rem] leading-relaxed text-ink-muted">
            {fr.reglages.compteAide}
          </p>

          <div className="flex flex-wrap gap-2 border-t border-line pt-3">
            <Button variant="ghost" size="sm" onClick={exporterDonnees}>
              <Download size={13} aria-hidden="true" />
              {fr.reglages.exporterDonnees}
            </Button>
            <Button variant="quiet" size="sm" onClick={effacerProgression}>
              <RotateCcw size={13} aria-hidden="true" />
              {fr.reglages.effacerProgression}
            </Button>
            <Button
              variant="quiet"
              size="sm"
              onClick={() => void effacerTout()}
              className="text-[var(--ia-corail-fort)] hover:text-[var(--ia-corail)]"
            >
              <Trash2 size={13} aria-hidden="true" />
              {fr.reglages.effacerDonnees}
            </Button>
          </div>
          <SupprimerCompte />
        </div>
      </Section>
    </div>
  );
}
