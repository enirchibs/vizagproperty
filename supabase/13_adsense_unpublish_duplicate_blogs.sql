-- AdSense "low-value content" cleanup (2026-12-21)
-- Run in the Supabase SQL editor (project fqjzjngseryyzfsmiulb).
-- Keeps the longest post on each repeated topic and unpublishes the rest.
-- Nothing is deleted: set published = true again to restore any of them.

-- 1. Stop the auto-blogger that posts AI articles twice a day (source of the duplicates).
select cron.unschedule(jobid) from cron.job where jobname = 'vizag-news-auto-blogger';

-- 2. Unpublish the 16 near-duplicate posts.
update blog_posts set published = false
where slug in (
  -- Weekend getaways (kept: best-weekend-getaways-near-visakhapatnam-the-ultimate-local-guide)
  'escape-the-city-5-best-weekend-getaways-near-visakhapatnam-for-the-ultimate-break',
  'best-weekend-getaways-near-visakhapatnam-the-ultimate-guide-for-locals-and-new-residents',
  -- Top 10 places (kept: ...-to-the-city-of-destiny)
  'top-10-places-to-visit-in-vizag-the-ultimate-local-guide',
  'top-10-places-to-visit-in-vizag-the-ultimate-local-guide-to-the-jewel-of-the-east-coast',
  -- Infrastructure (kept: the-rise-of-andhras-jewel-...)
  'the-future-of-the-city-of-destiny-upcoming-infrastructure-projects-in-visakhapatnam',
  -- Renting (kept: renting-property-in-vizag-tips-best-practices-and-complete-guide)
  'renting-property-in-vizag-tips-and-best-practices-for-tenants-and-landlords',
  'renting-property-in-vizag-the-ultimate-guide-to-tips-localities-and-best-practices',
  'renting-property-in-vizag-tips-and-best-practices',
  -- Investment guide (kept: the-ultimate-vizag-real-estate-investment-guide-hotspots-trends-and-future-outlook)
  'the-ultimate-investment-guide-for-vizag-real-estate-why-and-where-to-invest',
  'ultimate-vizag-real-estate-investment-guide-best-localities-and-growth-drivers',
  'the-ultimate-vizag-real-estate-investment-guide-hotspots-trends-and-future-growth',
  'ultimate-vizag-real-estate-investment-guide-capitalizing-on-the-city-of-destiny',
  -- Buying walkthrough (kept: buying-property-in-vizag-a-complete-walkthrough)
  'buying-property-in-vizag-a-complete-walkthrough-for-smart-investors',
  -- Home loans (kept: smart-home-loan-tips-in-india-...)
  'the-ultimate-home-loan-guide-for-real-estate-buyers-in-india-vizag-investment-edition',
  'the-ultimate-home-loan-guide-for-real-estate-buyers-in-vizag',
  -- Villas (kept: best-villas-in-vizag-top-localities-luxury-projects-and-investment-guide)
  'best-villas-in-vizag-your-ultimate-guide-to-luxury-living-and-real-estate-investment'
);

select count(*) filter (where published) as published, count(*) filter (where not published) as hidden from blog_posts;
