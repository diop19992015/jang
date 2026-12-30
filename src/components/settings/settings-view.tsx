"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Download,
  Info,
  Palette,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Type,
  Zap,
} from "lucide-react";

import { LienAvis } from "@/components/avis/reponse-avis";
import { LiensLegaux } from "@/components/legal/liens-legaux";
import { useInstall } from "@/components/providers/install-provider";
import { useProfile } from "@/components/providers/profile-provider";
import { useSettings } from "@/components/providers/settings-provider";
import { useUi } from "@/components/providers/ui-provider";
import { PageHeader } from "@/components/shell/app-shell";
import { Button } from "@/components/ui/button";
import { GlassCard } from "@/components/ui/glass-card";
import { Badge } from "@/components/ui/primitives";
import { fr } from "@/lib/i18n/fr";
import { SERIE_LABELS } from "@/lib/types";
import { cn } from "@/lib/utils";

function Segmented<T extends string>({
  value,
  options,
  onChange,
  label,
}: {
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
  label: string;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="flex flex-wrap gap-1 rounded-xl border border-line bg-[var(--surface)] p-1"
    >
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          aria-pressed={value === option.value}
          className={cn(
            "flex-1 rounded-lg px-2.5 py-1.5 text-[0.74rem] font-medium transition-colors",
            value === option.value
              ? "bg-[var(--accent-strong)] text-[var(--accent-contrast)]"
              : "text-ink-muted hover:text-ink",
          )}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}

export function Section({
  icon,
  title,
  description,
  children,
  action,
}: {
  icon: React.ReactNode;
  title: string;
  description?: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <GlassCard className="p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
            {icon}
          </span>
          <div>
            <h2 className="font-display text-[1rem] font-semibold text-ink">{title}</h2>
            {description && (
              <p className="mt-0.5 text-[0.74rem] leading-relaxed text-ink-muted">
                {description}
              </p>
            )}
          </div>
        </div>
        {action}
      </div>
      <div className="mt-4">{children}</div>
    </GlassCard>
  );
}

/** Thème, taille du texte, animations et mode léger : aussi seul sur /apparence. */
export function SectionApparence() {
  const { settings, lite, autoLite, setSetting } = useSettings();
  return (
    <Section
      icon={<Palette size={17} aria-hidden="true" />}
      title={fr.reglages.apparence}
      description={fr.reglages.apparenceAide}
    >
      <div className="space-y-4">
        <div>
          <p className="mb-1.5 flex items-center gap-1.5 text-[0.78rem] font-medium text-ink-soft">
            {fr.reglages.theme}
            {lite && (
              <span className="inline-flex items-center gap-1 text-[0.62rem] text-ink-muted">
                <Zap size={10} aria-hidden="true" />
                {fr.reglages.modeLegerActif}
              </span>
            )}
          </p>
          <Segmented
            label={fr.reglages.theme}
            value={settings.theme}
            onChange={(value) => setSetting("theme", value)}
            options={[
              { value: "clair", label: fr.reglages.themeClair },
              { value: "sombre", label: fr.reglages.themeSombre },
              { value: "systeme", label: fr.reglages.themeSysteme },
            ]}
          />
        </div>

        <div>
          <p className="mb-1.5 flex items-center gap-1.5 text-[0.78rem] font-medium text-ink-soft">
            <Type size={12} aria-hidden="true" />
            {fr.reglages.tailleTexte}
          </p>
          <Segmented
            label={fr.reglages.tailleTexte}
            value={settings.tailleTexte}
            onChange={(value) => setSetting("tailleTexte", value)}
            options={[
              { value: "petit", label: fr.reglages.petit },
              { value: "normal", label: fr.reglages.normal },
              { value: "grand", label: fr.reglages.grand },
              { value: "tresGrand", label: fr.reglages.tresGrand },
            ]}
          />
        </div>

        <div>
          <p className="mb-1.5 text-[0.78rem] font-medium text-ink-soft">
            {fr.reglages.animations}
          </p>
          <Segmented
            label={fr.reglages.animations}
            value={settings.animations}
            onChange={(value) => setSetting("animations", value)}
            options={[
              { value: "auto", label: fr.reglages.animationsAuto },
              { value: "reduites", label: fr.reglages.animationsReduites },
            ]}
          />
        </div>

        <div>
          <p className="mb-1.5 flex items-center gap-1.5 text-[0.78rem] font-medium text-ink-soft">
            <Zap size={12} aria-hidden="true" />
            {fr.reglages.modeLeger}
          </p>
          <Segmented
            label={fr.reglages.modeLeger}
            value={settings.modeLeger}
            onChange={(value) => setSetting("modeLeger", value)}
            options={[
              { value: "auto", label: fr.reglages.modeAuto },
              { value: "actif", label: fr.reglages.modeActif },
              { value: "inactif", label: fr.reglages.modeInactif },
            ]}
          />
          <p className="mt-1.5 text-[0.66rem] leading-relaxed text-ink-muted">
            {fr.reglages.modeLegerAide}
          </p>
          {autoLite && (
            <p className="mt-1 inline-flex items-center gap-1 text-[0.66rem] text-[var(--ia-menthe-fort)]">
              <Check size={11} aria-hidden="true" />
              {fr.reglages.modeLegerDetecte}
            </p>
          )}
        </div>
      </div>
    </Section>
  );
}

export function SettingsView() {
  const { profile } = useProfile();
  const { toast } = useUi();

  const { peutInstaller, ios, installee, installer: lancerInstall } = useInstall();
  const [aideInstall, setAideInstall] = useState(false);

  const installer = async () => {
    if (peutInstaller) {
      if (await lancerInstall()) toast("Kayjang est installée sur ton écran d'accueil.", "success");
    } else {
      // iPhone, ou navigateur qui n'a pas (encore) proposé l'installation :
      // on montre la marche à suivre plutôt qu'un bouton inerte.
      setAideInstall(true);
    }
  };

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow={profile ? `${fr.niveaux[profile.niveau]}${profile.serie ? ` · ${SERIE_LABELS[profile.serie]}` : ""}` : undefined}
        title={fr.reglages.title}
        description={fr.reglages.subtitle}
        breadcrumb={[{ label: fr.nav.tableau, href: "/tableau-de-bord" }, { label: fr.nav.reglages }]}
        actions={
          <Badge tone="success">
            <ShieldCheck size={11} className="mr-1 inline" aria-hidden="true" />
            {fr.accueil.footerPrivacy}
          </Badge>
        }
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <SectionApparence />

        <Section
          icon={<Smartphone size={17} aria-hidden="true" />}
          title={fr.reglages.application}
          description={fr.reglages.installerAide}
        >
          <div className="space-y-3">
            {installee ? (
              <p className="rounded-xl border border-line bg-[var(--surface)] px-3 py-2.5 text-[0.72rem] leading-relaxed text-ink-muted">
                Kayjang est déjà installée sur cet appareil.
              </p>
            ) : (
              <>
                <Button size="sm" onClick={installer}>
                  <Download size={14} aria-hidden="true" />
                  {fr.reglages.installer}
                </Button>
                {(aideInstall || (!peutInstaller && !ios)) && (
                  <p
                    role={aideInstall ? "status" : undefined}
                    className="rounded-xl border border-line bg-[var(--surface)] px-3 py-2.5 text-[0.72rem] leading-relaxed text-ink-muted"
                  >
                    {ios
                      ? "Sur iPhone et iPad : touche Partager, puis « Sur l'écran d'accueil »."
                      : fr.reglages.installNonDisponible}
                  </p>
                )}
              </>
            )}

            <div className="flex items-start gap-2 rounded-xl border border-line bg-[var(--surface)] px-3 py-2.5">
              <Info size={13} className="mt-0.5 shrink-0 text-ink-muted" aria-hidden="true" />
              <p className="text-[0.7rem] leading-relaxed text-ink-muted">
                {fr.reglages.aProposTexte}
              </p>
            </div>

            <LiensLegaux className="border-t border-line pt-2 text-[0.72rem] text-ink-muted" />

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-[0.7rem] text-ink-muted">
              <span>
                {fr.reglages.version} 0.1.0 · {fr.app.nameFull}
              </span>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1 text-[var(--accent)]"
              >
                <Sparkles size={11} aria-hidden="true" />
                {fr.reglages.administrer}
                <ArrowUpRight size={11} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Section>
      </div>

      <LienAvis />
    </div>
  );
}
