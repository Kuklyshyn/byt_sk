#!/usr/bin/env python3
"""
Bazos.sk scraper that distributes listings among existing users
This version works with users created through the normal signup process
"""

import requests
from bs4 import BeautifulSoup
import re
import json
from datetime import datetime
import time

def scrape_bazos_reality():
    """Scrape real estate listings from bazos.sk"""
    print("🚀 Starting bazos.sk reality scraper...")
    
    url = "https://reality.bazos.sk/predam/byt/40/?hledat=&hlokalita=04001&humkreis=10&cenaod=&cenado=&order="
    
    headers = {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    }
    
    try:
        print(f"📄 Loading page: {url}")
        response = requests.get(url, headers=headers, timeout=10)
        response.raise_for_status()
        
        soup = BeautifulSoup(response.content, 'html.parser')
        
        print("🔍 Extracting listings...")
        
        listings = []
        
        # Look for listings in div containers (bazos.sk structure)
        listing_containers = soup.find_all('div', class_='inzeraty inzeratyflex')
        
        if not listing_containers:
            print("❌ Could not find listing containers")
            return []
        
        print(f"✅ Found {len(listing_containers)} listing containers")
        
        for i, container in enumerate(listing_containers):
            try:
                # Extract title from h2.nadpis
                title_elem = container.find('h2', class_='nadpis')
                if not title_elem:
                    continue
                
                link_elem = title_elem.find('a')
                if not link_elem:
                    continue
                
                title = link_elem.get_text(strip=True)
                
                # Try to extract more specific address from title
                detailed_address = None
                # Look for street names, districts, or specific locations in title
                address_patterns = [
                    r'(ul\.\s*[^,]+)',  # ul. Street name
                    r'([A-ZÁČĎÉÍĽŇÓŠŤÚÝŽ][a-záčďéíľňóšťúýž]+\s+ul\.)',  # Street name ul.
                    r'([A-ZÁČĎÉÍĽŇÓŠŤÚÝŽ][a-záčďéíľňóšťúýž]+\s+cesta)',  # Street name cesta
                    r'([A-ZÁČĎÉÍĽŇÓŠŤÚÝŽ][a-záčďéíľňóšťúýž]+\s+ulica)',  # Street name ulica
                    r'(Staré\s+Mesto|Nové\s+Mesto|Petržalka|Ružinov|Karlova\s+Ves|Dúbravka|Lamač|Devín|Záhorská\s+Bystrica|Vrakuňa|Podunajské\s+Biskupice|Čunovo)',  # Bratislava districts
                    r'([A-ZÁČĎÉÍĽŇÓŠŤÚÝŽ][a-záčďéíľňóšťúýž]+ová|[A-ZÁČĎÉÍĽŇÓŠŤÚÝŽ][a-záčďéíľňóšťúýž]+ská|[A-ZÁČĎÉÍĽŇÓŠŤÚÝŽ][a-záčďéíľňóšťúýž]+ná)\s*\d*',  # Street names ending with -ová, -ská, -ná
                ]
                
                for pattern in address_patterns:
                    match = re.search(pattern, title, re.IGNORECASE)
                    if match:
                        detailed_address = match.group(1).strip()
                        break
                
                # Extract price from inzeratycena div
                price_elem = container.find('div', class_='inzeratycena')
                if not price_elem:
                    continue
                
                price_text = price_elem.get_text(strip=True)
                price_match = re.search(r'(\d+(?:\s*\d+)*)', price_text)
                if not price_match:
                    continue
                
                price = int(price_match.group(1).replace(' ', ''))
                
                # Extract description from inzeratypopis div
                desc_elem = container.find('div', class_='inzeratypopis')
                if desc_elem:
                    description = desc_elem.get_text(strip=True)
                else:
                    description = f'Predám {title.lower()}. Kontaktujte ma pre viac informácií o tejto nehnuteľnosti.'
                
                # Extract location from inzeratylok div
                location_elem = container.find('div', class_='inzeratylok')
                postal_code = None
                
                if location_elem:
                    base_location = location_elem.get_text(strip=True)
                    # Clean up location text
                    base_location = base_location.replace('\n', ' ').replace('\r', ' ')
                    base_location = ' '.join(base_location.split())  # Remove extra spaces
                    
                    # Extract postal code
                    postal_match = re.search(r'(\d{3}\s*\d{2})', base_location)
                    if postal_match:
                        postal_code = postal_match.group(1).replace(' ', '')  # Remove spaces for storage
                        postal_code = f"{postal_code[:3]} {postal_code[3:]}"  # Format as XXX XX
                    
                    # Clean up postal codes (separate city from postal code)
                    base_location = re.sub(r'([A-Za-záčďéíľňóšťúýž]+)(\d{3}\s*\d{2})', r'\1 \2', base_location)
                    
                    # Format postal codes properly (XXX XX format)
                    base_location = re.sub(r'(\d{3})\s*(\d{2})', r'\1 \2', base_location)
                    
                    # Combine with detailed address if found
                    if detailed_address and detailed_address.lower() not in base_location.lower():
                        location = f"{detailed_address}, {base_location}"
                    else:
                        location = base_location
                    
                    # Add region if not present
                    if 'kraj' not in location.lower():
                        if any(city in location for city in ['Bratislava', 'Malacky', 'Pezinok', 'Senec']):
                            location += ', Bratislavský kraj'
                        elif any(city in location for city in ['Košice', 'Michalovce', 'Trebišov', 'Rožňava']):
                            location += ', Košický kraj'
                        elif any(city in location for city in ['Žilina', 'Martin']):
                            location += ', Žilinský kraj'
                        elif any(city in location for city in ['Prešov', 'Poprad', 'Bardejov', 'Humenné']):
                            location += ', Prešovský kraj'
                        elif any(city in location for city in ['Banská', 'Zvolen', 'Lučenec']):
                            location += ', Banskobystrický kraj'
                        elif any(city in location for city in ['Trenčín', 'Prievidza']):
                            location += ', Trenčiansky kraj'
                        elif any(city in location for city in ['Trnava']):
                            location += ', Trnavský kraj'
                        elif any(city in location for city in ['Nitra', 'Komárno', 'Levice']):
                            location += ', Nitriansky kraj'
                else:
                    # Fallback: try to extract from description or title
                    container_text = container.get_text()
                    
                    # Try to extract postal code from container text
                    postal_match = re.search(r'(\d{3}\s*\d{2})', container_text)
                    if postal_match:
                        postal_code = postal_match.group(1).replace(' ', '')  # Remove spaces for storage
                        postal_code = f"{postal_code[:3]} {postal_code[3:]}"  # Format as XXX XX
                    
                    location_match = re.search(r'(Bratislava|Košice|Žilina|Prešov|Banská\s+\w+|Nitra|Trnava|Trenčín|Martin|Poprad|Michalovce|Zvolen|Prievidza|Komárno|Levice|Lučenec|Bardejov|Humenné|Rimavská\s+Sobota|Rožňava|Trebišov|Malacky|Pezinok|Senec)', container_text)
                    
                    if location_match:
                        base_city = location_match.group(1)
                        if detailed_address:
                            location = f"{detailed_address}, {base_city}"
                        else:
                            location = base_city
                        
                        # Add region
                        if any(city in location for city in ['Bratislava', 'Malacky', 'Pezinok', 'Senec']):
                            location += ', Bratislavský kraj'
                        elif any(city in location for city in ['Košice', 'Michalovce', 'Trebišov', 'Rožňava']):
                            location += ', Košický kraj'
                        elif any(city in location for city in ['Žilina', 'Martin']):
                            location += ', Žilinský kraj'
                        elif any(city in location for city in ['Prešov', 'Poprad', 'Bardejov', 'Humenné']):
                            location += ', Prešovský kraj'
                        elif any(city in location for city in ['Banská', 'Zvolen', 'Lučenec']):
                            location += ', Banskobystrický kraj'
                        elif any(city in location for city in ['Trenčín', 'Prievidza']):
                            location += ', Trenčiansky kraj'
                        elif any(city in location for city in ['Trnava']):
                            location += ', Trnavský kraj'
                        elif any(city in location for city in ['Nitra', 'Komárno', 'Levice']):
                            location += ', Nitriansky kraj'
                    else:
                        location = detailed_address + ', Bratislava, Bratislavský kraj' if detailed_address else 'Bratislava, Bratislavský kraj'
                
                # Extract image
                img_elem = container.find('img')
                image_url = img_elem.get('src') if img_elem else None
                
                # Make sure image URL is absolute
                if image_url and not image_url.startswith('http'):
                    image_url = 'https://reality.bazos.sk' + image_url
                
                # Skip if invalid data
                if price <= 0 or len(title) < 10:
                    continue
                
                if i < 3:  # Show first few successful extractions
                    print(f"✅ Row {i}: {title[:50]} - €{price:,}")
                    print(f"   📍 {location}")
                    print(f"   📝 {description[:100]}...")
                
                listings.append({
                    'title': title[:200],  # Limit length
                    'description': description[:1000],
                    'price': price,
                    'location': location,
                    'postal_code': postal_code,
                    'image_url': image_url,
                    'category': 'nehnutelnosti'
                })
                
            except Exception as e:
                print(f"Error processing row: {e}")
                continue
        
        print(f"✅ Extracted {len(listings)} listings")
        return listings
        
    except Exception as e:
        print(f"❌ Error scraping: {e}")
        return []

