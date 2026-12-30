-- ===========================================================================
-- Kayjang — schéma Supabase
--
-- Les contenus restent lus dans `src/content/` (Markdown + frontmatter).
-- La base porte les comptes, abonnements, paiements, quota IA et données
-- synchronisées (section « SaaS »). Obligatoire en production dès que l'IA
-- payante ou le paiement est activé. Le script est idempotent : on peut le
-- rejouer dans l'éditeur SQL de Supabase après chaque mise à jour.
--
-- Ordre d'exécution : extensions → types → tables → index → triggers → RLS.
-- ===========================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Types
-- ---------------------------------------------------------------------------

do $$
begin
  create type niveau as enum ('3eme', 'seconde', 'premiere', 'terminale');
exception when duplicate_object then null;
end $$;

do $$
begin
  create type matiere as enum (
    'maths', 'pc', 'svt', 'francais', 'histoire',
    'geographie', 'anglais', 'philosophie', 'economie'
  );
exception when duplicate_object then null;
end $$;

do $$
begin
  create type serie as enum ('L', 'S1', 'S2', 'S3', 'S4', 'S5');
exception when duplicate_object then null;
end $$;

-- Bases déjà créées avec l'ancien périmètre (3 matières, séries S1/S2).
do $$
declare
  valeur text;
begin
  foreach valeur in array array[
    'francais', 'histoire', 'geographie', 'anglais', 'philosophie', 'economie'
  ] loop
    execute format('alter type matiere add value if not exists %L', valeur);
  end loop;
  foreach valeur in array array['L', 'S3', 'S4', 'S5'] loop
    execute format('alter type serie add value if not exists %L', valeur);
  end loop;
end $$;

do $$
begin
  create type difficulte as enum ('1', '2', '3');
exception when duplicate_object then null;
end $$;

do $$
begin
  create type exercice_type as enum ('entrainement', 'bac', 'bfem');
exception when duplicate_object then null;
end $$;

do $$
begin
  create type statut_chapitre as enum ('a-faire', 'en-cours', 'maitrise');
exception when duplicate_object then null;
end $$;

do $$
begin
  create type note_couleur as enum ('neutre', 'indigo', 'ambre', 'emeraude');
exception when duplicate_object then null;
end $$;

-- ---------------------------------------------------------------------------
-- Profils (un élève = un utilisateur Supabase)
-- ---------------------------------------------------------------------------

