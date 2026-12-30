-- Kayjang : suivi de l'IA et supervision (extrait de supabase/schema.sql, lignes 669 à la fin).
-- À coller tel quel dans Supabase → SQL Editor → Run. Sans risque à relancer.

-- Suivi de l'IA et des élèves connectés (page /admin/suivi)
--
-- Aucune donnée personnelle : ni texte de message, ni identifiant d'élève
-- dans ai_appels ; une empreinte anonyme (HMAC) dans presence. Écrit et lu
-- uniquement par le serveur (service_role) : aucune politique RLS.
-- ---------------------------------------------------------------------------

create table if not exists public.ai_appels (
  id bigint generated always as identity primary key,
  cree_le timestamptz not null default now(),
  prevu text not null,
  fournisseur text not null,
  mode text not null,
  complexite text not null,
  statut integer not null,
  code text,
  duree_ms integer not null,
  premier_mot_ms integer,
  jetons_entree integer,
  jetons_sortie integer
);
create index if not exists ai_appels_cree_idx on public.ai_appels (cree_le);

create table if not exists public.presence (
  cle text primary key,
  plan text not null,
  vu_le timestamptz not null default now()
);
create index if not exists presence_vu_idx on public.presence (vu_le);

alter table public.ai_appels enable row level security;
alter table public.presence enable row level security;

-- Agrégats par minute, heure ou jour et par fournisseur.
create or replace function public.ai_stats(p_depuis timestamptz, p_pas text)
returns table (
  periode timestamptz,
  fournisseur text,
  appels bigint,
  erreurs bigint,
  debordements bigint,
  simples bigint,
  complexes bigint,
  jetons_entree bigint,
  jetons_sortie bigint,
  duree_totale_ms bigint,
  premier_mot_total_ms bigint,
  premier_mot_n bigint
)
language sql
stable
security definer
set search_path = public
as $$
  select
    date_trunc(p_pas, a.cree_le, 'UTC') as periode,
    a.fournisseur,
    count(*),
    count(*) filter (where a.statut >= 400 or a.code is not null),
    count(*) filter (where a.prevu <> a.fournisseur),
    count(*) filter (where a.complexite = 'simple'),
    count(*) filter (where a.complexite = 'complexe'),
    coalesce(sum(a.jetons_entree), 0),
    coalesce(sum(a.jetons_sortie), 0),
    coalesce(sum(a.duree_ms), 0),
    coalesce(sum(a.premier_mot_ms), 0),
    count(a.premier_mot_ms)
  from ai_appels a
  where a.cree_le >= p_depuis
    and p_pas in ('minute', 'hour', 'day')
  group by 1, 2
  order by 1;
$$;

-- Pics par fournisseur, minute par minute : questions par minute et réponses
-- en cours en même temps (somme des durées de la minute ÷ 60 s).
create or replace function public.ai_pics(p_depuis timestamptz)
returns table (fournisseur text, appels_minute_max bigint, simultanes_max numeric)
language sql
stable
security definer
set search_path = public
as $$
  select m.fournisseur, max(m.appels), max(m.duree) / 60000.0
  from (
    select a.fournisseur, date_trunc('minute', a.cree_le) as minute,
      count(*) as appels, sum(a.duree_ms) as duree
    from ai_appels a
    where a.cree_le >= p_depuis
    group by 1, 2
  ) m
  group by m.fournisseur;
$$;

-- Élèves vus dans la fenêtre (connectés maintenant) et depuis minuit UTC.
create or replace function public.presence_stats(p_fenetre_s integer)
returns table (plan text, actifs bigint, aujourdhui bigint)
language sql
stable
security definer
set search_path = public
as $$
  select
    p.plan,
    count(*) filter (where p.vu_le >= now() - make_interval(secs => p_fenetre_s)),
    count(*) filter (where p.vu_le >= date_trunc('day', now(), 'UTC'))
  from presence p
  where p.vu_le >= least(now() - make_interval(secs => p_fenetre_s), date_trunc('day', now(), 'UTC'))
  group by p.plan;
