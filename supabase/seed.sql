-- Energy for Refugees — demo seed data (idempotent via on conflict).
-- Run AFTER 0001_init.sql and 0002_features.sql.

-- Website templates -----------------------------------------------------------
insert into website_templates (id, name, description) values
  ('sunrise', 'Sunrise', 'Warm orange energy — bold and optimistic.'),
  ('meadow',  'Meadow',  'Grounded greens with a calm, growth-forward feel.'),
  ('aurora',  'Aurora',  'Soft multi-tone blend — gentle and welcoming.')
on conflict (id) do nothing;

-- Approved organizations ------------------------------------------------------
insert into organizations
  (name, slug, mission, story, country, city, latitude, longitude, refugee_led,
   image_url, logo_emoji, validation_status, contact_email, contact_phone,
   document_name, document_url)
values
  ('Solar Sisters Collective', 'solar-sisters-collective',
   'Women-led solar installation training in refugee settlements.',
   'Founded by three engineers who arrived as refugees themselves, Solar Sisters trains women to install and maintain off-grid solar systems — turning energy access into livelihoods.',
   'Jordan', 'Amman', 31.9539, 35.9106, true,
   'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=900&q=60',
   '☀️', 'approved', 'hello@solarsisters.org', '+962 6 000 0000',
   'registration-certificate.pdf', '#mock-document'),
  ('Bright Futures Learning', 'bright-futures-learning',
   'Mobile classrooms for displaced children across the Balkans.',
   'Bright Futures runs solar-powered mobile classrooms that follow families on the move, keeping education continuous when everything else is uncertain.',
   'Greece', 'Thessaloniki', 40.6401, 22.9444, false,
   'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=900&q=60',
   '📚', 'approved', 'team@brightfutures.org', '+30 231 000 0000',
   'ngo-statute.pdf', '#mock-document'),
  ('Warm Meals Network', 'warm-meals-network',
   'Community kitchens powered by clean cookstoves.',
   'A refugee-led network of community kitchens replacing smoky fires with efficient clean cookstoves — feeding thousands while cutting fuel costs and indoor pollution.',
   'Lebanon', 'Beirut', 33.8938, 35.5018, true,
   'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=60',
   '🍲', 'approved', 'contact@warmmeals.org', '+961 1 000 000',
   'registration-certificate.pdf', '#mock-document'),
  ('Care Caravan', 'care-caravan',
   'Mobile solar-powered health clinics for remote camps.',
   'Care Caravan brings primary healthcare to camps the grid forgot, with refrigeration for vaccines running entirely on rooftop solar.',
   'Uganda', 'Arua', 3.0201, 30.911, false,
   'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=900&q=60',
   '🚑', 'approved', 'info@carecaravan.org', '+256 700 000000',
   'medical-license.pdf', '#mock-document'),
  ('Rooted Community Gardens', 'rooted-community-gardens',
   'Refugee-led urban gardens for food and belonging.',
   'Rooted turns unused city plots into thriving gardens run by newly arrived families — growing food, friendships, and a sense of home.',
   'Netherlands', 'Utrecht', 52.0907, 5.1214, true,
   'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=900&q=60',
   '🌱', 'approved', 'hallo@rooted.nl', '+31 30 000 0000',
   'kvk-registration.pdf', '#mock-document'),
  ('She Leads Delft', 'she-leads-delft',
   'Tech mentorship for refugee women entering clean energy.',
   'She Leads pairs refugee women with engineers and founders in the Dutch clean-energy sector, opening doors to careers that build the future.',
   'Netherlands', 'Delft', 52.0116, 4.3571, false,
   'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=900&q=60',
   '💡', 'approved', 'hello@sheleads.nl', '+31 15 000 0000',
   'kvk-registration.pdf', '#mock-document'),
  ('Energy for Refugees', 'energy-for-refugees',
   'A technical helping NGO building digital tools, websites, and data support for refugee-led organizations.',
   'Energy for Refugees supports grassroots and refugee-led organizations with practical technical help: lightweight websites, platform onboarding, data workflows, and mentoring from student engineers and technologists.',
   'Netherlands', 'Delft', 52.0116, 4.3571, false,
   'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=60',
   '⚡', 'approved', 'hello@energyforrefugees.org', '+31 15 000 0001',
   'kvk-registration.pdf', '#mock-document')
on conflict (slug) do nothing;

-- Pending applications (for the admin validation queue) -----------------------
insert into organizations
  (name, slug, mission, story, country, city, latitude, longitude, refugee_led,
   logo_emoji, validation_status, contact_email, contact_phone,
   document_name, document_url)
values
  ('Lantern Workshops', 'lantern-workshops',
   'Upcycling e-waste into solar lanterns with displaced youth.',
   'A youth collective turning discarded electronics into affordable solar lanterns.',
   'Turkey', 'Gaziantep', 37.0662, 37.3833, true,
   '🏮', 'submitted', 'apply@lanternworkshops.org', '+90 342 000 0000',
   'registration-certificate.pdf', '#mock-document'),
  ('Blue Nile Water', 'blue-nile-water',
   'Solar-pumped clean water points for transit communities.',
   'Installing solar-powered water pumps along migration routes.',
   'Sudan', 'Khartoum', 15.5007, 32.5599, false,
   '💧', 'under_review', 'info@bluenilewater.org', '+249 100 000000',
   'org-charter.pdf', '#mock-document')
