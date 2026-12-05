-- Ejecutar en el proyecto de Supabase del restaurante (separado del ERP).
create table if not exists estado_menu (id integer primary key, datos jsonb not null default '{}', actualizado timestamptz default now());
alter table estado_menu enable row level security; -- solo se accede con la service key desde /api/estado
