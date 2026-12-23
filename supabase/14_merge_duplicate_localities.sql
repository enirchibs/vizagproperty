-- Merge duplicate area names and fix wrong map positions.
-- Run once in the Supabase SQL editor. Safe to run again: it does nothing the second time.
--
--   "Tagarapuvalasa"              -> merged into "Thagarapuvalasa"   (12 listings already there)
--   "Bheemunipatnam ( Bheemili )" -> merged into "Bheemunipatnam"
--   "Madvadhara vuda colony"      -> kept as its own colony, spelling fixed to "Madhavadhara VUDA Colony"
--   PM Palem and Thagarapuvalasa  -> coordinates corrected from OpenStreetMap

begin;

-- 1. Move every reference (in any table) from the duplicate row to the row we keep, then delete the duplicate.
do $$
declare
  pair record;
  fk record;
begin
  for pair in
    select * from (values
      ('fc4635fe-8856-44a4-99c9-f68458a0b882'::uuid, '7603da11-1d77-4f94-928f-60cdf8ceed57'::uuid), -- Tagarapuvalasa -> Thagarapuvalasa
      ('b5080fc3-5a62-41ce-80a6-608fa2edd50c'::uuid, 'ec1217c8-7917-46d0-8319-31335e9c71a9'::uuid)  -- Bheemunipatnam ( Bheemili ) -> Bheemunipatnam
    ) as t(dup_id, keep_id)
  loop
    if not exists (select 1 from localities where id = pair.dup_id) then
      continue; -- already merged
    end if;

    -- every foreign-key column that points at localities.id
    for fk in
      select cl.relname as tbl, ns.nspname as sch, att.attname as col
      from pg_constraint con
      join pg_class cl on cl.oid = con.conrelid
      join pg_namespace ns on ns.oid = cl.relnamespace
      join pg_attribute att on att.attrelid = con.conrelid and att.attnum = con.conkey[1]
      where con.contype = 'f'
        and con.confrelid = 'public.localities'::regclass
        and array_length(con.conkey, 1) = 1
    loop
      execute format('update %I.%I set %I = $1 where %I = $2', fk.sch, fk.tbl, fk.col, fk.col)
        using pair.keep_id, pair.dup_id;
    end loop;

    -- properties.locality_id, in case it has no foreign-key constraint
    update properties set locality_id = pair.keep_id where locality_id = pair.dup_id;

    delete from localities where id = pair.dup_id;
  end loop;
end $$;

-- 2. Keep the VUDA colony as its own area, with the spelling fixed.
update localities
set name = 'Madhavadhara VUDA Colony'
where id = '7e26dc18-0334-4c93-8d80-719b222fb9d0' and name = 'Madvadhara vuda colony';

-- 3. Correct map positions (source: OpenStreetMap).
update localities set latitude = 17.7963, longitude = 83.3465
where id = '2b2aa4a9-7534-4550-a386-e5b6698f1baf';   -- PM Palem (was 17.7514, 83.3511)

update localities set latitude = 17.9155, longitude = 83.4243
where id = '7603da11-1d77-4f94-928f-60cdf8ceed57';   -- Thagarapuvalasa (was 17.8012, 83.4156)

commit;

-- Check: should list Thagarapuvalasa, Bheemunipatnam and Madhavadhara VUDA Colony once each,
-- with Thagarapuvalasa's listing count unchanged or higher.
select l.name, l.latitude, l.longitude, count(p.id) as approved_listings
from localities l
left join properties p on p.locality_id = l.id and p.status = 'approved'
where l.name ilike any (array['%agarapu%', '%heemun%', '%adhava%', 'PM Palem'])
group by l.id, l.name, l.latitude, l.longitude
order by l.name;