def generate_random_users(count=50):
    """Generate additional random Slovak users"""
    import random
    
    first_names_male = ['Ján', 'Peter', 'Michal', 'Tomáš', 'Martin', 'Lukáš', 'Marek', 'Pavol', 'Andrej', 'Vladimír',
                        'Róbert', 'Juraj', 'František', 'Jozef', 'Miroslav', 'Stanislav', 'Milan', 'Radoslav', 'Igor', 'Daniel',
                        'Adrián', 'Matej', 'Jakub', 'Štefan', 'Dušan', 'Branislav', 'Jaroslav', 'Ladislav', 'Karol', 'Rudolf']
    
    first_names_female = ['Anna', 'Mária', 'Eva', 'Zuzana', 'Katarína', 'Lucia', 'Veronika', 'Silvia', 'Monika', 'Jana',
                          'Alžbeta', 'Lenka', 'Daniela', 'Renáta', 'Božena', 'Iveta', 'Marcela', 'Gabriela', 'Tatiana', 'Kristína',
                          'Andrea', 'Martina', 'Petra', 'Simona', 'Michaela', 'Barbora', 'Dominika', 'Nikola', 'Denisa', 'Klaudia']
    
    last_names = ['Novák', 'Svoboda', 'Dvořák', 'Černý', 'Procházka', 'Krejčí', 'Horák', 'Němec', 'Pokorný', 'Kratochvíl',
                  'Kováč', 'Varga', 'Tóth', 'Nagy', 'Horváth', 'Baláž', 'Molnár', 'Šimko', 'Gašpar', 'Lukáč',
                  'Slovák', 'Moravec', 'Čech', 'Urbánek', 'Sedlák', 'Doležal', 'Kolář', 'Čermák', 'Blažek', 'Fiala']
    
    domains = ['gmail.com', 'centrum.sk', 'email.sk', 'azet.sk', 'zoznam.sk', 'post.sk', 'stonline.sk']
    
    users = []
    for i in range(count):
        # Randomly choose gender
        is_male = random.choice([True, False])
        first_name = random.choice(first_names_male if is_male else first_names_female)
        last_name = random.choice(last_names)
        domain = random.choice(domains)
        
        name = f"{first_name} {last_name}"
        email = f"{first_name.lower()}.{last_name.lower()}.{i+1}@{domain}"
        phone = f"+421 9{random.randint(10, 99)} {random.randint(100, 999)} {random.randint(100, 999)}"
        
        users.append({
            'name': name,
            'email': email,
            'phone': phone
        })
    
    return users

