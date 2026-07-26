import os
import glob
import re

base_dir = r"c:\Users\baps\Desktop\Odoo X KSV\frontend\pages"
html_files = glob.glob(os.path.join(base_dir, "**", "*.html"), recursive=True)

for file in html_files:
    with open(file, 'r', encoding='utf-8') as f:
        content = f.read()

    # 1. Clean body tag
    content = re.sub(r'<body[^>]*>', '<body>', content)

    # 2. Remove React Aura background div
    content = re.sub(r'<!-- React Aura Background Container -->\s*<div id="react-background"[^>]*></div>', '', content)
    content = re.sub(r'<div id="react-background"[^>]*></div>', '', content)

    # 3. Remove React scripts
    content = re.sub(r'<!-- React & ReactDOM \(via CDN\) -->\s*<script src="https://unpkg\.com/react@18/umd/react\.production\.min\.js" crossorigin></script>\s*<script src="https://unpkg\.com/react-dom@18/umd/react-dom\.production\.min\.js" crossorigin></script>', '', content)
    content = re.sub(r'<!-- Babel for compiling JSX in browser -->\s*<script src="https://unpkg\.com/@babel/standalone/babel\.min\.js"></script>', '', content)
    content = re.sub(r'<!-- React Aura Component -->\s*<script src="../../js/react-aura\.js" type="text/babel"></script>', '', content)
    
    # 4. Remove dark card backgrounds inline styles
    content = re.sub(r'background:\s*rgba\(\s*20\s*,\s*10\s*,\s*5\s*,\s*0\.4\s*\);?', '', content)
    content = re.sub(r'background:\s*rgba\(\s*0\s*,\s*0\s*,\s*0\s*,\s*0\.4\s*\);?', '', content)
    content = re.sub(r'background:\s*#140a05;?', '', content)
    content = re.sub(r'background-color:\s*#140a05;?', '', content)
    content = re.sub(r'background-color:\s*#0a0400;?', '', content)
    
    # Write back
    with open(file, 'w', encoding='utf-8') as f:
        f.write(content)

print(f"Processed {len(html_files)} files.")
