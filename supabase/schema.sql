-- Save Point: tabelas da fase 2 (perfis e lista de desejos).
-- Cole tudo no Supabase em "SQL Editor" > "New query" e clique em "Run". Pode rodar mais de uma vez.

-- Perfil de cada usuário (criado automaticamente no cadastro)
create table if not exists public.perfis (
  id uuid primary key references auth.users (id) on delete cascade,
  nome text,
  lojas text[] not null default '{}',
  plataformas text[] not null default '{}',
  criado_em timestamptz not null default now()
);

-- Jogos que o usuário quer acompanhar (base dos alertas de promoção da fase 3)
create table if not exists public.lista_desejos (
  user_id uuid not null references auth.users (id) on delete cascade,
  slug text not null,
  nome text not null,
  adicionado_em timestamptz not null default now(),
  primary key (user_id, slug)
);

-- Permissões: usuários logados ("authenticated") podem usar as tabelas.
-- Projetos novos do Supabase não dão essa permissão sozinhos para tabelas criadas no SQL Editor.
grant usage on schema public to authenticated;
grant select, insert, update on table public.perfis to authenticated;
grant select, insert, delete on table public.lista_desejos to authenticated;

-- Segurança: cada pessoa só enxerga e altera os próprios dados
alter table public.perfis enable row level security;
alter table public.lista_desejos enable row level security;

drop policy if exists "perfil: ler o próprio" on public.perfis;
drop policy if exists "perfil: criar o próprio" on public.perfis;
drop policy if exists "perfil: atualizar o próprio" on public.perfis;
create policy "perfil: ler o próprio" on public.perfis for select using ((select auth.uid()) = id);
create policy "perfil: criar o próprio" on public.perfis for insert with check ((select auth.uid()) = id);
create policy "perfil: atualizar o próprio" on public.perfis for update using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

drop policy if exists "desejos: ler os próprios" on public.lista_desejos;
drop policy if exists "desejos: adicionar os próprios" on public.lista_desejos;
drop policy if exists "desejos: remover os próprios" on public.lista_desejos;
create policy "desejos: ler os próprios" on public.lista_desejos for select using ((select auth.uid()) = user_id);
create policy "desejos: adicionar os próprios" on public.lista_desejos for insert with check ((select auth.uid()) = user_id);
create policy "desejos: remover os próprios" on public.lista_desejos for delete using ((select auth.uid()) = user_id);

-- Cria o perfil automaticamente quando alguém se cadastra
create or replace function public.cria_perfil()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.perfis (id, nome)
  values (new.id, new.raw_user_meta_data ->> 'nome')
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists ao_criar_usuario on auth.users;
create trigger ao_criar_usuario
  after insert on auth.users
  for each row execute function public.cria_perfil();
