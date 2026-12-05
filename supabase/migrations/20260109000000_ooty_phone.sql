-- Ooty has its own phone number (the other hotels use the main number).
-- Safe to run more than once. Run it after 20260108000000_hotel_upi.sql (or any time after 20260102000000_hotel_management.sql).
update public.hotels set phone = '7338966116' where slug = 'ooty';
