-- Fix listing errors that are certain from the data itself. Run once in the Supabase SQL editor.
-- Nothing is deleted: the duplicate is marked rejected with a reason, so it can be restored.
-- Prices that look mistyped (₹1.85 house, ₹1,555 plot, ₹7.5 lakh 3BHK...) are NOT changed here:
-- only the owner knows the right figure. The query at the end lists them so you can call each owner.

begin;

-- 1. "Aaradhya Luxury Ladies hostel" was posted twice in the same minute with the same phone and photo.
update properties
set status = 'rejected',
    rejection_reason = 'Duplicate of listing 6b70743c-2aac-4249-a545-f3468b2e0132',
    updated_at = now()
where id = 'c54b502f-c24e-45e1-8d84-0464a0a83ada'
  and status = 'approved';

-- 2. "Pk boys hostel" is listed for sale at ₹5,500: that is the monthly rent.
update properties
set listing_type = 'rent',
    updated_at = now()
where id = '70bacfcb-c81b-43fc-ac71-30442d88b8a0'
  and listing_type = 'sale';

commit;

-- 3. Listings whose price needs checking with the owner (read-only).
select p.id, p.title, p.property_type, p.listing_type, p.price, p.area_sqft,
       l.name as area, p.agent_name, p.agent_phone
from properties p
left join localities l on l.id = p.locality_id
where p.status = 'approved'
  and (
    (p.listing_type = 'sale' and p.price < 100000)
    or (p.listing_type = 'sale' and p.property_type in ('flat_apartment', 'independent_house_villa')
        and p.area_sqft >= 300 and p.price / p.area_sqft < 1500)
  )
order by p.price;
