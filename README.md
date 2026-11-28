# Aatish Krishna V. — Cybersecurity & SOC Analyst L1 Portfolio

[![Live Website](https://img.shields.io/badge/Live%20Demo-Online-39FF14?style=for-the-badge&logo=githubpages&logoColor=black)](https://aatishkrishna.github.io/aatish-krishna-portfolio/)
[![License](https://img.shields.io/badge/License-MIT-00FF9C?style=for-the-badge)](LICENSE)
[![GitHub Pages](https://img.shields.io/badge/Deployment-GitHub%20Pages-39FF14?style=for-the-badge&logo=github)](https://aatishkrishna.github.io/aatish-krishna-portfolio/)

> **Live Website:** [https://aatishkrishna.github.io/aatish-krishna-portfolio/](https://aatishkrishna.github.io/aatish-krishna-portfolio/)

A modern, responsive, cybersecurity portfolio website designed for **SOC Analyst L1**, **Cybersecurity Analyst**, and **Threat Detection** roles. Built with a bespoke cybersecurity aesthetic, featuring real-time telemetry simulations, canvas network node visualizations, interactive log pipelines, and a fluorescent green scroll progress indicator.

---

## 🛡️ Project Overview

This portfolio showcases hands-on competencies in Security Operations Center (SOC) workflows, SIEM log analysis, MITRE ATT&CK detection mapping, packet inspection, and web application security testing.

- **Candidate:** Aatish Krishna V.
- **Academic Degree:** B.Sc. in Cyber Forensics (Mahatma Gandhi University, 2026)
- **Primary Focus:** SOC Analyst L1, Splunk SIEM, Alert Triage, Incident Response, NIST 800-61

---

## ⚡ Core Features & Animations

- **Fluorescent Green Scroll Progress Bar:** Fixed top-of-viewport progress indicator (`#39FF14`) with a radiant neon glow effect and real-time scroll tracking across desktop, tablet, and mobile.
- **Interactive Cyber Canvas Engine:** Dynamic Canvas API background with glowing network topology nodes, interconnecting telemetry paths, traveling data stream pulses, and a sweeping digital radar scanline.
- **Hero Designation Typewriter:** Terminal-style typewriter cycling through key professional titles (*Cybersecurity Analyst*, *SOC Analyst L1*, *Cyber Forensics Graduate*) with accessible fallbacks.
- **Interactive SOC Pipeline Console:** Live visualization showing multi-source log ingestion (Apache, OpenSSH, Linux Auth), normalization, MITRE ATT&CK rule matches, sliding-window burst correlation, and L1 triage cases.
- **Interactive Screenshot Lightbox:** Modal viewer with zoom inspection for system architecture diagrams and SOC dashboard captures.
- **Scroll-Driven Reveals:** Performance-optimized Intersection Observer reveals with staggered card entrance transitions.

---

## 🛠️ Technologies & Stack

| Layer | Technologies |
|---|---|
| **Frontend Core** | Semantic HTML5, Modern CSS3 (Grid & Flexbox), Vanilla JavaScript (ES6+ Modules) |
| **Animation Systems** | HTML5 Canvas API, CSS Custom Properties, Keyframe Animations, Intersection Observer |
| **Design System** | Obsidian Palette (`#080B0A`), Console Slate (`#101713`), Fluorescent Green (`#39FF14`), Cyber Mint (`#00FF9C`) |
| **Hosting & CI/CD** | GitHub Pages with `.nojekyll` zero-build static deployment |
| **Security Domain** | Splunk (SIEM), Wireshark, MITRE ATT&CK, NIST 800-61, Linux CLI, OWASP Top 10 |

---

## 📸 Portfolio Showcase & Screenshots

### 1. AI-Powered SOC Log Analyzer (Flagship System)
Web-based SOC incident investigation platform processing raw Apache and OpenSSH telemetry, detecting 10 attack classes, generating Splunk queries, and exporting deterministic incident reports.

![SOC Dashboard Overview](./assets/images/projects/soc-dashboard.png)

### 2. Detection Alerts & Severity Classification
Real-time triage view with rule IDs mapped to MITRE ATT&CK tactics, source IP risk scoring, and evidence extraction.

![SOC Alert Triage](./assets/images/projects/soc-alerts.png)

### 3. Machine Learning Phishing Detection
Dual-engine deep learning application combining CNN screenshot analysis with Random Forest URL and image heuristics.

![Phishing Detection Preview](./assets/images/projects/faceted-cybersecurity-preview.svg)

---

## 📂 Repository Structure

```text
aatish-krishna-portfolio/
├── .nojekyll                  # Bypasses Jekyll for GitHub Pages static serving
├── .gitignore                 # Clean Git exclusions
├── index.html                 # Semantic HTML5 layout, SEO & Open Graph meta
├── README.md                  # Comprehensive documentation & showcase
└── assets/
    ├── css/
    │   ├── style.css          # Cybersecurity theme, CSS variables & typography
    │   └── animations.css     # Hover glows, keyframes & scroll reveal classes
    ├── js/
    │   ├── portfolio-data.js  # Editable single source of truth for portfolio data
    │   ├── cyber-canvas.js    # Canvas network node & data stream engine
    │   ├── telemetry-visual.js# Interactive SOC pipeline console widget
    │   ├── components.js      # XSS-safe DOM component builders
    │   └── main.js            # Typewriter, navigation, scroll progress & modals
    ├── images/
    │   ├── favicon.svg        # Custom AK shield monogram favicon
    │   ├── og-preview.png     # Open Graph banner for social sharing
    │   └── projects/          # High-resolution project captures and SVGs
    └── resume/
        └── Aatish_Krishna_V_SOC_Analyst_Resume.pdf
```

---

## 🚀 Local Development

To run locally without dependencies:

```powershell
# Option 1: Python HTTP server
python -m http.server 8080

# Option 2: Node.js (npx serve)
npx serve .
```

Open `http://localhost:8080` in your web browser.

---

## 🌐 Deployment to GitHub Pages

This repository is deployed directly to **GitHub Pages**:
- **Source:** Branch `main`, root directory `/`
- **URL:** [https://aatishkrishna.github.io/aatish-krishna-portfolio/](https://aatishkrishna.github.io/aatish-krishna-portfolio/)

---

## 📬 Contact & Links

- **LinkedIn:** [linkedin.com/in/aatish-krishna-965b53323](https://www.linkedin.com/in/aatish-krishna-965b53323)
- **GitHub:** [github.com/aatishkrishna](https://github.com/aatishkrishna)
- **Email:** [aatishkrishna.v@gmail.com](mailto:aatishkrishna.v@gmail.com)