$$;

revoke all on function public.ai_stats(timestamptz, text) from public, anon, authenticated;
revoke all on function public.presence_stats(integer) from public, anon, authenticated;
revoke all on function public.ai_pics(timestamptz) from public, anon, authenticated;
grant execute on function public.ai_pics(timestamptz) to service_role;
grant execute on function public.ai_stats(timestamptz, text) to service_role;
grant execute on function public.presence_stats(integer) to service_role;

-- Nettoyage (à planifier avec pg_cron, ou à la main) :
--   delete from public.ai_appels where cree_le < now() - interval '90 days';
--   delete from public.presence where vu_le < now() - interval '2 days';

-- ---------------------------------------------------------------------------
-- Supervision de l'application (page /admin/supervision, flux temps réel)
--
-- activite_jour : une ligne par élève (empreinte anonyme) et par jour, pour
--   les actifs du jour, de la semaine et du mois.
-- journal_erreurs : erreurs serveur captées par instrumentation.ts (chemin
--   sans paramètres, message tronqué).
-- Les fonctions renvoient du JSON en un seul appel : le flux temps réel les
-- interroge toutes les quelques secondes.
-- ---------------------------------------------------------------------------

create table if not exists public.activite_jour (
  jour date not null default (now() at time zone 'UTC')::date,
  cle text not null,
  plan text not null,
  primary key (jour, cle)
);

create table if not exists public.journal_erreurs (
  id bigint generated always as identity primary key,
  cree_le timestamptz not null default now(),
  chemin text not null,
  methode text not null,
  type_route text,
  message text not null,
  digest text
);
create index if not exists journal_erreurs_cree_idx on public.journal_erreurs (cree_le);

alter table public.activite_jour enable row level security;
alter table public.journal_erreurs enable row level security;

-- Signal de présence : élève vu maintenant + actif aujourd'hui, en un appel.
create or replace function public.ping_presence(p_cle text, p_plan text)
returns void
language sql
security definer
set search_path = public
as $$
  insert into presence (cle, plan, vu_le) values (p_cle, p_plan, now())
  on conflict (cle) do update set plan = excluded.plan, vu_le = excluded.vu_le;
  insert into activite_jour (jour, cle, plan)
  values ((now() at time zone 'UTC')::date, p_cle, p_plan)
  on conflict (jour, cle) do update set plan = excluded.plan;
$$;

