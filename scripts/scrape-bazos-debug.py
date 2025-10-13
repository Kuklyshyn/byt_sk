#!/usr/bin/env python3
"""
Debug version of Bazos.sk scraper
Shows detailed information about page structure
"""

import requests
from bs4 import BeautifulSoup
import re

def debug_bazos_page():
    """Debug the bazos.sk page structure"""
    print("🔍 Debugging bazos.sk page structure...")
    
    url = "https://reality.bazos.sk/predam/byt/?hledat=&rubriky=reality&hlokalita=81101&humkreis=10&cenaod=&cenado=&order=&crp=&kitx=ano"
    
    headers = {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
    }
    
    try:
        response = requests.get(url, headers=headers, timeout=10)
        response.raise_for_status()
        
        soup = BeautifulSoup(response.content, 'html.parser')
        
        print(f"✅ Page loaded successfully")
        print(f"📄 Page title: {soup.title.string if soup.title else 'No title'}")
        
        # Look for tables
        tables = soup.find_all('table')
        print(f"\n📊 Found {len(tables)} tables:")
        
        for i, table in enumerate(tables):
            classes = table.get('class', [])
            id_attr = table.get('id', '')
            rows = len(table.find_all('tr'))
            print(f"  Table {i+1}: classes={classes}, id='{id_attr}', rows={rows}")
            
            # Check if this table contains listings
            links = table.find_all('a')
            prices = table.find_all(string=re.compile(r'\d+.*€|€.*\d+'))
            print(f"    Links: {len(links)}, Price mentions: {len(prices)}")
            
            if i < 3 and links:  # Show sample from first few tables
                print(f"    Sample links: {[a.get_text()[:30] for a in links[:3]]}")
        
        # Look for divs that might contain listings
        print(f"\n📦 Looking for div containers...")
        divs_with_class = soup.find_all('div', class_=True)
        
        relevant_divs = []
        for div in divs_with_class:
            classes = div.get('class', [])
            if any('inzer' in str(c).lower() or 'ad' in str(c).lower() or 'listing' in str(c).lower() for c in classes):
                relevant_divs.append(div)
        
        print(f"Found {len(relevant_divs)} potentially relevant divs")
        for i, div in enumerate(relevant_divs[:5]):
            print(f"  Div {i+1}: classes={div.get('class')}")
        
        # Look for specific patterns
        print(f"\n🔍 Looking for specific patterns...")
        
        # Find all links that might be ads
        all_links = soup.find_all('a')
        ad_links = [a for a in all_links if a.get_text() and len(a.get_text().strip()) > 10]
        print(f"Found {len(ad_links)} potential ad links")
        
        if ad_links:
            print("Sample ad links:")
            for i, link in enumerate(ad_links[:5]):
                print(f"  {i+1}. {link.get_text()[:60]}")
        
        # Look for price patterns in the entire page
        page_text = soup.get_text()
        price_matches = re.findall(r'\d+(?:\s*\d+)*\s*€', page_text)
        print(f"\nFound {len(price_matches)} price mentions: {price_matches[:10]}")
        
        # Save a sample of the HTML for manual inspection
        with open('scripts/bazos_debug.html', 'w', encoding='utf-8') as f:
            f.write(str(soup.prettify()))
        print(f"\n💾 Saved page HTML to scripts/bazos_debug.html for manual inspection")
        
    except Exception as e:
        print(f"❌ Error: {e}")

if __name__ == "__main__":
    debug_bazos_page()