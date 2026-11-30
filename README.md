# adrianradu.com — cum urci site-ul pe GitHub Pages

Fișiere: `index.html` (română), `en.html` (engleză), `style.css`, `foto.jpg`, `cv.pdf`.

## 1. Publicare (10 minute)
1. Fă-ți cont pe github.com.
2. New repository → nume: `UTILIZATOR.github.io` (exact numele contului tău), Public → Create.
3. „uploading an existing file” → trage toate fișierele din acest folder → Commit changes.
4. Settings → Pages → Source: „Deploy from a branch”, branch `main`, folder `/ (root)` → Save.
5. După 1–2 minute site-ul e la `https://UTILIZATOR.github.io`.

## 2. Domeniul adrianradu.com (Porkbun)
1. Cumpără domeniul de pe porkbun.com.
2. Porkbun → Domain Management → DNS pentru adrianradu.com. Șterge înregistrările implicite (ALIAS/CNAME „parking”), apoi adaugă:
   - 4 înregistrări `A`, Host gol: 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - 1 înregistrare `CNAME`, Host `www` → `UTILIZATOR.github.io`
3. GitHub → Settings → Pages → Custom domain → `adrianradu.com` → Save.
4. După propagarea DNS (minute–câteva ore) bifează „Enforce HTTPS”.

## 3. Actualizări
Editezi fișierul direct pe GitHub (iconița creion) → Commit. Site-ul se actualizează în ~1 minut.
Pentru o publicație nouă, copiezi un rând `<li>…</li>` din lista de publicații și îl modifici, în ambele fișiere (`index.html` și `en.html`).
