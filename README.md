# Aung Myint Myat — Personal Portfolio

Static, mobile-first personal portfolio website built with pure HTML5, CSS3, and vanilla JavaScript (ES6+) for zero-configuration deployment on Vercel.

**Target Domain:** `https://aungmyintmyat.vercel.app` *(subject to domain availability)*

## Project Structure

```text
.
├── index.html      # Semantic HTML5 markup, SEO & Open Graph metadata, inline SVG favicon
├── styles.css      # True OLED Black (#000000) & Electric Cyan (#06B6D4) Bento-Grid styles
├── script.js       # Mobile navigation drawer, smooth anchor scrolling, active section highlighting
├── me.jpg          # Portrait photograph displayed in natural full color
├── .gitignore      # Standard OS, editor, and Vercel CLI ignores
└── README.md       # Project documentation and deployment guide
```

## Featured Research & Verified Project Methodologies

- **Undergraduate Thesis (2026) — Statistical Network Anomaly Detection**
  - Dataset: CIC-IDS2017 enterprise network traffic dataset
  - Methodology: Z-score standardization, Principal Component Analysis (PCA), and class-weighted Logistic Regression with an interactive telemetry workbench
  - Verified Result: Boosted rare-attack anomaly recall from **0% to 49%**
  - Repository: [Network_Anomaly_Detection_Thesis](https://github.com/AungMyintMyat999/Network_Anomaly_Detection_Thesis)

- **PhishGuard — Real-Time Lexical URL Threat Scanner**
  - Stack & Methodology: Full-stack Flask web application powered by a Random Forest classifier extracting 7 real-time lexical URL threat signals without visiting malicious hosts
  - Verified Metric: **89.6% accuracy**
  - Repository: [Phishing_Scanner_WebApp](https://github.com/AungMyintMyat999/Phishing_Scanner_WebApp)

- **Phishing URL Detection — Statistical & ML Study**
  - Methodology: Comparative classification study across 10,000 URLs evaluating feature odds ratios, confusion matrices, and ROC curves
  - Verified Metric: **0.874 ROC-AUC**
  - Repository: [Phishing_URL_Detection](https://github.com/AungMyintMyat999/Phishing_URL_Detection)

- **Student Academic Performance Modeling**
  - Methodology: Statistical inference pipeline applying normality audits, Mann-Whitney U and Kruskal-Wallis non-parametric tests, Spearman rank correlation, and OLS multiple regression with VIF diagnostics
  - Verified Metric: **R² = 0.829**
  - Repository: [Student_Exam_Performance_Analysis](https://github.com/AungMyintMyat999/Student_Exam_Performance_Analysis)

## Local Preview

Because the site has no build step or dependencies, you can preview it in either of two ways:

1. **Direct file open:** Double-click `index.html` to open it directly in any modern browser.
2. **Local static HTTP server (recommended):**
   ```powershell
   # Windows (Python Launcher)
   py -m http.server 8000

   # Or if `python` is on your PATH
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser.

## Publishing to GitHub

```powershell
git init
git add index.html styles.css script.js me.jpg .gitignore README.md
git commit -m "Initial commit: static portfolio website"
git branch -M main
git remote add origin https://github.com/AungMyintMyat999/<your-repo-name>.git
git push -u origin main
```

## Zero-Config Deployment on Vercel

1. Sign in to [Vercel](https://vercel.com/) and click **Add New… → Project**.
2. Import your GitHub repository.
3. Keep the default static settings:
   - **Framework Preset:** `Other`
   - **Root Directory:** `./`
   - **Build Command:** *(leave empty)*
   - **Output Directory:** *(leave empty)*
4. Click **Deploy**.
5. Under **Project Settings → Domains**, assign `aungmyintmyat.vercel.app` (subject to domain availability).
