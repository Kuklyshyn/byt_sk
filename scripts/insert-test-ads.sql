-- Test data insertion script for Tralo.sk
-- Run this in your Supabase SQL editor to create test advertisements

-- First, let's create some test users
INSERT INTO public.profiles (id, email, name, created_at, updated_at) VALUES
  ('550e8400-e29b-41d4-a716-446655440001', 'martin.novak@email.sk', 'Martin Novák', NOW(), NOW()),
  ('550e8400-e29b-41d4-a716-446655440002', 'jana.svoboda@gmail.com', 'Jana Svoboda', NOW(), NOW()),
  ('550e8400-e29b-41d4-a716-446655440003', 'peter.kral@centrum.sk', 'Peter Kráľ', NOW(), NOW()),
  ('550e8400-e29b-41d4-a716-446655440004', 'gamer.sk@gmail.com', 'Tomáš Gamer', NOW(), NOW()),
  ('550e8400-e29b-41d4-a716-446655440005', 'designer.pro@email.sk', 'Lucia Designová', NOW(), NOW()),
  ('550e8400-e29b-41d4-a716-446655440006', 'auto.predaj@centrum.sk', 'Miroslav Autíčko', NOW(), NOW()),
  ('550e8400-e29b-41d4-a716-446655440007', 'bmw.fan@gmail.com', 'Ján BMW', NOW(), NOW()),
  ('550e8400-e29b-41d4-a716-446655440008', 'reality.expert@email.sk', 'Eva Realitná', NOW(), NOW()),
  ('550e8400-e29b-41d4-a716-446655440009', 'dom.predaj@centrum.sk', 'Michal Domový', NOW(), NOW()),
  ('550e8400-e29b-41d4-a716-446655440010', 'fashion.girl@gmail.com', 'Zuzana Módna', NOW(), NOW())
ON CONFLICT (id) DO NOTHING;

