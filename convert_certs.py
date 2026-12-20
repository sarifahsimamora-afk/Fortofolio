import os
import fitz # PyMuPDF

pdf_dir = r"C:\Users\ASUS\.gemini\antigravity\brain\8489d20c-9586-46c1-b972-6705abb6a0ad\.user_uploaded"
out_dir = r"c:\Users\ASUS\Fortofolio\public\certificates"
os.makedirs(out_dir, exist_ok=True)

pdf_files = [f for f in os.listdir(pdf_dir) if f.endswith(".pdf")]

results = []

for idx, f in enumerate(sorted(pdf_files)):
    pdf_path = os.path.join(pdf_dir, f)
    doc = fitz.open(pdf_path)
    
    # Read text from page 0
    page = doc[0]
    text = page.get_text()
    
    # Render page to high-res image (dpi=200 for crisp quality)
    pix = page.get_pixmap(dpi=200)
    image_name = f"cert_{idx + 1}.png"
    out_path = os.path.join(out_dir, image_name)
    pix.save(out_path)
    
    results.append({
        "file": f,
        "image": f"/certificates/{image_name}",
        "first_50_chars": text[:120].replace('\n', ' ')
    })
    doc.close()

import json
print(json.dumps(results, indent=2))
