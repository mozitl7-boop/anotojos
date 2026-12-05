-- Ejecutar en el proyecto de Supabase del restaurante (separado del ERP).
create table if not exists estado_menu (id integer primary key, datos jsonb not null default '{}', actualizado timestamptz default now());
alter table estado_menu enable row level security; -- solo se accede con la service key desde /api/estado
grant usage on schema public to service_role;
grant select, insert, update on table public.estado_menu to service_role;

do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public'
      and tablename = 'estado_menu'
      and policyname = 'service_role_estado_menu_access'
  ) then
    create policy service_role_estado_menu_access on public.estado_menu
      for all to service_role using (true) with check (true);
  end if;
end
$$;