-- Instantané : tout ce que la page de supervision affiche en direct.
create or replace function public.supervision_instantane(p_fenetre_s integer)
returns jsonb
language sql
stable
security definer
set search_path = public, auth
as $$
  with
    bornes as (
      select
        now() as maintenant,
        date_trunc('day', now(), 'UTC') as minuit,
        (now() at time zone 'UTC')::date as aujourdhui
    ),
    ia as (
      select
        count(*) filter (where a.cree_le >= now() - interval '1 minute') as minute,
        count(*) filter (where a.cree_le >= now() - interval '1 hour') as heure,
        count(*) filter (where a.cree_le >= (select minuit from bornes)) as jour,
        count(*) filter (where a.cree_le >= now() - interval '1 hour'
          and (a.statut >= 400 or a.code is not null)) as erreurs_heure,
        count(*) filter (where a.fournisseur = 'gemini' and a.cree_le >= now() - interval '15 minutes') as gemini_15,
        count(*) filter (where a.fournisseur = 'gemini' and a.cree_le >= now() - interval '15 minutes'
          and (a.statut >= 400 or a.code is not null)) as gemini_erreurs_15,
        count(*) filter (where a.fournisseur = 'deepseek' and a.cree_le >= now() - interval '15 minutes') as deepseek_15,
        count(*) filter (where a.fournisseur = 'deepseek' and a.cree_le >= now() - interval '15 minutes'
          and (a.statut >= 400 or a.code is not null)) as deepseek_erreurs_15,
        avg(a.premier_mot_ms) filter (where a.cree_le >= now() - interval '1 hour') as premier_mot_ms
      from ai_appels a
      where a.cree_le >= least(now() - interval '1 hour', (select minuit from bornes))
    ),
    pres as (
      select
        count(*) filter (where p.plan = 'essai') as essai,
        count(*) filter (where p.plan = 'gratuit') as gratuit,
        count(*) filter (where p.plan = 'premium') as premium
      from presence p
      where p.vu_le >= now() - make_interval(secs => p_fenetre_s)
    ),
    act as (
      select
        count(distinct j.cle) filter (where j.jour = (select aujourdhui from bornes)) as jour,
        count(distinct j.cle) filter (where j.jour > (select aujourdhui from bornes) - 7) as semaine,
        count(distinct j.cle) as mois
      from activite_jour j
      where j.jour > (select aujourdhui from bornes) - 30
    ),
    comptes as (
      select
        count(*) as total,
        count(*) filter (where u.created_at >= (select minuit from bornes)) as jour,
        count(*) filter (where u.created_at >= now() - interval '7 days') as semaine
      from auth.users u
    ),
    abonnes as (
      select count(*) as actifs from subscriptions s where s.actif_jusqu_au > now()
    ),
    paie as (
      select
        coalesce(sum(p.montant) filter (where p.statut = 'paye' and p.paye_le >= (select minuit from bornes)), 0) as revenus_jour,
        coalesce(sum(p.montant) filter (where p.statut = 'paye' and p.paye_le >= now() - interval '30 days'), 0) as revenus_30j,
        count(*) filter (where p.statut = 'paye' and p.paye_le >= (select minuit from bornes)) as payes_jour,
        count(*) filter (where p.statut = 'en_attente' and p.created_at < now() - interval '30 minutes'
          and p.created_at >= now() - interval '1 day') as bloques,
        count(*) filter (where p.statut = 'echoue' and p.created_at >= (select minuit from bornes)) as echoues_jour
      from payments p
      where p.created_at >= now() - interval '31 days' or p.paye_le >= now() - interval '31 days'
    ),
    err as (
      select
        count(*) filter (where e.cree_le >= now() - interval '1 hour') as heure,
        count(*) as jour
      from journal_erreurs e
      where e.cree_le >= now() - interval '24 hours'
    ),
    err_top as (
      select coalesce(jsonb_agg(t order by t.nombre desc), '[]'::jsonb) as liste
      from (
        select e.chemin, count(*) as nombre, max(e.cree_le) as dernier
        from journal_erreurs e
        where e.cree_le >= now() - interval '24 hours'
        group by e.chemin
        order by count(*) desc
        limit 5
      ) t
    )
  select jsonb_build_object(
    'ia', to_jsonb(ia.*),
    'presence', to_jsonb(pres.*),
    'actifs', to_jsonb(act.*),
    'comptes', to_jsonb(comptes.*),
    'premium_actifs', abonnes.actifs,
    'paiements', to_jsonb(paie.*),
    'erreurs', to_jsonb(err.*),
    'erreurs_top', err_top.liste
  )
  from ia, pres, act, comptes, abonnes, paie, err, err_top;
$$;

