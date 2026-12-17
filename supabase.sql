-- Pegar completo en Supabase > SQL Editor > Run.
create table if not exists public.formularios (
  id bigint generated always as identity primary key,
  creado timestamptz not null default now(),
  tipo text not null check (tipo in ('sponsor','colaborador')),
  estado text not null default 'nuevo' check (estado in ('nuevo','visto','respondido')),
  datos jsonb not null
);

alter table public.formularios enable row level security;

-- Cualquiera puede ENVIAR un formulario (solo insertar, con tamaño limitado)...
create policy "enviar" on public.formularios for insert to anon, authenticated
  with check (estado = 'nuevo' and length(datos::text) < 4000);

-- ...pero solo quien ingresa (Guille) puede VER y cambiar el estado.
create policy "ver" on public.formularios for select to authenticated using (true);
create policy "cambiar" on public.formularios for update to authenticated using (true) with check (true);
