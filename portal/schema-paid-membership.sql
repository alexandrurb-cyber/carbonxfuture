-- ============================================================
-- CXF paid membership from 2026-12-12 (no free trial)
-- Supabase → SQL Editor → New query → paste ONLY this → Run
-- Run BEFORE uploading the new portal/config.js. Safe to re-run.
-- ============================================================

-- The trg_protect_member trigger freezes subscription fields for non-admin
-- sessions, and the SQL editor has no admin JWT — so pause it for this script.
alter table public.members disable trigger trg_protect_member;

-- 1) Members approved before today keep free access (grandfathered).
update public.members
   set subscription_status = 'exempt',
       subscription_note   = case when subscription_note = '' then 'Founding member: approved before 2026-12-12, free access kept' else subscription_note end
 where status = 'approved' and subscription_status = 'launch_free';

-- 2) Everyone not yet approved (pending applications etc.) must pay.
update public.members
   set subscription_status = 'unpaid'
 where status <> 'approved' and subscription_status = 'launch_free';

alter table public.members enable trigger trg_protect_member;

-- 3) New sign-ups start unpaid.
alter table public.members alter column subscription_status set default 'unpaid';

-- Check: every approved member should show exempt (or active/trial).
select status, subscription_status, count(*) from public.members group by 1, 2 order by 1, 2;
