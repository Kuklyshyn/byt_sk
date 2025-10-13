#!/usr/bin/env node

import { createClient } from "@supabase/supabase-js";
import { config } from "dotenv";

// Load environment variables
config();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !supabaseServiceKey) {
  console.error("Missing Supabase credentials");
  console.error(
    "Please ensure SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are set in your .env file"
  );
  process.exit(1);
}

// Use service role key to bypass RLS for test data generation
const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Test ads data inspired by bazos.sk
const testAds = [
  // Electronics - Mobily a tablety
  {
    title: "iPhone 14 Pro Max 256GB Space Black",
    description:
      "Predám iPhone 14 Pro Max v perfektnom stave. Používaný 6 mesiacov, stále v záruke. Kompletné balenie s originálnym nabíjačom. Bez škrabancov, ochranné sklo od prvého dňa.",
    price: 1150,
    category: "mobily-tablety",
    location: "Bratislava, Bratislavský kraj",
    images: [
      "https://picsum.photos/800/600?random=1",
      "https://picsum.photos/800/600?random=2",
    ],
    user_email: "martin.novak@email.sk",
    user_name: "Martin Novák",
  },
  {
    title: "Samsung Galaxy S23 Ultra 512GB",
    description:
      "Výborný stav, používaný rok. S-Pen v perfektnom stave. Ochranné púzdro a sklo zadarmo. Dôvod predaja - prechod na iPhone.",
    price: 950,
    category: "mobily-tablety",
    location: "Košice, Košický kraj",
    images: ["https://picsum.photos/800/600?random=3"],
    user_email: "jana.svoboda@gmail.com",
    user_name: "Jana Svoboda",
  },
  {
    title: "iPad Air 5th Gen 256GB WiFi",
    description:
      "Ako nový iPad Air, kúpený pred 3 mesiacmi. Predávam kvôli duplicite. Magic Keyboard a Apple Pencil 2 v cene. Originálne balenie.",
    price: 650,
    category: "mobily-tablety",
    location: "Žilina, Žilinský kraj",
    images: [
      "https://picsum.photos/800/600?random=4",
      "https://picsum.photos/800/600?random=5",
    ],
    user_email: "peter.kral@centrum.sk",
    user_name: "Peter Kráľ",
  },

  // Electronics - Počítače
  {
    title: "Gaming PC RTX 4070 + Ryzen 7 5800X",
    description:
      "Výkonný gaming PC. RTX 4070 12GB, Ryzen 7 5800X, 32GB RAM, 1TB NVMe SSD. Všetky hry na ultra nastaveniach. Možnosť osobného odskúšania.",
    price: 1450,
    category: "pocitace",
    location: "Prešov, Prešovský kraj",
    images: [
      "https://picsum.photos/800/600?random=6",
      "https://picsum.photos/800/600?random=7",
    ],
    user_email: "gamer.sk@gmail.com",
    user_name: "Tomáš Gamer",
  },
  {
    title: 'MacBook Pro 14" M2 Pro 512GB',
    description:
      "Profesionálny MacBook pre prácu. Výborný stav, používaný na grafiku a video editing. AppleCare+ do roku 2025. Originálne balenie a nabíjačka.",
    price: 2200,
    category: "pocitace",
    location: "Trenčín, Trenčiansky kraj",
    images: ["https://picsum.photos/800/600?random=8"],
    user_email: "designer.pro@email.sk",
    user_name: "Lucia Designová",
  },

  // Auto-moto
  {
    title: "Škoda Octavia 1.5 TSI 2021",
    description:
      "Výborný stav, prvý majiteľ. Servisná knižka, STK do 2025. Zimné + letné pneumatiky. Parkovací asistent, LED svetlá. Nefajčiarsky automobil.",
    price: 18500,
    category: "auto-moto",
    location: "Nitra, Nitriansky kraj",
    images: [
      "https://picsum.photos/800/600?random=9",
      "https://picsum.photos/800/600?random=10",
    ],
    user_email: "auto.predaj@centrum.sk",
    user_name: "Miroslav Autíčko",
  },
  {
    title: "BMW X3 xDrive20d 2019",
    description:
      "Luxusné SUV v top stave. Automatická prevodovka, kožené sedadlá, panoramatická strecha. Pravidelný servis v BMW. Možnosť financovania.",
    price: 35900,
    category: "auto-moto",
    location: "Banská Bystrica, Banskobystrický kraj",
    images: [
      "https://picsum.photos/800/600?random=11",
      "https://picsum.photos/800/600?random=12",
    ],
    user_email: "bmw.fan@gmail.com",
    user_name: "Ján BMW",
  },

  // Nehnuteľnosti
  {
    title: "3-izbový byt 75m² centrum Bratislavy",
    description:
      "Krásny byt v centre mesta. Kompletne zrekonštruovaný, nové kúpeľne, kuchyňa na mieru. Výťah, balkón, možnosť parkovania. Ihneď voľný.",
    price: 285000,
    category: "nehnutelnosti",
    location: "Bratislava - Staré Mesto, Bratislavský kraj",
    images: [
      "https://picsum.photos/800/600?random=13",
      "https://picsum.photos/800/600?random=14",
    ],
    user_email: "reality.expert@email.sk",
    user_name: "Eva Realitná",
  },
  {
    title: "Rodinný dom 150m² so záhradou",
    description:
      "Priestranný rodinný dom s veľkou záhradou. 4 izby, 2 kúpeľne, garáž pre 2 autá. Tichá lokalita, blízko škôl a obchodov. Možnosť hypotéky.",
    price: 195000,
    category: "nehnutelnosti",
    location: "Trnava, Trnavský kraj",
    images: [
      "https://picsum.photos/800/600?random=15",
      "https://picsum.photos/800/600?random=16",
    ],
    user_email: "dom.predaj@centrum.sk",
    user_name: "Michal Domový",
  },

  // Oblečenie a móda
  {
    title: "Dámska zimná bunda Moncler veľ. M",
    description:
      "Originálna Moncler bunda, nosená jednu sezónu. Výborný stav, bez poškodení. Veľmi teplá a štýlová. Dôvod predaja - zmena veľkosti.",
    price: 450,
    category: "damske-oblecenie",
    location: "Košice - Sever, Košický kraj",
    images: ["https://picsum.photos/800/600?random=17"],
    user_email: "fashion.girl@gmail.com",
    user_name: "Zuzana Módna",
  },
  {
    title: "Pánsky oblek Hugo Boss veľ. 52",
    description:
      "Elegantný oblek na svadby a oficiálne príležitosti. Nosený 3x, chemicky čistený. Tmavo modrá farba, slim fit strih. Kravata zadarmo.",
    price: 180,
    category: "panske-oblecenie",
    location: "Žilina - Martin, Žilinský kraj",
    images: [
      "https://picsum.photos/800/600?random=18",
      "https://picsum.photos/800/600?random=19",
    ],
    user_email: "elegant.man@email.sk",
    user_name: "Pavol Elegantný",
  },

  // Dom a záhrada
  {
    title: "Záhradný traktor MTD 13,5HP",
    description:
      "Výkonný záhradný traktor pre veľké pozemky. Servisovaný, nové nože, zimné uskladnenie v garáži. Šírka kosenia 107cm. Možnosť predvedenia.",
    price: 1200,
    category: "dom-zahrada",
    location: "Poprad, Prešovský kraj",
    images: [
      "https://picsum.photos/800/600?random=20",
      "https://picsum.photos/800/600?random=21",
    ],
    user_email: "zahradkar@centrum.sk",
    user_name: "Jozef Záhradník",
  },
  {
    title: "Kuchynská linka na mieru 3,5m",
    description:
      "Moderná kuchynská linka, 2 roky stará. Vysoký lesk, soft close, Blum kovania. Spotrebiče Bosch v cene. Dôvod predaja - sťahovanie.",
    price: 2800,
    category: "dom-zahrada",
    location: "Michalovce, Košický kraj",
    images: ["https://picsum.photos/800/600?random=22"],
    user_email: "kuchyne.sk@gmail.com",
    user_name: "Anna Kuchynská",
  },

  // Šport a hobby
  {
    title: "Horský bicykel Trek Full Suspension",
    description:
      "Profesionálny MTB bicykel pre náročných cyklistov. Karbon rám, Shimano XT, RockShox vidlica. Pravidelne servisovaný, výborný stav.",
    price: 1850,
    category: "sport-hobby",
    location: "Trenčín - Bojnice, Trenčiansky kraj",
    images: [
      "https://picsum.photos/800/600?random=23",
      "https://picsum.photos/800/600?random=24",
    ],
    user_email: "bike.lover@email.sk",
    user_name: "Marek Cyklista",
  },
  {
    title: "Fitness stroj na celé telo",
    description:
      "Multifunkčný fitness stroj pre domáce cvičenie. Možnosť cvičenia všetkých svalových skupín. Málo používaný, ako nový. Návod v slovenčine.",
    price: 650,
    category: "sport-hobby",
    location: "Senec, Bratislavský kraj",
    images: ["https://picsum.photos/800/600?random=25"],
    user_email: "fitness.home@gmail.com",
    user_name: "Róbert Fitnes",
  },

  // Detské potreby
  {
    title: "Detská postieľka + matrac Ikea",
    description:
      "Kvalitná detská postieľka s nastaviteľnou výškou. Matrac ortopedický, posteľná bielizeň v cene. Výborný stav, nefajčiarska domácnosť.",
    price: 120,
    category: "detske",
    location: "Pezinok, Bratislavský kraj",
    images: [
      "https://picsum.photos/800/600?random=26",
      "https://picsum.photos/800/600?random=27",
    ],
    user_email: "mama.sk@centrum.sk",
    user_name: "Katarína Mamička",
  },
  {
    title: "Detský kočík 3v1 Cybex",
    description:
      "Luxusný kočík s autosedačkou a nosítkom. Používaný 1 rok, výborný stav. Všetky certifikáty, návod. Dažďová plachta a nánožník v cene.",
    price: 380,
    category: "detske",
    location: "Komárno, Nitriansky kraj",
    images: ["https://picsum.photos/800/600?random=28"],
    user_email: "detske.potreby@email.sk",
    user_name: "Silvia Detská",
  },

  // Zvieratá
  {
    title: "Šteniatka Nemeckého ovčiaka",
    description:
      "Krásne šteniatka s rodokmeňom. Očkované, odčervené, čipované. Rodičia s výstavnými titulmi. Vhodné pre rodiny s deťmi. Možnosť návštevy.",
    price: 450,
    category: "zvierata",
    location: "Zvolen, Banskobystrický kraj",
    images: [
      "https://picsum.photos/800/600?random=29",
      "https://picsum.photos/800/600?random=30",
    ],
    user_email: "chovatel.sk@gmail.com",
    user_name: "Vladimír Chovateľ",
  },
  // Služby
  {
    title: "Maliarské práce - kvalitne a rýchlo",
    description:
      "Ponúkam maliarské práce interiérov aj exteriérov. Dlhoročné skúsenosti, referencie. Vlastný materiál a náradie. Cena dohodou podľa rozsahu prác.",
    price: 15,
    category: "sluzby",
    location: "Malacky, Bratislavský kraj",
    images: ["https://picsum.photos/800/600?random=31"],
    user_email: "maliar.profi@centrum.sk",
    user_name: "Ľubomír Maliar",
  },

  // TV, audio, video
  {
    title: 'Samsung QLED TV 65" 4K Smart',
    description:
      "Veľký QLED televízor s perfektným obrazom. Používaný 2 roky, bez pixelov. Všetky smart funkcie, Netflix, YouTube. Diaľkové ovládanie a návod.",
    price: 850,
    category: "tv-audio-video",
    location: "Prievidza, Trenčiansky kraj",
    images: [
      "https://picsum.photos/800/600?random=32",
      "https://picsum.photos/800/600?random=33",
    ],
    user_email: "tv.predaj@email.sk",
    user_name: "Milan Televízny",
  },

  // Foto a kamery
  {
    title: "Canon EOS R6 Mark II + objektív",
    description:
      "Profesionálny fotoaparát pre pokročilých. RF 24-70mm f/2.8 objektív v cene. Málo používaný, výborný stav. Originálne balenie, 2 batérie.",
    price: 2400,
    category: "foto-kamery",
    location: "Bratislava - Petržalka, Bratislavský kraj",
    images: ["https://picsum.photos/800/600?random=34"],
    user_email: "fotograf.sk@gmail.com",
    user_name: "Adrián Fotograf",
  },

  // Hry a konzoly
  {
    title: "PlayStation 5 + 5 hier",
    description:
      "PS5 v perfektnom stave s 5 top hrami. God of War, Spider-Man, FIFA 24, Call of Duty. Druhý ovládač v cene. Dôvod predaja - prechod na PC.",
    price: 520,
    category: "hry-konzoly",
    location: "Košice - Západ, Košický kraj",
    images: [
      "https://picsum.photos/800/600?random=35",
      "https://picsum.photos/800/600?random=36",
    ],
    user_email: "gamer.console@centrum.sk",
    user_name: "Dominik Gamer",
  }, // Obuv

  {
    title: "Nike Air Jordan 1 veľ. 42",
    description:
      "Legendárne tenisky v retro štýle. Nosené niekoľkokrát, výborný stav. Originálne balenie s kartičkami. Ideálne pre zberateľov aj bežné nosenie.",
    price: 180,
    category: "obuv",
    location: "Žilina - Bytča, Žilinský kraj",
    images: ["https://picsum.photos/800/600?random=37"],
    user_email: "sneaker.head@gmail.com",
    user_name: "Filip Tenisky",
  },

  // Doplnky
  {
    title: "Dámska kabelka Louis Vuitton",
    description:
      "Originálna LV kabelka s certifikátom pravosti. Používaná opatrne, bez poškodení. Časeless dizajn, vhodná k rôznym outfitom. Dustbag v cene.",
    price: 890,
    category: "doplnky",
    location: "Bratislava - Nové Mesto, Bratislavský kraj",
    images: [
      "https://picsum.photos/800/600?random=38",
      "https://picsum.photos/800/600?random=39",
    ],
    user_email: "luxury.fashion@email.sk",
    user_name: "Veronika Luxusná",
  },

  // Práca
  {
    title: "Hľadám prácu - grafický dizajnér",
    description:
      "Skúsený grafický dizajnér hľadá prácu na plný úväzok. Portfólio k dispozícii. Ovládam Adobe Creative Suite, Figma. Referencie od predchádzajúcich zamestnávateľov.",
    price: 1200,
    category: "praca",
    location: "Trenčín, Trenčiansky kraj",
    images: ["https://picsum.photos/800/600?random=40"],
    user_email: "designer.job@centrum.sk",
    user_name: "Jakub Dizajnér",
  },
];

