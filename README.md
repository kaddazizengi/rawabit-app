# 🇩🇿 Rawabit (روابط) — Algerian Academic & Competency Graph Platform

> **Rawabit** is a modern, high-performance web platform designed to bridge Algerian university alumni, researchers, and engineers with national industry champions and global research frontiers.

---

## 📸 Interface Preview

![Rawabit Dashboard UI](assets/rawabit-ui-preview.jpg)

---

## 🌟 Key Highlights

- 🗺️ **Interactive GIS Map:** Real-time spatial topology of Algerian university poles, research labs, and industrial bases (Leaflet.js + CartoDB Dark).
- 👥 **Competency Directory:** 10 detailed Algerian profiles (Dr. Seif Eddine Bouziane, Amina Mansouri, Yacine Belkacem, Lina Chaouche, Karim Haddad, Meriem Benali, Farouk Meziani, and more).
- 🏛️ **University Network:** Coverage of USTHB, ESI Algiers, ENSIA, Badji Mokhtar Annaba, Constantine 1 & 2, USTO-MB, Oran 1, Tlemcen, and Ouargla.
- ⚡ **Tailwind CSS + Pure JS:** Ultra-fast, zero-build dependency single-page application with responsive dark aesthetic.
- 🧠 **Vector RAG Simulator:** Semantic discovery model simulating 384-dimensional embeddings generated from `multilingual-e5-small`.
- 📊 **Analytics Dashboard:** Chart.js integration for real-time skills distribution and geographic wilaya density.

---

## 🗺️ GeoJSON & Spatial Dataset

Interactive spatial nodes are stored in `data/institutions_geo.json`, containing coordinates, wilaya codes, and research domains matching the `university` and `wilaya` database tables.

---

## 🏗️ Architecture & Database Mapping

Rawabit directly corresponds to the 9-table relational database schema:
1. `wilaya` (Algeria 58 wilayas with PostGIS geometries)
2. `specialty` (Academic and STEM specializations)
3. `university` (Institutions with geo coordinates)
4. `company` (Sonatrach, Groupement Berkine, Yassir, DataLab, SLB, etc.)
5. `person` (Competency profiles with UUID primary keys)
6. `academic_career` (Degrees, PFE thesis titles)
7. `professional_career` (Job roles and industry achievements)
8. `sources` (Verification records with reliability scoring)
9. `ai_chunks` (384-d float vector embeddings for RAG)

---

## 🚀 Quickstart

Open `index.html` in any modern web browser, or serve it locally:

```bash
# Start a local static server
python -m http.server 8080
```

Then navigate to: **`http://localhost:8080`**

---

## 👨‍💻 Author & Repository
- **GitHub Repository:** [kaddazizengi/rawabit-app](https://github.com/kaddazizengi/rawabit-app)
- Built with ❤️ for the Algerian Engineering and Academic Community.
