import requests
import json
import codecs

url = "https://raw.githubusercontent.com/thiagobodruk/bible/master/json/en_bbe.json"
print("Downloading BIBLE data from thiagobodruk/bible...")
response = requests.get(url)

try:
    # Handle UTF-8 BOM
    if response.content.startswith(codecs.BOM_UTF8):
        content = response.content.decode('utf-8-sig')
    else:
        content = response.text
        
    data = json.loads(content)
    verses = []
    
    for book in data:
        book_name = book['name']
        for c_idx, chapter in enumerate(book['chapters']):
            c_num = c_idx + 1
            for v_idx, verse_text in enumerate(chapter):
                v_num = v_idx + 1
                verses.append({
                    "book": book_name,
                    "chapter": c_num,
                    "verse": v_num,
                    "text": verse_text
                })
        
    print(f"Generated {len(verses)} verses.")
    
    with open("bible-verses.json", "w") as f:
        json.dump(verses, f, indent=2)
        
    print("bible-verses.json created successfully.")
    
except Exception as e:
    print(f"Error: {e}")