-- Now insert test advertisements
INSERT INTO public.ads (title, description, price, category, location, images, user_id, status, created_at, updated_at) VALUES
  (
    'iPhone 14 Pro Max 256GB Space Black',
    'Predám iPhone 14 Pro Max v perfektnom stave. Používaný 6 mesiacov, stále v záruke. Kompletné balenie s originálnym nabíjačom. Bez škrabancov, ochranné sklo od prvého dňa.',
    1150.00,
    'mobily-tablety',
    'Bratislava, Bratislavský kraj',
    ARRAY['https://picsum.photos/800/600?random=1', 'https://picsum.photos/800/600?random=2'],
    '550e8400-e29b-41d4-a716-446655440001',
    'ACTIVE',
    NOW(),
    NOW()
  ),
  (
    'Samsung Galaxy S23 Ultra 512GB',
    'Výborný stav, používaný rok. S-Pen v perfektnom stave. Ochranné púzdro a sklo zadarmo. Dôvod predaja - prechod na iPhone.',
    950.00,
    'mobily-tablety',
    'Košice, Košický kraj',
    ARRAY['https://picsum.photos/800/600?random=3'],
    '550e8400-e29b-41d4-a716-446655440002',
    'ACTIVE',
    NOW(),
    NOW()
  ),
  (
    'iPad Air 5th Gen 256GB WiFi',
    'Ako nový iPad Air, kúpený pred 3 mesiacmi. Predávam kvôli duplicite. Magic Keyboard a Apple Pencil 2 v cene. Originálne balenie.',
    650.00,
    'mobily-tablety',
    'Žilina, Žilinský kraj',
    ARRAY['https://picsum.photos/800/600?random=4', 'https://picsum.photos/800/600?random=5'],
    '550e8400-e29b-41d4-a716-446655440003',
    'ACTIVE',
    NOW(),
    NOW()
  ),
  (
    'Gaming PC RTX 4070 + Ryzen 7 5800X',
    'Výkonný gaming PC. RTX 4070 12GB, Ryzen 7 5800X, 32GB RAM, 1TB NVMe SSD. Všetky hry na ultra nastaveniach. Možnosť osobného odskúšania.',
    1450.00,
    'pocitace',
    'Prešov, Prešovský kraj',
    ARRAY['https://picsum.photos/800/600?random=6', 'https://picsum.photos/800/600?random=7'],
    '550e8400-e29b-41d4-a716-446655440004',
    'ACTIVE',
    NOW(),
    NOW()
  ),
  (
    'MacBook Pro 14" M2 Pro 512GB',
    'Profesionálny MacBook pre prácu. Výborný stav, používaný na grafiku a video editing. AppleCare+ do roku 2025. Originálne balenie a nabíjačka.',
    2200.00,
    'pocitace',
    'Trenčín, Trenčiansky kraj',
    ARRAY['https://picsum.photos/800/600?random=8'],
    '550e8400-e29b-41d4-a716-446655440005',
    'ACTIVE',
    NOW(),
    NOW()
  ),
  (
    'Škoda Octavia 1.5 TSI 2021',
    'Výborný stav, prvý majiteľ. Servisná knižka, STK do 2025. Zimné + letné pneumatiky. Parkovací asistent, LED svetlá. Nefajčiarsky automobil.',
    18500.00,
    'auto-moto',
    'Nitra, Nitriansky kraj',
    ARRAY['https://picsum.photos/800/600?random=9', 'https://picsum.photos/800/600?random=10'],
    '550e8400-e29b-41d4-a716-446655440006',
    'ACTIVE',
    NOW(),
    NOW()
  ),
  (
    'BMW X3 xDrive20d 2019',
    'Luxusné SUV v top stave. Automatická prevodovka, kožené sedadlá, panoramatická strecha. Pravidelný servis v BMW. Možnosť financovania.',
    35900.00,
    'auto-moto',
    'Banská Bystrica, Banskobystrický kraj',
    ARRAY['https://picsum.photos/800/600?random=11', 'https://picsum.photos/800/600?random=12'],
    '550e8400-e29b-41d4-a716-446655440007',
    'ACTIVE',
    NOW(),
    NOW()
  ),
  (
    '3-izbový byt 75m² centrum Bratislavy',
    'Krásny byt v centre mesta. Kompletne zrekonštruovaný, nové kúpeľne, kuchyňa na mieru. Výťah, balkón, možnosť parkovania. Ihneď voľný.',
    285000.00,
    'nehnutelnosti',
    'Bratislava - Staré Mesto, Bratislavský kraj',
    ARRAY['https://picsum.photos/800/600?random=13', 'https://picsum.photos/800/600?random=14'],
    '550e8400-e29b-41d4-a716-446655440008',
    'ACTIVE',
    NOW(),
    NOW()
  ),
  (
    'Rodinný dom 150m² so záhradou',
    'Priestranný rodinný dom s veľkou záhradou. 4 izby, 2 kúpeľne, garáž pre 2 autá. Tichá lokalita, blízko škôl a obchodov. Možnosť hypotéky.',
    195000.00,
    'nehnutelnosti',
    'Trnava, Trnavský kraj',
    ARRAY['https://picsum.photos/800/600?random=15', 'https://picsum.photos/800/600?random=16'],
    '550e8400-e29b-41d4-a716-446655440009',
    'ACTIVE',
    NOW(),
    NOW()
  ),
  (
    'Dámska zimná bunda Moncler veľ. M',
    'Originálna Moncler bunda, nosená jednu sezónu. Výborný stav, bez poškodení. Veľmi teplá a štýlová. Dôvod predaja - zmena veľkosti.',
    450.00,
    'damske-oblecenie',
    'Košice - Sever, Košický kraj',
    ARRAY['https://picsum.photos/800/600?random=17'],
    '550e8400-e29b-41d4-a716-446655440010',
    'ACTIVE',
    NOW(),
    NOW()
  );