create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  prenom text not null default '',
  niveau niveau not null default 'terminale',
  serie serie,
  date_examen date,
  examen text check (examen in ('BAC', 'BFEM')),
  objectif text,
  role text not null default 'eleve' check (role in ('eleve', 'auteur', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Contenus
-- ---------------------------------------------------------------------------

create table if not exists public.chapters (
  id uuid primary key default gen_random_uuid(),
  niveau niveau not null,
  matiere matiere not null,
  slug text not null check (slug ~ '^[a-z0-9][a-z0-9-]*$'),
  titre text not null,
  accroche text not null default '',
  series serie[] not null default '{}',
  ordre integer not null default 99,
  duree integer not null default 30,
  coefficient numeric(4, 2) not null default 1,
  objectifs text[] not null default '{}',
  prerequis text[] not null default '{}',
  demo boolean not null default false,
  -- Chapitre du programme officiel dont le contenu reste à rédiger.
  en_preparation boolean not null default false,
  publie boolean not null default true,
  resume text not null default '',
  cours text not null default '',
  formules text not null default '',
  -- Auteur de la dernière modification (facultatif en démo).
  auteur_id uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (niveau, matiere, slug)
);

-- Bases déjà créées avant l'ajout du statut « en préparation ».
alter table public.chapters
  add column if not exists en_preparation boolean not null default false;

create table if not exists public.exercises (
  id uuid primary key default gen_random_uuid(),
  chapter_id uuid not null references public.chapters (id) on delete cascade,
  slug text not null check (slug ~ '^[a-z0-9][a-z0-9-]*$'),
  titre text not null,
  enonce text not null,
  solution text not null default '',
  indices text[] not null default '{}',
  difficulte integer not null default 2 check (difficulte between 1 and 3),
  type exercice_type not null default 'entrainement',
  annee integer,
  demo boolean not null default false,
  ordre integer not null default 99,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (chapter_id, slug)
);

create table if not exists public.quiz_questions (
  id uuid primary key default gen_random_uuid(),
  chapter_id uuid not null references public.chapters (id) on delete cascade,
  enonce text not null,
  options text[] not null check (array_length(options, 1) >= 2),
  bonne_reponse integer not null check (bonne_reponse >= 0),
  explication text not null default '',
  ordre integer not null default 0,
  created_at timestamptz not null default now()
);

-- Journal des modifications : permet de revenir à une version antérieure.
create table if not exists public.content_revisions (
  id uuid primary key default gen_random_uuid(),
  chapter_id uuid not null references public.chapters (id) on delete cascade,
  fichier text not null,
  contenu text not null,
  auteur_id uuid references public.profiles (id) on delete set null,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Données personnelles de l'élève
-- ---------------------------------------------------------------------------

create table if not exists public.notes (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  titre text not null default '',
  contenu text not null default '',
  etiquettes text[] not null default '{}',
  chapter_id uuid references public.chapters (id) on delete set null,
  couleur note_couleur not null default 'neutre',
  epinglee boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.progress (
  user_id uuid not null references public.profiles (id) on delete cascade,
  chapter_id uuid not null references public.chapters (id) on delete cascade,
  statut statut_chapitre not null default 'a-faire',
  derniere_visite timestamptz,
  quiz_score integer check (quiz_score between 0 and 100),
  quiz_total integer,
  reviser boolean not null default false,
  updated_at timestamptz not null default now(),
  primary key (user_id, chapter_id)
);

create table if not exists public.study_days (
  user_id uuid not null references public.profiles (id) on delete cascade,
  jour date not null,
  minutes integer not null default 0,
  primary key (user_id, jour)
);

create table if not exists public.ai_conversations (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  chapter_id uuid references public.chapters (id) on delete set null,
  titre text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.ai_messages (
  id uuid primary key default gen_random_uuid(),
  conversation_id uuid not null references public.ai_conversations (id) on delete cascade,
  role text not null check (role in ('user', 'assistant')),
  contenu text not null,
  mode text,
  demo boolean not null default false,
  created_at timestamptz not null default now()
);

-- Quota IA journalier (compteur serveur, pas de contenu personnel).
create table if not exists public.ai_usage (
  user_id uuid not null references public.profiles (id) on delete cascade,
  jour date not null default current_date,
  messages integer not null default 0,
  primary key (user_id, jour)
);

-- Mesures agrégées anonymes (aucune donnée personnelle).
create table if not exists public.analytics_events (
  id bigint generated always as identity primary key,
  nom text not null,
  matiere matiere,
  niveau niveau,
  chapter_slug text,
  cree_le timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Index
-- ---------------------------------------------------------------------------

create index if not exists chapters_lookup_idx
  on public.chapters (niveau, matiere, ordre);
create index if not exists chapters_publie_idx
  on public.chapters (publie) where publie;
create index if not exists exercises_chapter_idx
  on public.exercises (chapter_id, ordre);
create index if not exists exercises_filtre_idx
  on public.exercises (difficulte, type);
create index if not exists quiz_chapter_idx
  on public.quiz_questions (chapter_id, ordre);
create index if not exists notes_user_idx
  on public.notes (user_id, updated_at desc);
create index if not exists notes_recherche_idx
  on public.notes using gin (to_tsvector('french', titre || ' ' || contenu));
create index if not exists progress_user_idx
  on public.progress (user_id, updated_at desc);
create index if not exists analytics_nom_idx
  on public.analytics_events (nom, cree_le desc);

-- ---------------------------------------------------------------------------
-- Triggers
-- ---------------------------------------------------------------------------

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists chapters_touch on public.chapters;
create trigger chapters_touch
  before update on public.chapters
  for each row execute function public.touch_updated_at();

drop trigger if exists exercises_touch on public.exercises;
create trigger exercises_touch
  before update on public.exercises
  for each row execute function public.touch_updated_at();

drop trigger if exists notes_touch on public.notes;
create trigger notes_touch
  before update on public.notes
  for each row execute function public.touch_updated_at();

drop trigger if exists profiles_touch on public.profiles;
create trigger profiles_touch
  before update on public.profiles
  for each row execute function public.touch_updated_at();

drop trigger if exists ai_conversations_touch on public.ai_conversations;
create trigger ai_conversations_touch
  before update on public.ai_conversations
  for each row execute function public.touch_updated_at();

-- Crée automatiquement un profil à l'inscription.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, prenom)
  values (new.id, coalesce(new.raw_user_meta_data ->> 'prenom', ''))
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------

alter table public.profiles enable row level security;
alter table public.chapters enable row level security;
alter table public.exercises enable row level security;
alter table public.quiz_questions enable row level security;
alter table public.content_revisions enable row level security;
alter table public.notes enable row level security;
alter table public.progress enable row level security;
alter table public.study_days enable row level security;
alter table public.ai_conversations enable row level security;
alter table public.ai_messages enable row level security;
alter table public.ai_usage enable row level security;
alter table public.analytics_events enable row level security;

-- Profil : chacun lit et met à jour le sien.
drop policy if exists "profil lecture" on public.profiles;
create policy "profil lecture" on public.profiles
  for select using (auth.uid() = id);

drop policy if exists "profil mise a jour" on public.profiles;
create policy "profil mise a jour" on public.profiles
  for update using (auth.uid() = id) with check (auth.uid() = id);

-- Contenus publiés : lecture publique.
drop policy if exists "chapitres publics" on public.chapters;
create policy "chapitres publics" on public.chapters
  for select using (publie);

drop policy if exists "exercices publics" on public.exercises;
create policy "exercices publics" on public.exercises
  for select using (
    exists (
      select 1 from public.chapters c
      where c.id = chapter_id and c.publie
    )
  );

drop policy if exists "quiz publics" on public.quiz_questions;
create policy "quiz publics" on public.quiz_questions
  for select using (
    exists (
      select 1 from public.chapters c
      where c.id = chapter_id and c.publie
    )
  );

-- Auteurs : écriture sur les contenus.
drop policy if exists "auteurs ecriture chapitres" on public.chapters;
create policy "auteurs ecriture chapitres" on public.chapters
  for all using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('auteur', 'admin')
    )
  )
  with check (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('auteur', 'admin')
    )
  );

drop policy if exists "auteurs ecriture exercices" on public.exercises;
create policy "auteurs ecriture exercices" on public.exercises
  for all using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('auteur', 'admin')
    )
  )
  with check (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('auteur', 'admin')
    )
  );