on conflict (slug) do nothing;

-- Categories / needs / interests (linked by slug) -----------------------------
insert into organization_categories (organization_id, issue_area)
select o.id, x.area from organizations o
join (values
  ('solar-sisters-collective','energy'),('solar-sisters-collective','women-empowerment'),('solar-sisters-collective','climate'),
  ('bright-futures-learning','education'),('bright-futures-learning','energy'),
  ('warm-meals-network','food-security'),('warm-meals-network','energy'),('warm-meals-network','healthcare'),
  ('care-caravan','healthcare'),('care-caravan','energy'),
  ('rooted-community-gardens','food-security'),('rooted-community-gardens','climate'),
  ('she-leads-delft','women-empowerment'),('she-leads-delft','education'),('she-leads-delft','energy'),
  ('energy-for-refugees','technical-support'),('energy-for-refugees','education'),('energy-for-refugees','energy'),
  ('lantern-workshops','energy'),('lantern-workshops','education'),
  ('blue-nile-water','healthcare'),('blue-nile-water','climate')
) as x(slug, area) on x.slug = o.slug
on conflict do nothing;

insert into organization_needs (organization_id, need)
select o.id, x.need from organizations o
join (values
  ('solar-sisters-collective','funding'),('solar-sisters-collective','equipment'),('solar-sisters-collective','mentorship'),
  ('bright-futures-learning','volunteers'),('bright-futures-learning','funding'),
  ('warm-meals-network','funding'),('warm-meals-network','equipment'),
  ('care-caravan','funding'),('care-caravan','volunteers'),('care-caravan','equipment'),
  ('rooted-community-gardens','volunteers'),('rooted-community-gardens','visibility'),
  ('she-leads-delft','mentorship'),('she-leads-delft','funding'),
  ('energy-for-refugees','volunteers'),('energy-for-refugees','mentorship'),('energy-for-refugees','visibility')
) as x(slug, need) on x.slug = o.slug
on conflict do nothing;

insert into organization_partnership_interests (organization_id, interest)
select o.id, x.interest from organizations o
join (values
  ('solar-sisters-collective','funding'),('solar-sisters-collective','technical'),
  ('bright-futures-learning','volunteers'),('bright-futures-learning','collaboration'),
  ('warm-meals-network','funding'),('warm-meals-network','collaboration'),
  ('care-caravan','funding'),('care-caravan','technical'),('care-caravan','volunteers'),
  ('rooted-community-gardens','volunteers'),('rooted-community-gardens','collaboration'),
  ('she-leads-delft','collaboration'),('she-leads-delft','technical'),
  ('energy-for-refugees','technical'),('energy-for-refugees','collaboration'),('energy-for-refugees','volunteers')
) as x(slug, interest) on x.slug = o.slug
on conflict do nothing;

-- Projects --------------------------------------------------------------------
insert into projects (organization_id, title, summary, status)
select o.id, x.title, x.summary, 'active'::project_status from organizations o
join (values
  ('solar-sisters-collective','Solar Academy Cohort 4','Training 60 women as certified solar technicians.'),
  ('bright-futures-learning','Classroom on Wheels','Two solar-powered mobile units serving 400 children.'),
  ('warm-meals-network','100 Clean Kitchens','Rolling out efficient cookstoves to 100 community kitchens.'),
  ('care-caravan','Cold Chain on Solar','Solar refrigeration keeping vaccines viable in 12 camps.'),
  ('rooted-community-gardens','Ten Gardens, One City','Establishing ten community gardens across Utrecht.'),
  ('she-leads-delft','Mentor Match 2026','Matching 80 mentees with clean-energy mentors.'),
  ('energy-for-refugees','Technical Help Desk','Matching NGOs with student technologists for websites, data cleanup, and platform onboarding.')
) as x(slug, title, summary) on x.slug = o.slug
on conflict do nothing;

-- Partnership posts -----------------------------------------------------------
insert into partnerships (organization_id, title, description, interest, open)
select o.id, x.title, x.description, x.interest, true from organizations o
join (values
  ('solar-sisters-collective','Seeking solar engineering mentors','We need experienced solar engineers to mentor our cohort of women technicians — remote or in Amman.','technical'),
  ('warm-meals-network','Funding partners for 100 clean kitchens','Looking for funding partners to co-finance efficient cookstoves across community kitchens in Beirut.','funding'),
  ('bright-futures-learning','Volunteer teachers (STEM)','We are seeking volunteer STEM teachers for our solar-powered mobile classrooms in northern Greece.','volunteers'),
  ('care-caravan','Local implementation partners in East Africa','Seeking local health organizations to co-run mobile solar clinics and share logistics.','collaboration'),
  ('she-leads-delft','Clean-energy companies for mentorship','We invite Dutch clean-energy companies to provide mentors and internship placements for refugee women.','collaboration'),
  ('rooted-community-gardens','Tools & seed funding for new plots','We need gardening equipment and modest seed funding to open four new community gardens in Utrecht.','funding'),
  ('energy-for-refugees','Technical support for NGO websites and data','We help refugee-led NGOs with lightweight websites, data workflows, platform onboarding, and student technical volunteers.','technical')
) as x(slug, title, description, interest) on x.slug = o.slug
on conflict do nothing;