def generate_sql_with_existing_users(listings):
    """Generate SQL script that uses existing users and creates realistic profiles"""
    
    # Generate Slovak names for users (expanded list)
    user_profiles = [
        {'name': 'Ján Novák', 'email': 'jan.novak.reality@gmail.com', 'phone': '+421 902 123 456'},
        {'name': 'Mária Svoboda', 'email': 'maria.svoboda@centrum.sk', 'phone': '+421 903 234 567'},
        {'name': 'Peter Kováč', 'email': 'peter.kovac.nehnutelnosti@email.sk', 'phone': '+421 904 345 678'},
        {'name': 'Eva Horváth', 'email': 'eva.horvath@azet.sk', 'phone': '+421 905 456 789'},
        {'name': 'Michal Tóth', 'email': 'michal.toth.reality@zoznam.sk', 'phone': '+421 906 567 890'},
        {'name': 'Anna Baláž', 'email': 'anna.balaz@post.sk', 'phone': '+421 907 678 901'},
        {'name': 'Tomáš Nagy', 'email': 'tomas.nagy.byty@stonline.sk', 'phone': '+421 908 789 012'},
        {'name': 'Zuzana Molnár', 'email': 'zuzana.molnar@gmail.com', 'phone': '+421 909 890 123'},
        {'name': 'Martin Gašpar', 'email': 'martin.gaspar.reality@centrum.sk', 'phone': '+421 910 901 234'},
        {'name': 'Lucia Lukáč', 'email': 'lucia.lukac@email.sk', 'phone': '+421 911 012 345'},
        {'name': 'Róbert Čech', 'email': 'robert.cech.reality@gmail.com', 'phone': '+421 912 123 456'},
        {'name': 'Katarína Varga', 'email': 'katarina.varga@centrum.sk', 'phone': '+421 913 234 567'},
        {'name': 'Pavol Slovák', 'email': 'pavol.slovak.nehnutelnosti@azet.sk', 'phone': '+421 914 345 678'},
        {'name': 'Silvia Moravec', 'email': 'silvia.moravec@email.sk', 'phone': '+421 915 456 789'},
        {'name': 'Juraj Urbánek', 'email': 'juraj.urbanek.reality@zoznam.sk', 'phone': '+421 916 567 890'},
        {'name': 'Monika Sedlák', 'email': 'monika.sedlak@post.sk', 'phone': '+421 917 678 901'},
        {'name': 'František Doležal', 'email': 'frantisek.dolezal.byty@stonline.sk', 'phone': '+421 918 789 012'},
        {'name': 'Veronika Kolář', 'email': 'veronika.kolar@gmail.com', 'phone': '+421 919 890 123'},
        {'name': 'Jozef Čermák', 'email': 'jozef.cermak.reality@centrum.sk', 'phone': '+421 920 901 234'},
        {'name': 'Jana Procházka', 'email': 'jana.prochazka@email.sk', 'phone': '+421 921 012 345'},
        {'name': 'Miroslav Krejčí', 'email': 'miroslav.krejci.nehnutelnosti@azet.sk', 'phone': '+421 922 123 456'},
        {'name': 'Alžbeta Horák', 'email': 'alzbeta.horak@gmail.com', 'phone': '+421 923 234 567'},
        {'name': 'Stanislav Němec', 'email': 'stanislav.nemec.reality@centrum.sk', 'phone': '+421 924 345 678'},
        {'name': 'Lenka Pokorný', 'email': 'lenka.pokorny@email.sk', 'phone': '+421 925 456 789'},
        {'name': 'Milan Kratochvíl', 'email': 'milan.kratochvil.byty@zoznam.sk', 'phone': '+421 926 567 890'},
        {'name': 'Daniela Šimko', 'email': 'daniela.simko@post.sk', 'phone': '+421 927 678 901'},
        {'name': 'Igor Baláž', 'email': 'igor.balaz.reality@stonline.sk', 'phone': '+421 928 789 012'},
        {'name': 'Renáta Molnár', 'email': 'renata.molnar.nehnutelnosti@gmail.com', 'phone': '+421 929 890 123'},
        {'name': 'Vladimír Gašpar', 'email': 'vladimir.gaspar@centrum.sk', 'phone': '+421 930 901 234'},
        {'name': 'Božena Lukáč', 'email': 'bozena.lukac.reality@email.sk', 'phone': '+421 931 012 345'},
        {'name': 'Radoslav Kováč', 'email': 'radoslav.kovac@azet.sk', 'phone': '+421 932 123 456'},
        {'name': 'Iveta Horváth', 'email': 'iveta.horvath.byty@gmail.com', 'phone': '+421 933 234 567'},
        {'name': 'Daniel Tóth', 'email': 'daniel.toth.reality@centrum.sk', 'phone': '+421 934 345 678'},
        {'name': 'Marcela Nagy', 'email': 'marcela.nagy@email.sk', 'phone': '+421 935 456 789'},
        {'name': 'Adrián Baláž', 'email': 'adrian.balaz.nehnutelnosti@zoznam.sk', 'phone': '+421 936 567 890'},
        {'name': 'Gabriela Molnár', 'email': 'gabriela.molnar@post.sk', 'phone': '+421 937 678 901'},
        {'name': 'Marek Šimko', 'email': 'marek.simko.reality@stonline.sk', 'phone': '+421 938 789 012'},
        {'name': 'Tatiana Gašpar', 'email': 'tatiana.gaspar@gmail.com', 'phone': '+421 939 890 123'},
        {'name': 'Lukáš Lukáč', 'email': 'lukas.lukac.byty@centrum.sk', 'phone': '+421 940 901 234'},
        {'name': 'Kristína Novák', 'email': 'kristina.novak.reality@email.sk', 'phone': '+421 941 012 345'}
    ]
    
    # Add random users to reach 100 total users
    additional_users = generate_random_users(60)  # 40 fixed + 60 random = 100 total
    user_profiles.extend(additional_users)
    
    sql = f"""-- Scraped real estate listings from bazos.sk
-- Generated on {datetime.now().isoformat()}
-- Total listings: {len(listings)}
-- 
-- INSTRUCTIONS:
-- 1. First create {len(user_profiles)} user accounts through your website signup (or as many as you want)
-- 2. Then run this script to assign realistic profiles and listings to existing users
-- 3. Script will distribute listings among available users

DO $$
DECLARE
    existing_users UUID[];
    current_user_id UUID;
    user_count INTEGER;
    profile_data RECORD;
BEGIN
    -- Get all existing users
    SELECT ARRAY(SELECT id FROM public.profiles ORDER BY created_at LIMIT {len(user_profiles)}) INTO existing_users;
    
    user_count := array_length(existing_users, 1);
    
    IF user_count IS NULL OR user_count = 0 THEN
        RAISE NOTICE 'No existing users found. Please create at least one account through website signup first.';
        RETURN;
    END IF;
    
    RAISE NOTICE 'Found % existing users. Will distribute % listings among them.', user_count, {len(listings)};
"""
    
    # Update user profiles with realistic data
    for i, profile in enumerate(user_profiles[:len(listings)]):
        sql += f"""
    -- Update user profile {i+1} with realistic real estate agent data
    IF {i+1} <= user_count THEN
        current_user_id := existing_users[{i+1}];
        
        UPDATE public.profiles 
        SET 
            name = '{profile['name']}',
            phone = '{profile['phone']}',
            location = 'Bratislava, Bratislavský kraj',
            updated_at = NOW()
        WHERE id = current_user_id;
        
        RAISE NOTICE 'Updated user profile: %', '{profile['name']}';
    END IF;
"""
    
    # Insert listings
    for i, listing in enumerate(listings):
        # Clean listing data
        title = listing['title'].replace("'", "''")
        description = listing['description'].replace("'", "''")
        location = listing['location'].replace("'", "''")
        image_url = listing['image_url'] or f'https://picsum.photos/800/600?random={i + 500}'
        
        user_index = (i % min(len(user_profiles), len(listings))) + 1
        
        sql += f"""
    -- Insert listing {i+1}: {title[:50]}...
    IF {user_index} <= user_count THEN
        current_user_id := existing_users[{user_index}];
        
        INSERT INTO public.ads (title, description, price, category, location, postal_code, images, user_id, status, created_at, updated_at) 
        VALUES (
            '{title}',
            '{description}',
            {listing['price']}.00,
            'nehnutelnosti',
            '{location}',
            {f"'{listing['postal_code']}'" if listing['postal_code'] else 'NULL'},
            ARRAY['{image_url}'],
            current_user_id,
            'ACTIVE',
            NOW(),
            NOW()
        );
        
        RAISE NOTICE 'Created listing for user %: %', {user_index}, '{title[:50]}...';
    END IF;
"""
    
    sql += f"""
    RAISE NOTICE 'Successfully created % real estate listings distributed among % users!', {len(listings)}, LEAST(user_count, {len(user_profiles)});
    
END $$;"""
    
    return sql