drop policy if exists "auteurs ecriture quiz" on public.quiz_questions;
create policy "auteurs ecriture quiz" on public.quiz_questions
  for all using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('auteur', 'admin')
    )
  )
  with check (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('auteur', 'admin')
    )
  );

-- Données personnelles : strictement cloisonnées par utilisateur.
do $$
declare
  table_name text;
begin
  foreach table_name in array array[
    'notes', 'progress', 'study_days', 'ai_conversations'
  ]
  loop
    execute format('drop policy if exists "%s proprietaire" on public.%I', table_name, table_name);
    execute format(
      'create policy "%s proprietaire" on public.%I for all using (auth.uid() = user_id) with check (auth.uid() = user_id)',
      table_name,
      table_name
    );
  end loop;
end $$;

-- Compteur IA : lecture seule pour l'élève. Avant, la politique « for all »
-- lui permettait de remettre son propre quota à zéro.
drop policy if exists "ai_usage proprietaire" on public.ai_usage;
drop policy if exists "ai_usage lecture" on public.ai_usage;
create policy "ai_usage lecture" on public.ai_usage
  for select using (auth.uid() = user_id);

drop policy if exists "ai messages proprietaire" on public.ai_messages;
create policy "ai messages proprietaire" on public.ai_messages
  for all using (
    exists (
      select 1 from public.ai_conversations c
      where c.id = conversation_id and c.user_id = auth.uid()
    )
  )
  with check (
    exists (
      select 1 from public.ai_conversations c
      where c.id = conversation_id and c.user_id = auth.uid()
    )
  );

