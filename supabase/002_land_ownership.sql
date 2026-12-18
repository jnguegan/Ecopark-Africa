-- EcoPark Africa dashboard · land ownership + the three surveyed plots
-- Run once in Supabase: SQL Editor > New query > paste > Run.

alter table land_plots add column if not exists ownership text not null default 'foundation'
  check (ownership in ('foundation','neighbouring'));

insert into land_plots (name, ownership, area_ha, title_status, location, notes)
select * from (values
  ('Foundation plot 1 (west of the road)', 'foundation', 3.9916::numeric, 'in_progress',
   'Nkolmeyos (Nkout), Mbalmayo, Nyong-et-So''o, Centre',
   'Cadastre sketch of 15/03/2025: 3 ha 99 a 16 ca, national domain worked by M. Messi Martin, in favour of the Tsolepou Foundation.'),
  ('Foundation plot 2 (east of the road)', 'foundation', 4.1536::numeric, 'in_progress',
   'Nkolmeyos (Nkout), Mbalmayo, Nyong-et-So''o, Centre',
   'Cadastre sketch of 15/03/2025: 4 ha 15 a 36 ca. Main cabin here, near the boundary with M. Kana. Marécage (seasonal wetland) inside the plot: no building.'),
  ('Neighbouring land (Magloire Kana)', 'neighbouring', 4.86::numeric, 'in_progress',
   'Nkolmeyos (Nkout), Mbalmayo, Nyong-et-So''o, Centre',
   'Not foundation property: no investment or production. Cadastre sketch of 21/11/2024; area about 4.9 ha calculated from the boundary points. 10 m easement along the road. Possible forest-walk access only.')
) v(name, ownership, area_ha, title_status, location, notes)
where not exists (select 1 from land_plots where name like 'Foundation plot%' or name like 'Neighbouring land%');