def main():
    """Main function"""
    print("🏠 Bazos.sk Reality Scraper (Existing Users)")
    print("===========================================")
    
    # Scrape listings
    listings = scrape_bazos_reality()
    
    if not listings:
        print("❌ No listings found")
        return
    
    print(f"\n📊 Processing {len(listings)} listings...")
    
    # Generate SQL
    sql = generate_sql_with_existing_users(listings)
    
    # Write to file
    timestamp = int(time.time())
    filename = f"scraped-reality-existing-users-{timestamp}.sql"
    
    with open(filename, 'w', encoding='utf-8') as f:
        f.write(sql)
    
    print(f"\n✅ SQL file generated: {filename}")
    print(f"📄 Contains {len(listings)} real estate listings from bazos.sk")
    print("\n🚀 To use:")
    print("1. Create as many user accounts as you want through your website signup")
    print("   (The more users you create, the more realistic the distribution)")
    print("2. Open Supabase SQL Editor")
    print(f"3. Copy and paste contents of {filename}")
    print("4. Run the script")
    print("\n💡 The script will:")
    print("   - Update existing user profiles with realistic Slovak names and phones")
    print("   - Distribute scraped listings among existing users")
    print(f"   - Has 100 different realistic user profiles to choose from")
    print("   - Create authentic Slovak real estate marketplace")
    
    # Show sample listings
    print("\n📋 Sample listings:")
    for i, listing in enumerate(listings[:3]):
        print(f"{i+1}. {listing['title']} - €{listing['price']:,}")
        print(f"   📍 {listing['location']}")

if __name__ == "__main__":
    main()