drop policy if exists "revisions auteurs" on public.content_revisions;
create policy "revisions auteurs" on public.content_revisions
  for all using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('auteur', 'admin')
    )
  )
  with check (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.role in ('auteur', 'admin')
    )
  );

-- Événements anonymes : insertion seule, aucune lecture côté client.
drop policy if exists "analytics insertion" on public.analytics_events;
create policy "analytics insertion" on public.analytics_events
  for insert with check (true);

-- ---------------------------------------------------------------------------
-- SaaS : abonnements, paiements, quota IA, synchronisation
--
-- Toutes ces tables sont écrites UNIQUEMENT par le serveur (clé service_role),
-- jamais par le navigateur : aucune politique d'écriture n'est créée, donc
-- un élève ne peut ni s'offrir un abonnement ni remettre son quota à zéro.
-- ---------------------------------------------------------------------------

-- Abonnement en cours : un pass prépayé, prolongé à chaque paiement.
create table if not exists public.subscriptions (
  user_id uuid primary key references public.profiles (id) on delete cascade,
  plan text not null default 'premium' check (plan in ('premium')),
  actif_jusqu_au timestamptz not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  offre text not null,
  montant integer not null check (montant > 0),
  devise text not null default 'XOF',
  jours integer not null check (jours > 0),
  fournisseur text not null,
  -- Identifiant côté fournisseur (session Wave « cos-… »).
  session_ref text,
  statut text not null default 'en_attente'
    check (statut in ('en_attente', 'paye', 'echoue')),
  created_at timestamptz not null default now(),
  paye_le timestamptz
);

create index if not exists payments_user_idx
  on public.payments (user_id, created_at desc);
create unique index if not exists payments_session_idx
  on public.payments (fournisseur, session_ref) where session_ref is not null;

-- Compteurs de quota IA. La clé contient la période :
--   u:<user>:j:2026-12-09   (jour, compte)
--   u:<user>:m:2026-12      (mois, compte)
--   a:<appareil>:j:…        (essai sans compte)
--   ip:<empreinte>:j:…      (essai, par adresse IP hachée)
create table if not exists public.ai_quota (
  cle text primary key,
  compte integer not null default 0,
  expire_le date not null
);
create index if not exists ai_quota_expire_idx on public.ai_quota (expire_le);

-- Données synchronisées entre appareils (progression, notes, profil).
create table if not exists public.user_data (
  user_id uuid not null references public.profiles (id) on delete cascade,
  cle text not null check (cle in ('progress', 'notes', 'profile')),
  valeur jsonb not null,
  updated_at timestamptz not null default now(),
  primary key (user_id, cle)
);

alter table public.subscriptions enable row level security;
alter table public.payments enable row level security;
alter table public.ai_quota enable row level security;
alter table public.user_data enable row level security;

drop policy if exists "abonnement lecture" on public.subscriptions;
create policy "abonnement lecture" on public.subscriptions
  for select using (auth.uid() = user_id);

drop policy if exists "paiements lecture" on public.payments;
create policy "paiements lecture" on public.payments
  for select using (auth.uid() = user_id);

drop policy if exists "donnees lecture" on public.user_data;
create policy "donnees lecture" on public.user_data
  for select using (auth.uid() = user_id);
-- ai_quota : aucune politique → inaccessible hors service_role.

-- Consommation atomique de plusieurs quotas (jour + mois, appareil + IP).
-- Refuse si UN des compteurs dépasserait sa limite ; sinon incrémente tout.
create or replace function public.consume_ai_quota(
  p_cles text[],
  p_limites integer[],
  p_expirations date[],
  p_cout integer
)
returns table (ok boolean, restant integer)
language plpgsql
security definer
set search_path = public
as $$
declare
  i integer;
  courant integer;
  minimum integer := null;