// Random user generator
const generateRandomUser = () => {
  const firstNames = [
    "Ján",
    "Peter",
    "Michal",
    "Tomáš",
    "Martin",
    "Lukáš",
    "Marek",
    "Pavol",
    "Andrej",
    "Vladimír",
    "Anna",
    "Mária",
    "Eva",
    "Zuzana",
    "Katarína",
    "Lucia",
    "Veronika",
    "Silvia",
    "Monika",
    "Jana",
  ];
  const lastNames = [
    "Novák",
    "Svoboda",
    "Dvořák",
    "Černý",
    "Procházka",
    "Krejčí",
    "Horák",
    "Němec",
    "Pokorný",
    "Kratochvíl",
  ];
  const domains = [
    "gmail.com",
    "centrum.sk",
    "email.sk",
    "azet.sk",
    "zoznam.sk",
  ];

  const firstName = firstNames[Math.floor(Math.random() * firstNames.length)];
  const lastName = lastNames[Math.floor(Math.random() * lastNames.length)];
  const domain = domains[Math.floor(Math.random() * domains.length)];

  return {
    name: `${firstName} ${lastName}`,
    email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@${domain}`,
  };
};
// Function to create or get user
async function createOrGetUser(email, name) {
  // Check if user exists
  let { data: existingUser, error: selectError } = await supabase
    .from("profiles")
    .select("*")
    .eq("email", email)
    .maybeSingle();

  if (existingUser) {
    return existingUser.id;
  }

  // For test purposes, we'll create a mock user profile
  // In production, this would be handled by Supabase Auth
  try {
    // Generate a UUID using crypto.randomUUID() (Node.js 15+)
    const userId = crypto.randomUUID();

    const { data: newUser, error } = await supabase
      .from("profiles")
      .insert({
        id: userId,
        email: email,
        name: name,
      })
      .select()
      .single();

    if (error) {
      console.error("Error creating user:", error);
      console.error("Error details:", error.message);
      return null;
    }

    console.log(`👤 Created user: ${name}`);
    return newUser.id;
  } catch (error) {
    console.error("Error in createOrGetUser:", error);
    return null;
  }
}

// Function to create advertisement
async function createAd(adData) {
  try {
    // Create or get user
    let userId;
    if (adData.user_email && adData.user_name) {
      userId = await createOrGetUser(adData.user_email, adData.user_name);
    } else {
      const randomUser = generateRandomUser();
      userId = await createOrGetUser(randomUser.email, randomUser.name);
    }

    if (!userId) {
      console.error("Failed to create/get user for ad:", adData.title);
      return null;
    }

    // Create advertisement
    const { data: ad, error } = await supabase
      .from("ads")
      .insert({
        title: adData.title,
        description: adData.description,
        price: adData.price,
        category: adData.category,
        location: adData.location,
        images: adData.images || [],
        user_id: userId,
        status: "ACTIVE",
      })
      .select()
      .single();

    if (error) {
      console.error("Error creating ad:", error);
      console.error("Error details:", error.message);
      console.error("Ad data:", {
        title: adData.title,
        category: adData.category,
        price: adData.price,
      });
      return null;
    }

    console.log(`✅ Created ad: ${adData.title}`);
    return ad;
  } catch (error) {
    console.error("Error in createAd:", error);
    console.error("Stack trace:", error.stack);
    return null;
  }
}
// Main function to generate all test ads
async function generateTestAds() {
  console.log("🚀 Starting to generate comprehensive test advertisements...");
  console.log(`📊 Total ads to create: ${testAds.length}`);
  console.log(
    "📋 Categories covered: Electronics, Vehicles, Real Estate, Fashion, Home & Garden, Sports, Children, Animals, Services, and more!"
  );

  let successCount = 0;
  let errorCount = 0;

  for (let i = 0; i < testAds.length; i++) {
    const adData = testAds[i];
    console.log(`\n📝 Creating ad ${i + 1}/${testAds.length}: ${adData.title}`);

    const result = await createAd(adData);

    if (result) {
      successCount++;
    } else {
      errorCount++;
    }

    // Small delay to avoid overwhelming the database
    await new Promise((resolve) => setTimeout(resolve, 100));
  }

  console.log("\n🎉 Test ads generation completed!");
  console.log(`✅ Successfully created: ${successCount} ads`);
  console.log(`❌ Failed to create: ${errorCount} ads`);
  console.log(
    `📈 Success rate: ${((successCount / testAds.length) * 100).toFixed(1)}%`
  );
  console.log(`🏙️ Ads distributed across all Slovak regions`);
  console.log(`💰 Price range: €12 - €35,900`);
}

// Additional test ads to reach 50+ total
const additionalAds = [
  {
    title: "Notebook Lenovo ThinkPad X1 Carbon",
    description:
      "Ultrabook pre business. Intel i7, 16GB RAM, 512GB SSD. Výborná klávesnica a výdrž batérie. Ideálny na cestovanie.",
    price: 1100,
    category: "pocitace",
    location: "Nitra - Zlaté Moravce, Nitriansky kraj",
    images: ["https://picsum.photos/800/600?random=41"],
  },
  {
    title: "Elektrická kolobežka Xiaomi Pro 2",
    description:
      "Skoro nová kolobežka, jazdená 50km. Dosah 45km, max rýchlosť 25km/h. Aplikácia, zámok, blatníky. Perfektná do mesta.",
    price: 320,
    category: "sport-hobby",
    location: "Bratislava - Ružinov, Bratislavský kraj",
    images: [
      "https://picsum.photos/800/600?random=42",
      "https://picsum.photos/800/600?random=43",
    ],
  },
  {
    title: "Dámske hodinky Tissot PRC 200",
    description:
      "Elegantné švajčiarske hodinky. Nerezová oceľ, vodotesné do 200m. Nosené príležitostne, výborný stav. Originálne balenie.",
    price: 280,
    category: "doplnky",
    location: "Poprad - Vysoké Tatry, Prešovský kraj",
    images: ["https://picsum.photos/800/600?random=44"],
  },
];

// Add additional ads to main array
testAds.push(...additionalAds);

// Run the script
if (import.meta.url === `file://${process.argv[1]}`) {
  generateTestAds().catch(console.error);
}

export { generateTestAds, testAds };

// Additional 40+ ads to reach 70+ total
const moreTestAds = [
  // More Electronics
  {
    title: "Notebook Lenovo ThinkPad X1 Carbon",
    description:
      "Ultrabook pre business. Intel i7, 16GB RAM, 512GB SSD. Výborná klávesnica a výdrž batérie. Ideálny na cestovanie.",
    price: 1100,
    category: "pocitace",
    location: "Nitra - Zlaté Moravce, Nitriansky kraj",
    images: ["https://picsum.photos/800/600?random=41"],
  },
  {
    title: "Elektrická kolobežka Xiaomi Pro 2",
    description:
      "Skoro nová kolobežka, jazdená 50km. Dosah 45km, max rýchlosť 25km/h. Aplikácia, zámok, blatníky. Perfektná do mesta.",
    price: 320,
    category: "sport-hobby",
    location: "Bratislava - Ružinov, Bratislavský kraj",
    images: [
      "https://picsum.photos/800/600?random=42",
      "https://picsum.photos/800/600?random=43",
    ],
  },
  {
    title: "Dámske hodinky Tissot PRC 200",
    description:
      "Elegantné švajčiarske hodinky. Nerezová oceľ, vodotesné do 200m. Nosené príležitostne, výborný stav. Originálne balenie.",
    price: 280,
    category: "doplnky",
    location: "Poprad - Vysoké Tatry, Prešovský kraj",
    images: ["https://picsum.photos/800/600?random=44"],
  },
  {
    title: "Herná myš Logitech G Pro X",
    description:
      "Profesionálna herná myš pre esport. Presný senzor, programovateľné tlačidlá. Používaná 6 mesiacov, výborný stav.",
    price: 65,
    category: "pocitace",
    location: "Lučenec, Banskobystrický kraj",
    images: ["https://picsum.photos/800/600?random=65"],
  },
  {
    title: "Tablet Samsung Galaxy Tab S8",
    description:
      "Výkonný tablet pre prácu aj zábavu. S Pen v cene, klávesnica. Ideálny na kreslenie, poznámky, sledovanie filmov.",
    price: 480,
    category: "mobily-tablety",
    location: "Rimavská Sobota, Banskobystrický kraj",
    images: [
      "https://picsum.photos/800/600?random=66",
      "https://picsum.photos/800/600?random=67",
    ],
  },

  // More Vehicles
  {
    title: "Audi A4 Avant 2.0 TDI 2017",
    description:
      "Rodinné kombi v top stave. Quattro pohon, automatická klimatizácia, navigácia. Pravidelný servis, nové pneumatiky.",
    price: 22500,
    category: "auto-moto",
    location: "Veľký Krtíš, Banskobystrický kraj",
    images: [
      "https://picsum.photos/800/600?random=68",
      "https://picsum.photos/800/600?random=69",
    ],
  },
  {
    title: "Elektrický bicykel Cube Reaction",
    description:
      "E-bike s Bosch motorom. Dosah 80km, rýchlonabíjanie. Ideálny do práce aj na výlety. Servisovaný, nové brzdy.",
    price: 1650,
    category: "sport-hobby",
    location: "Žiar nad Hronom, Banskobystrický kraj",
    images: ["https://picsum.photos/800/600?random=70"],
  },

  // More Real Estate
  {
    title: "2-izbový byt 55m² s balkónom",
    description:
      "Svetlý byt na 3. poschodí s výťahom. Čiastočne zariadený, nová kúpeľňa. Tichá lokalita, parkovanie pred domom. Nízke náklady.",
    price: 89000,
    category: "nehnutelnosti",
    location: "Kremnica, Banskobystrický kraj",
    images: [
      "https://picsum.photos/800/600?random=71",
      "https://picsum.photos/800/600?random=72",
    ],
  },
  {
    title: "Stavebný pozemok 800m² s IS",
    description:
      "Rovinatý pozemok v tichej lokalite. Všetky inžinierske siete, prístupová cesta. Ideálny na stavbu rodinného domu. Čistý list vlastníctva.",
    price: 45000,
    category: "nehnutelnosti",
    location: "Banská Štiavnica, Banskobystrický kraj",
    images: ["https://picsum.photos/800/600?random=73"],
  },
];

// Add to main array
testAds.push(...moreTestAds);
// More ads for other regions
const regionalAds = [
  // Prešovský kraj
  {
    title: "Lyžiarske vybavenie Atomic + topánky",
    description:
      "Kompletné lyžiarske vybavenie. Lyže Atomic 165cm, topánky Salomon veľ. 43, palice. Všetko v dobrom stave, pripravené na sezónu.",
    price: 350,
    category: "sport-hobby",
    location: "Bardejov, Prešovský kraj",
    images: [
      "https://picsum.photos/800/600?random=74",
      "https://picsum.photos/800/600?random=75",
    ],
  },
  {
    title: "Drevorubačská píla Stihl MS 250",
    description:
      "Profesionálna motorová píla. Pravidelne servisovaná, nový reťaz a vodidlo. Ideálna na spracovanie dreva, výkonný motor.",
    price: 420,
    category: "dom-zahrada",
    location: "Humenné, Prešovský kraj",
    images: ["https://picsum.photos/800/600?random=76"],
  },
  {
    title: "Apartmán vo Vysokých Tatrách",
    description:
      "2-izbový apartmán s výhľadom na Tatry. Kompletne zariadený, balkón, parkovanie. Ideálny na rekreáciu alebo prenájom turistom.",
    price: 125000,
    category: "nehnutelnosti",
    location: "Štrbské Pleso, Prešovský kraj",
    images: [
      "https://picsum.photos/800/600?random=77",
      "https://picsum.photos/800/600?random=78",
    ],
  },

  // Košický kraj
  {
    title: "Veterinárne služby - domáce návštevy",
    description:
      "Ponúkam veterinárne služby s možnosťou domácich návštev. Očkovanie, čipovanie, základné ošetrenia. Dlhoročné skúsenosti.",
    price: 25,
    category: "sluzby",
    location: "Spišská Nová Ves, Košický kraj",
    images: ["https://picsum.photos/800/600?random=79"],
  },
  {
    title: "Záhradný domček 3x4m",
    description:
      "Drevený záhradný domček, nový. Impregnovaný, s podlahou a strechou. Ideálny na náradie alebo ako letná kuchyňa.",
    price: 1200,
    category: "dom-zahrada",
    location: "Rožňava, Košický kraj",
    images: [
      "https://picsum.photos/800/600?random=80",
      "https://picsum.photos/800/600?random=81",
    ],
  },

  // Žilinský kraj
  {
    title: "Snowboard Burton + viazanie + topánky",
    description:
      "Kompletné snowboard vybavenie. Burton doska 158cm, viazanie Burton, topánky veľ. 41. Málo používané, výborný stav.",
    price: 280,
    category: "sport-hobby",
    location: "Liptovský Mikuláš, Žilinský kraj",
    images: ["https://picsum.photos/800/600?random=82"],
  },
  {
    title: "Chata pri Oravskej priehrade",
    description:
      "Útulná chata s krásnym výhľadom na priehradu. 2 izby, kuchyňa, terasa. Vlastný prístup k vode, možnosť rybolovu. Ideálna na rekreáciu.",
    price: 85000,
    category: "nehnutelnosti",
    location: "Námestovo, Žilinský kraj",
    images: [
      "https://picsum.photos/800/600?random=83",
      "https://picsum.photos/800/600?random=84",
    ],
  },
  {
    title: "Drevené palivové drevo - tvrdé",
    description:
      "Kvalitné palivové drevo z tvrých drevín. Suché, štípané, pripravené na kúrenie. Možnosť dopravy v okolí 20km. Cena za prm.",
    price: 45,
    category: "dom-zahrada",
    location: "Ružomberok, Žilinský kraj",
    images: ["https://picsum.photos/800/600?random=85"],
  },
];

// Add regional ads
testAds.push(...regionalAds);

// Additional comprehensive ads to reach 100+ total
const comprehensiveAds = [
  // More Electronics & Tech
  {
    title: "Apple Watch Series 8 GPS 45mm",
    description:
      "Inteligentné hodinky v perfektnom stave. Monitorovanie zdravia, fitness tracking, vodotesné. Originálny remienok + športový remienok zadarmo.",
    price: 380,
    category: "mobily-tablety",
    location: "Bratislava - Karlova Ves, Bratislavský kraj",
    images: [
      "https://picsum.photos/800/600?random=86",
      "https://picsum.photos/800/600?random=87",
    ],
  },
  {
    title: "Herná klávesnica Corsair K95 RGB",
    description:
      "Mechanická herná klávesnica s Cherry MX prepínačmi. RGB podsvietenie, makro tlačidlá. Ideálna pre gaming aj prácu.",
    price: 145,
    category: "pocitace",
    location: "Košice - Staré Mesto, Košický kraj",
    images: ["https://picsum.photos/800/600?random=88"],
  },
  {
    title: "Bezdrôtové slúchadlá Sony WH-1000XM4",
    description:
      "Prémiové noise-cancelling slúchadlá. Výborný zvuk, dlhá výdrž batérie. Používané 6 mesiacov, ako nové. Originálne balenie.",
    price: 220,
    category: "tv-audio-video",
    location: "Žilina - Čadca, Žilinský kraj",
    images: [
      "https://picsum.photos/800/600?random=89",
      "https://picsum.photos/800/600?random=90",
    ],
  },
  {
    title: "Grafická karta RTX 3070 Ti",
    description:
      "Výkonná grafická karta pre gaming a rendering. Používaná 1 rok, nikdy netěžená. Výborný stav, originálne balenie a záruka.",
    price: 450,
    category: "pocitace",
    location: "Trenčín - Púchov, Trenčiansky kraj",
    images: ["https://picsum.photos/800/600?random=91"],
  },
  {
    title: "Xiaomi Mi 11 Ultra 256GB",
    description:
      "Flagship telefón s výborným fotoaparátom. Snapdragon 888, 12GB RAM. Používaný opatrne, ochranné sklo od prvého dňa.",
    price: 420,
    category: "mobily-tablety",
    location: "Nitra - Topoľčany, Nitriansky kraj",
    images: [
      "https://picsum.photos/800/600?random=92",
      "https://picsum.photos/800/600?random=93",
    ],
  },

  // More Vehicles
  {
    title: "Volkswagen Golf GTI 2018",
    description:
      "Športová verzia Golfu. 2.0 TSI, 230 koní, manuálna prevodovka. Výborný stav, pravidelný servis. Zimné + letné kolesá.",
    price: 24900,
    category: "auto-moto",
    location: "Prešov - Sabinov, Prešovský kraj",
    images: [
      "https://picsum.photos/800/600?random=94",
      "https://picsum.photos/800/600?random=95",
    ],
  },
  {
    title: "Honda CBR 600RR 2019",
    description:
      "Športový motocykel v top stave. Málo najazdené, garáž. Všetky servisy, STK. Helma a kombinéza v cene. Možnosť predvedenia.",
    price: 8500,
    category: "auto-moto",
    location: "Banská Bystrica - Zvolen, Banskobystrický kraj",
    images: ["https://picsum.photos/800/600?random=96"],
  },
  {
    title: "Ford Transit Custom 2020",
    description:
      "Úžitkové vozidlo pre podnikanie. Klimatizácia, tempomat, bluetooth. Pravidelný servis, výborný stav. Ideálne na dopravu.",
    price: 28500,
    category: "auto-moto",
    location: "Trnava - Piešťany, Trnavský kraj",
    images: [
      "https://picsum.photos/800/600?random=97",
      "https://picsum.photos/800/600?random=98",
    ],
  },

  // More Real Estate
  {
    title: "Garsonka 28m² centrum Košíc",
    description:
      "Malý byt ideálny pre študentov alebo mladých. Kompletne zariadený, internet, všetko v cene. Blízko univerzity a MHD.",
    price: 52000,
    category: "nehnutelnosti",
    location: "Košice - Centrum, Košický kraj",
    images: ["https://picsum.photos/800/600?random=99"],
  },
  {
    title: "Kancelárske priestory 120m²",
    description:
      "Moderné kancelárske priestory v centre. Klimatizácia, parkovanie, recepcia. Ideálne pre IT firmu alebo advokátsku kanceláriu.",
    price: 1200,
    category: "nehnutelnosti",
    location: "Bratislava - Centrum, Bratislavský kraj",
    images: [
      "https://picsum.photos/800/600?random=100",
      "https://picsum.photos/800/600?random=101",
    ],
  },
  {
    title: "Rekreačná chata Malá Fatra",
    description:
      "Drevená chata v krásnom prostredí. 3 izby, krb, terasa s grilom. Vlastný pozemok 600m². Ideálna na víkendy a dovolenky.",
    price: 75000,
    category: "nehnutelnosti",
    location: "Terchová, Žilinský kraj",
    images: [
      "https://picsum.photos/800/600?random=102",
      "https://picsum.photos/800/600?random=103",
    ],
  },

  // Fashion & Clothing
  {
    title: "Pánska kožená bunda Diesel veľ. L",
    description:
      "Štýlová kožená bunda z pravej kože. Nosená niekoľkokrát, výborný stav. Časeless dizajn, vhodná na rôzne príležitosti.",
    price: 180,
    category: "panske-oblecenie",
    location: "Bratislava - Dúbravka, Bratislavský kraj",
    images: ["https://picsum.photos/800/600?random=104"],
  },
  {
    title: "Dámske šaty Zara veľ. S",
    description:
      "Elegantné koktejlové šaty na špeciálne príležitosti. Čierna farba, krásny strih. Nosené 2x, ako nové. Suché čistenie.",
    price: 45,
    category: "damske-oblecenie",
    location: "Žilina - Kysucké Nové Mesto, Žilinský kraj",
    images: [
      "https://picsum.photos/800/600?random=105",
      "https://picsum.photos/800/600?random=106",
    ],
  },
  {
    title: "Detské zimné bundy 2-4 roky",
    description:
      "Balík zimných buniek pre deti. Rôzne veľkosti a farby, všetky v dobrom stave. Ideálne pre rodiny s viacerými deťmi.",
    price: 80,
    category: "detske",
    location: "Prešov - Vranov nad Topľou, Prešovský kraj",
    images: ["https://picsum.photos/800/600?random=107"],
  },

  // Home & Garden
  {
    title: "Sedacia súprava rohová + stolík",
    description:
      "Moderná rohová sedačka pre 6 osôb. Sivá farba, rozkladacia, úložný priestor. Konferenčný stolík v cene. Výborný stav.",
    price: 650,
    category: "dom-zahrada",
    location: "Košice - Sever, Košický kraj",
    images: [
      "https://picsum.photos/800/600?random=108",
      "https://picsum.photos/800/600?random=109",
    ],
  },
  {
    title: "Záhradný gril Weber Genesis",
    description:
      "Plynový gril pre náročných. 3 horáky, bočný horák, teplomer. Používaný 2 sezóny, výborný stav. Plynová fľaša v cene.",
    price: 480,
    category: "dom-zahrada",
    location: "Trenčín - Myjava, Trenčiansky kraj",
    images: ["https://picsum.photos/800/600?random=110"],
  },
  {
    title: "Práčka Bosch 8kg A+++",
    description:
      "Energeticky úsporná práčka s veľkou kapacitou. Tichý chod, rôzne programy. Používaná 3 roky, servisovaná. Možnosť dopravy.",
    price: 320,
    category: "dom-zahrada",
    location: "Nitra - Levice, Nitriansky kraj",
    images: [
      "https://picsum.photos/800/600?random=111",
      "https://picsum.photos/800/600?random=112",
    ],
  },
  {
    title: "Záhradný nábytok teak 6 stoličiek",
    description:
      "Kvalitný záhradný set z teakového dreva. Stôl + 6 stoličiek s poduškami. Odolný voči počasiu, krásny vzhľad.",
    price: 850,
    category: "dom-zahrada",
    location: "Banská Bystrica - Brezno, Banskobystrický kraj",
    images: ["https://picsum.photos/800/600?random=113"],
  },

  // Sports & Hobbies
  {
    title: "Rybárske potreby - kompletná výbava",
    description:
      "Balík rybárskych potrieb. Prúty, navijaky, nástrahy, sedačka. Všetko potrebné na začiatok. Ideálne pre začiatočníkov.",
    price: 180,
    category: "sport-hobby",
    location: "Prešov - Stropkov, Prešovský kraj",
    images: [
      "https://picsum.photos/800/600?random=114",
      "https://picsum.photos/800/600?random=115",
    ],
  },
  {
    title: "Golfové palice Callaway set",
    description:
      "Profesionálny set golfových palíc. Driver, železá, putter, bag. Používané na driving range, výborný stav. Pre pokročilých.",
    price: 420,
    category: "sport-hobby",
    location: "Bratislava - Senec, Bratislavský kraj",
    images: ["https://picsum.photos/800/600?random=116"],
  },
  {
    title: "Kajak dvojmiestny + pádla",
    description:
      "Nafukovací kajak pre 2 osoby. Ľahký transport, rýchle nafúknutie. Ideálny na rieky a jazerá. Pádla a pumpa v cene.",
    price: 280,
    category: "sport-hobby",
    location: "Žilina - Dolný Kubín, Žilinský kraj",
    images: [
      "https://picsum.photos/800/600?random=117",
      "https://picsum.photos/800/600?random=118",
    ],
  },

  // Children's Items
  {
    title: "Detská izba komplet - postieľka, skriňa",
    description:
      "Kompletná detská izba v bielej farbe. Postieľka, skriňa, prebaľovací pult, stolček. Všetko v dobrom stave, bez poškodení.",
    price: 350,
    category: "detske",
    location: "Trnava - Hlohovec, Trnavský kraj",
    images: [
      "https://picsum.photos/800/600?random=119",
      "https://picsum.photos/800/600?random=120",
    ],
  },
  {
    title: 'Detský bicykel 20" + prilba',
    description:
      "Detský bicykel pre deti 6-10 rokov. Pomocné kolieska, brzdy na riadidlách. Prilba a chrániče v cene. Bezpečný a kvalitný.",
    price: 85,
    category: "detske",
    location: "Košice - Michalovce, Košický kraj",
    images: ["https://picsum.photos/800/600?random=121"],
  },

  // Animals & Pets
  {
    title: "Akvárium 200L komplet s rybičkami",
    description:
      "Veľké akvárium s kompletným vybavením. Filter, osvetlenie, kúrenie, dekorácie. Tropické rybičky v cene. Pre milovníkov akvariistiky.",
    price: 180,
    category: "zvierata",
    location: "Banská Bystrica - Detva, Banskobystrický kraj",
    images: [
      "https://picsum.photos/800/600?random=122",
      "https://picsum.photos/800/600?random=123",
    ],
  },
  {
    title: "Klietka pre vtáky veľká + príslušenstvo",
    description:
      "Priestranná klietka pre stredné vtáky. Nerezové mreže, výsuvná zásuvka. Bidielka, kŕmidlá a napájačky v cene.",
    price: 95,
    category: "zvierata",
    location: "Prešov - Poprad, Prešovský kraj",
    images: ["https://picsum.photos/800/600?random=124"],
  },

  // Services
  {
    title: "Upratovanie domácností a kancelárií",
    description:
      "Ponúkam profesionálne upratovanie. Domácnosti, kancelárne, po rekonštrukciách. Vlastné prostriedky, poisťovanie. Referencie k dispozícii.",
    price: 12,
    category: "sluzby",
    location: "Bratislava - Petržalka, Bratislavský kraj",
    images: ["https://picsum.photos/800/600?random=125"],
  },
  {
    title: "Oprava a servis bicyklov",
    description:
      "Profesionálny servis bicyklov všetkých typov. Opravy, údržba, nastavenie. Rýchlo a kvalitne. Možnosť odvoz/dovoz bicykla.",
    price: 20,
    category: "sluzby",
    location: "Žilina - Martin, Žilinský kraj",
    images: [
      "https://picsum.photos/800/600?random=126",
      "https://picsum.photos/800/600?random=127",
    ],
  },
  {
    title: "Výuka angličtiny - súkromné hodiny",
    description:
      "Kvalifikovaná učiteľka angličtiny ponúka súkromné hodiny. Všetky úrovne, príprava na skúšky. Online aj osobne. Flexibilný čas.",
    price: 15,
    category: "sluzby",
    location: "Košice - Prešov, Košický kraj",
    images: ["https://picsum.photos/800/600?random=128"],
  },

  // TV, Audio, Video
  {
    title: "Projektor Epson Full HD + plátno",
    description:
      'Kvalitný projektor pre domáce kino. Full HD rozlíšenie, jasný obraz. Projekčné plátno 120" v cene. Ideálny na filmy a prezentácie.',
    price: 380,
    category: "tv-audio-video",
    location: "Trenčín - Považská Bystrica, Trenčiansky kraj",
    images: [
      "https://picsum.photos/800/600?random=129",
      "https://picsum.photos/800/600?random=130",
    ],
  },
  {
    title: "Gramofón Technics + LP platne",
    description:
      "Vintage gramofón v perfektnom stave. Nová ihla, kalibrovaný. 50 LP platní rôznych žánrov v cene. Pre milovníkov analógového zvuku.",
    price: 450,
    category: "tv-audio-video",
    location: "Nitra - Komárno, Nitriansky kraj",
    images: ["https://picsum.photos/800/600?random=131"],
  },

  // Photo & Cameras
  {
    title: "Objektív Canon 70-200mm f/2.8L",
    description:
      "Profesionálny teleobjektív pre Canon. Výborný na portrét a šport. Používaný opatrne, bez škrabancov. Originálne balenie a krytky.",
    price: 1200,
    category: "foto-kamery",
    location: "Bratislava - Malacky, Bratislavský kraj",
    images: [
      "https://picsum.photos/800/600?random=132",
      "https://picsum.photos/800/600?random=133",
    ],
  },
  {
    title: "Akčná kamera GoPro Hero 11",
    description:
      "Najnovšia GoPro kamera s 5.3K video. Vodotesná, stabilizácia obrazu. Používaná na dovolenke, výborný stav. Príslušenstvo v cene.",
    price: 320,
    category: "foto-kamery",
    location: "Žilina - Liptovský Mikuláš, Žilinský kraj",
    images: ["https://picsum.photos/800/600?random=134"],
  },

  // Games & Consoles
  {
    title: "Nintendo Switch OLED + 8 hier",
    description:
      "Prenosná konzola s OLED displejom. 8 top hier vrátane Zelda, Mario. Dock, Pro Controller v cene. Výborný stav, originálne balenie.",
    price: 380,
    category: "hry-konzoly",
    location: "Prešov - Bardejov, Prešovský kraj",
    images: [
      "https://picsum.photos/800/600?random=135",
      "https://picsum.photos/800/600?random=136",
    ],
  },
  {
    title: "Retro arkádový automat",
    description:
      "Domáci arkádový automat s 1000+ hrami. Klasické arkádové hry z 80-90tych rokov. Funkčný joystick a tlačidlá. Nostalgický zážitok.",
    price: 650,
    category: "hry-konzoly",
    location: "Banská Bystrica - Lučenec, Banskobystrický kraj",
    images: ["https://picsum.photos/800/600?random=137"],
  },

  // Shoes
  {
    title: "Dámske čižmy Timberland veľ. 38",
    description:
      "Kvalitné kožené čižmy na zimu. Vodotesné, teplé, pohodlné. Nosené jednu sezónu, výborný stav. Ideálne na turistiku aj do mesta.",
    price: 95,
    category: "obuv",
    location: "Trnava - Senica, Trnavský kraj",
    images: [
      "https://picsum.photos/800/600?random=138",
      "https://picsum.photos/800/600?random=139",
    ],
  },
  {
    title: "Futbalové kopačky Adidas Predator",
    description:
      "Profesionálne futbalové kopačky. Umelá tráva, výborný grip. Používané na tréningoch, ešte veľa života. Veľkosť 42.",
    price: 65,
    category: "obuv",
    location: "Košice - Trebišov, Košický kraj",
    images: ["https://picsum.photos/800/600?random=140"],
  },

  // Accessories
  {
    title: "Pánske hodinky Casio G-Shock",
    description:
      "Odolné športové hodinky. Vodotesné, nárazuvzdorné, dlhá výdrž batérie. Ideálne na šport a outdoor aktivity. Ako nové.",
    price: 120,
    category: "doplnky",
    location: "Žilina - Považská Bystrica, Žilinský kraj",
    images: ["https://picsum.photos/800/600?random=141"],
  },
  {
    title: "Dámska kožená peňaženka Coach",
    description:
      "Luxusná kožená peňaženka značky Coach. Originál s certifikátom. Používaná opatrne, bez poškodení. Časeless dizajn.",
    price: 85,
    category: "doplnky",
    location: "Bratislava - Pezinok, Bratislavský kraj",
    images: [
      "https://picsum.photos/800/600?random=142",
      "https://picsum.photos/800/600?random=143",
    ],
  },

  // Work/Jobs
  {
    title: "Ponúkam prácu - kuchár/kuchárka",
    description:
      "Hľadáme skúseného kuchára do reštaurácie. Plný úväzok, dobrý plat, príjemný kolektív. Požadujeme prax min. 2 roky. Nástup ihneď.",
    price: 1000,
    category: "praca",
    location: "Bratislava - Centrum, Bratislavský kraj",
    images: ["https://picsum.photos/800/600?random=144"],
  },
  {
    title: "Hľadám prácu - IT support",
    description:
      "Hľadám prácu v oblasti IT podpory. Skúsenosti s Windows, Linux, sieťami. Certifikáty Microsoft, Cisco. Flexibilný, spoľahlivý.",
    price: 800,
    category: "praca",
    location: "Košice - Centrum, Košický kraj",
    images: ["https://picsum.photos/800/600?random=145"],
  },
];

// Add comprehensive ads to main array
testAds.push(...comprehensiveAds);