-- Séries journalières (30 jours au plus) : actifs, inscriptions, revenus,
-- questions à l'IA, erreurs serveur.
create or replace function public.supervision_series(p_jours integer)
returns jsonb
language sql
stable
security definer
set search_path = public, auth
as $$
  with jours as (
    select generate_series(
      (now() at time zone 'UTC')::date - (least(greatest(p_jours, 1), 90) - 1),
      (now() at time zone 'UTC')::date,
      interval '1 day'
    )::date as jour
  )
  select coalesce(jsonb_agg(jsonb_build_object(
    'jour', j.jour,
    'actifs', (select count(*) from activite_jour a where a.jour = j.jour),
    'inscriptions', (select count(*) from auth.users u where (u.created_at at time zone 'UTC')::date = j.jour),
    'revenus', (select coalesce(sum(p.montant), 0) from payments p
                where p.statut = 'paye' and (p.paye_le at time zone 'UTC')::date = j.jour),
    'questions', (select count(*) from ai_appels i where (i.cree_le at time zone 'UTC')::date = j.jour),
    'erreurs', (select count(*) from journal_erreurs e where (e.cree_le at time zone 'UTC')::date = j.jour)
  ) order by j.jour), '[]'::jsonb)
  from jours j;
$$;

-- Fil d'activité : derniers événements, sans e-mail ni contenu de message.
create or replace function public.supervision_fil(p_limite integer)
returns jsonb
language sql
stable
security definer
set search_path = public, auth
as $$
  select coalesce(jsonb_agg(f order by f.quand desc), '[]'::jsonb)
  from (
    (select 'inscription' as type, u.created_at as quand,
       coalesce(u.raw_app_meta_data ->> 'provider', 'email') as detail, null::text as niveau
     from auth.users u
     where u.created_at >= now() - interval '7 days'
     order by u.created_at desc limit p_limite)
    union all
    (select 'paiement', coalesce(p.paye_le, p.created_at),
       p.offre || ' · ' || p.montant || ' ' || p.devise, p.statut
     from payments p
     where p.created_at >= now() - interval '7 days'
     order by p.created_at desc limit p_limite)
    union all
    (select 'erreur_ia', a.cree_le,
       a.fournisseur || ' · ' || a.mode || ' · ' || coalesce(a.code, a.statut::text), null
     from ai_appels a
     where a.cree_le >= now() - interval '1 day' and (a.statut >= 400 or a.code is not null)
     order by a.cree_le desc limit p_limite)
    union all
    (select 'erreur_serveur', e.cree_le, e.methode || ' ' || e.chemin || ' · ' || left(e.message, 160), e.type_route
     from journal_erreurs e
     where e.cree_le >= now() - interval '1 day'
     order by e.cree_le desc limit p_limite)
    order by quand desc
    limit p_limite
  ) f;
$$;

revoke all on function public.ping_presence(text, text) from public, anon, authenticated;
revoke all on function public.supervision_instantane(integer) from public, anon, authenticated;
revoke all on function public.supervision_series(integer) from public, anon, authenticated;
revoke all on function public.supervision_fil(integer) from public, anon, authenticated;
grant execute on function public.ping_presence(text, text) to service_role;
grant execute on function public.supervision_instantane(integer) to service_role;
grant execute on function public.supervision_series(integer) to service_role;
grant execute on function public.supervision_fil(integer) to service_role;

-- Nettoyage (à planifier avec pg_cron, ou à la main) :
--   delete from public.activite_jour where jour < current_date - 400;
--   delete from public.journal_erreurs where cree_le < now() - interval '90 days';

-- ---------------------------------------------------------------------------
-- Vue de lecture agrégée (facultative)
-- ---------------------------------------------------------------------------

create or replace view public.chapters_publics
with (security_invoker = true)
as
select
  c.id,
  c.niveau,
  c.matiere,
  c.slug,
  c.titre,
  c.accroche,
  c.series,
  c.ordre,
  c.duree,
  c.coefficient,
  c.objectifs,
  c.prerequis,
  c.demo,
  c.en_preparation,
  c.updated_at,
  (select count(*) from public.exercises e where e.chapter_id = c.id) as exercices,
  (select count(*) from public.quiz_questions q where q.chapter_id = c.id) as questions
from public.chapters c
where c.publie;

comment on view public.chapters_publics is
  'Vue de lecture utilisée par l''application une fois Supabase branché.';