begin
  if p_cout < 1 then
    raise exception 'cout invalide';
  end if;

  for i in 1 .. coalesce(array_length(p_cles, 1), 0) loop
    insert into ai_quota (cle, compte, expire_le)
    values (p_cles[i], 0, p_expirations[i])
    on conflict (cle) do nothing;
  end loop;

  -- Verrouillage dans un ordre stable pour éviter les interblocages.
  perform 1 from ai_quota where cle = any (p_cles) order by cle for update;

  for i in 1 .. coalesce(array_length(p_cles, 1), 0) loop
    select compte into courant from ai_quota where cle = p_cles[i];
    if courant + p_cout > p_limites[i] then
      ok := false;
      restant := greatest(0, p_limites[i] - courant);
      return next;
      return;
    end if;
    minimum := least(coalesce(minimum, p_limites[i] - courant - p_cout), p_limites[i] - courant - p_cout);
  end loop;

  update ai_quota set compte = compte + p_cout where cle = any (p_cles);
  ok := true;
  restant := greatest(0, coalesce(minimum, 0));
  return next;
end;
$$;

-- Applique un paiement confirmé : idempotent (un webhook rejoué ne prolonge
-- pas deux fois), vérifie le montant, prolonge le pass à partir de sa date
-- de fin si elle est dans le futur.
create or replace function public.apply_payment(
  p_payment_id uuid,
  p_session_ref text,
  p_montant integer,
  p_devise text
)
returns timestamptz
language plpgsql
security definer
set search_path = public
as $$
declare
  paiement payments%rowtype;
  depart timestamptz;
  fin timestamptz;
begin
  select * into paiement from payments where id = p_payment_id for update;
  if not found then
    raise exception 'paiement introuvable';
  end if;

  if paiement.statut = 'paye' then
    select actif_jusqu_au into fin from subscriptions where user_id = paiement.user_id;
    return fin;
  end if;

  if p_montant < paiement.montant or upper(p_devise) <> upper(paiement.devise) then
    raise exception 'montant ou devise incorrects';
  end if;
  if paiement.session_ref is not null and p_session_ref is not null
     and paiement.session_ref <> p_session_ref then
    raise exception 'session de paiement incoherente';
  end if;

  update payments
  set statut = 'paye', paye_le = now(), session_ref = coalesce(session_ref, p_session_ref)
  where id = paiement.id;

  select greatest(actif_jusqu_au, now()) into depart
  from subscriptions where user_id = paiement.user_id for update;
  fin := coalesce(depart, now()) + make_interval(days => paiement.jours);

  insert into subscriptions (user_id, plan, actif_jusqu_au)
  values (paiement.user_id, 'premium', fin)
  on conflict (user_id) do update
    set actif_jusqu_au = excluded.actif_jusqu_au, plan = 'premium', updated_at = now();

  return fin;
end;
$$;

revoke all on function public.consume_ai_quota(text[], integer[], date[], integer) from public, anon, authenticated;
revoke all on function public.apply_payment(uuid, text, integer, text) from public, anon, authenticated;
grant execute on function public.consume_ai_quota(text[], integer[], date[], integer) to service_role;
grant execute on function public.apply_payment(uuid, text, integer, text) to service_role;

-- Nettoyage des compteurs expirés (à planifier avec pg_cron, ou à la main) :
--   delete from public.ai_quota where expire_le < current_date;

-- ---------------------------------------------------------------------------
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

-- ---------------------------------------------------------------------------
-- Avis des élèves et réponses de l'administrateur (page /avis, /admin/avis).
-- À exécuter une fois dans Supabase ; peut être rejoué sans risque.
-- Lecture et écriture par le serveur seulement (service_role) : aucune règle
-- RLS n'ouvre la table aux navigateurs. Supprimer un compte supprime ses avis.
create table if not exists public.avis (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles (id) on delete cascade,
  type text not null check (type in ('ajout', 'amelioration', 'erreur', 'autre')),
  message text not null check (char_length(message) between 1 and 1000),
  -- Chapitre concerné (« /chapitre/… »), quand l'élève signale une erreur.
  page text check (char_length(page) <= 200),
  cree_le timestamptz not null default now(),
  reponse text check (char_length(reponse) between 1 and 1000),
  repondu_le timestamptz,
  lue_le timestamptz
);
create index if not exists avis_user_idx on public.avis (user_id, cree_le desc);
create index if not exists avis_cree_idx on public.avis (cree_le desc);
create index if not exists avis_sans_reponse_idx on public.avis (cree_le desc) where reponse is null;

alter table public.avis enable row level security;
revoke all on table public.avis from anon, authenticated;
grant select, insert, update on table public.avis to service_role;
