#!/usr/bin/env python3
"""
Simple Bazos.sk scraper for real estate listings
Generates SQL file that can be imported into Tralo.sk database
"""

import requests
from bs4 import BeautifulSoup
import re
import json
from datetime import datetime
import time

def sanitizeText(text):
    """Sanitize plain text input - Python version of TypeScript function"""
    if not text:
        return ""
    
    # Remove control characters and normalize whitespace
    text = re.sub(r'[\x00-\x1F\x7F]', '', str(text))  # Remove control characters
    text = re.sub(r'\s+', ' ', text)  # Normalize whitespace
    text = text.strip()  # Remove leading/trailing whitespace
    
    # Limit length
    return text[:10000]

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
        
        print("🔍 Analyzing page structure...")
        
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
                    if i < 5:  # Debug first few rows
                        print(f"Skipping row {i}: title='{title[:50]}', price={price}")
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

def generate_sql(listings):
    """Generate SQL script from listings with unique users for each listing"""
    
    # Generate Slovak names for users
    first_names = ['Ján', 'Peter', 'Michal', 'Tomáš', 'Martin', 'Lukáš', 'Marek', 'Pavol', 'Andrej', 'Vladimír',
                   'Anna', 'Mária', 'Eva', 'Zuzana', 'Katarína', 'Lucia', 'Veronika', 'Silvia', 'Monika', 'Jana',
                   'Róbert', 'Juraj', 'František', 'Jozef', 'Miroslav', 'Stanislav', 'Milan', 'Radoslav', 'Igor', 'Daniel']
    last_names = ['Novák', 'Svoboda', 'Dvořák', 'Černý', 'Procházka', 'Krejčí', 'Horák', 'Němec', 'Pokorný', 'Kratochvíl',
                  'Kováč', 'Varga', 'Tóth', 'Nagy', 'Horváth', 'Baláž', 'Molnár', 'Šimko', 'Gašpar', 'Lukáč',
                  'Slovák', 'Moravec', 'Čech', 'Slovák', 'Urbánek', 'Sedlák', 'Doležal', 'Nguyen', 'Kolář', 'Čermák']
    domains = ['gmail.com', 'centrum.sk', 'email.sk', 'azet.sk', 'zoznam.sk', 'post.sk', 'stonline.sk']
    
    sql = f"""-- Scraped real estate listings from bazos.sk with unique users
-- Generated on {datetime.now().isoformat()}
-- Total listings: {len(listings)}
-- NOTE: This script creates both auth.users and profiles records for each listing

DO $$
DECLARE
    current_user_id UUID;
BEGIN
    RAISE NOTICE 'Creating % unique users and their real estate listings...', {len(listings)};
"""
    
    # Create users and ads
    for i, listing in enumerate(listings):
        # Generate unique user data
        first_name = first_names[i % len(first_names)]
        last_name = last_names[i % len(last_names)]
        domain = domains[i % len(domains)]
        
        user_name = f"{first_name} {last_name}"
        user_email = f"{first_name.lower()}.{last_name.lower()}.{i+1}@{domain}"
        user_id = f"550e8400-e29b-41d4-a716-{446655440000 + i + 1:012d}"
        
        # Generate phone number (Slovak format)
        phone = f"+421 9{(i % 10)}{(i % 100):02d} {(i % 1000):03d} {(i % 1000 + 100):03d}"
        
        # Clean listing data
        title = sanitizeText(listing['title']).replace("'", "''")
        description = sanitizeText(listing['description']).replace("'", "''")
        location = sanitizeText(listing['location']).replace("'", "''")
        image_url = listing['image_url'] or f'https://picsum.photos/800/600?random={i + 400}'
        
        sql += f"""
    -- Create user {i+1}: {user_name}
    current_user_id := '{user_id}';
    
    -- Insert auth user (for testing purposes)
    INSERT INTO auth.users (
        instance_id,
        id,
        aud,
        role,
        email,
        encrypted_password,
        email_confirmed_at,
        created_at,
        updated_at,
        raw_app_meta_data,
        raw_user_meta_data,
        is_super_admin
    ) VALUES (
        '00000000-0000-0000-0000-000000000000',
        current_user_id,
        'authenticated',
        'authenticated',
        '{user_email}',
        '$2a$10$placeholder.hash.for.testing.purposes.only',
        NOW(),
        NOW(),
        NOW(),
        '{{"provider": "email", "providers": ["email"]}}',
        '{{"name": "{user_name}"}}',
        false
    ) ON CONFLICT (id) DO NOTHING;
    
    -- Insert user profile
    INSERT INTO public.profiles (id, email, name, phone, location, created_at, updated_at) 
    VALUES (
        current_user_id,
        '{user_email}',
        '{user_name}',
        '{phone}',
        '{location}',
        NOW(),
        NOW()
    ) ON CONFLICT (id) DO NOTHING;
    
    -- Insert user's real estate listing
    INSERT INTO public.ads (title, description, price, category, location, images, user_id, status, created_at, updated_at) 
    VALUES (
        '{title}',
        '{description}',
        {listing['price']}.00,
        'nehnutelnosti',
        '{location}',
        ARRAY['{image_url}'],
        current_user_id,
        'ACTIVE',
        NOW(),
        NOW()
    );
    
    RAISE NOTICE 'Created user % with listing: %', '{user_name}', '{title[:50]}...';
"""
    
    sql += f"""
    RAISE NOTICE 'Successfully created % users with their real estate listings!', {len(listings)};
    
END $$;"""
    
    return sql

def main():
    """Main function"""
    print("🏠 Bazos.sk Reality Scraper (Python)")
    print("====================================")
    
    # Scrape listings
    listings = scrape_bazos_reality()
    
    if not listings:
        print("❌ No listings found")
        return
    
    print(f"\n📊 Processing {len(listings)} listings...")
    
    # Generate SQL
    sql = generate_sql(listings)
    
    # Write to file
    timestamp = int(time.time())
    filename = f"scraped-reality-{timestamp}.sql"
    
    with open(filename, 'w', encoding='utf-8') as f:
        f.write(sql)
    
    print(f"\n✅ SQL file generated: {filename}")
    print(f"📄 Contains {len(listings)} real estate listings from bazos.sk")
    print("\n🚀 To use:")
    print("1. Sign up for an account on your website")
    print("2. Open Supabase SQL Editor")
    print(f"3. Copy and paste contents of {filename}")
    print("4. Run the script")
    
    # Show sample listings
    print("\n📋 Sample listings:")
    for i, listing in enumerate(listings[:3]):
        print(f"{i+1}. {listing['title']} - €{listing['price']:,}")
        print(f"   📍 {listing['location']}")

if __name__ == "__main__":
    main()