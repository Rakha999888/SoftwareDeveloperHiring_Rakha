# Califnco India - Water Purifier Enterprise OS & Admin Panel

A production-ready enterprise admin dashboard and management system designed for **Califnco India** (Water Purifier & Dispenser B2B/B2C Ecosystem), built as part of the Round 1 Software Developer assignment.

---

## 🌟 Key Features & Implementation

### 1. Admin Dashboard & Enterprise OS
- **Order & Transaction Management**: Real-time tracking of retail and B2B dealer orders with status updates (Processing, Pending Verification, Completed) and pricing in Indian Rupee (`₹`).
- **B2B Dealer Network & KYC**: Partner account verification, regional mapping, and approval toggle (Approved / Suspended).
- **Product Catalog & SKU Management**: Full inventory control supporting water purifiers, commercial RO systems, water dispensers, and replacement spare parts with retail & dealer-specific pricing.
- **Service Desk & Ticketing**: Maintenance ticket monitoring, priority tagging, and issue dispatch tracking.

### 2. Localization & Design Standards
- **Pure Indian / Hindi Terminology**: Strictly uses natural Hindi nomenclature across all UI components (e.g. `ऑर्डर और लेनदेन`, `डीलर सत्यापन`, `उत्पाद और एसकेयू`, `सर्विस टिकट`) without dual English parentheses or bracketed suffixes.
- **Compact Professional UI**: Built with Tailwind CSS, Lucide icons, solid professional pill badges (emerald primary, slate neutral), and clean typography optimized for high-density enterprise workflows.

### 3. AI Marketing Automation Pipeline
- **Automated Promotional Generator** (`califnco_ai_automation.py`): Automatically pulls product inventory data, formats marketing copy in Hindi/English, generates campaign hashtags, and prepares payloads for WhatsApp (WAHA) and Instagram broadcasts.

---

## 🛠️ Tech Stack & Free Tools Integration
- **Frontend & Routing**: React 18, Vite, Tailwind CSS, Lucide React Icons.
- **Database & Auth**: Firebase Auth + Firestore (Spark Plan — 100% free, no credit card required).
- **Push Alerts & FCM**: Firebase Cloud Messaging (FCM) for real-time order and inventory notifications.
- **Product Images**: Cloudinary (Free Tier - 25GB storage) & ImgBB API for water purifier & spare part catalog images.
- **Payments**: Razorpay Test Mode (`rzp_test_...`) — Zero KYC required for testing checkout flows.
- **Location & Mapping**: OpenStreetMap / Leaflet.js (Zero registration) & Geoapify Free Tier.
- **Notifications**: EmailJS (email alerts) & WhatsApp Gateway (WAHA / TextBee).
- **Process Management**: PM2 process manager running Vite production preview server (`califnco-admin` on port `4173`).

---

## 🚀 Quick Start & Deployment

### Local Development
```bash
cd admin-panel
npm install
npm run dev
```

### Production Build & PM2 Deployment
```bash
cd admin-panel
npm run build
pm2 start "npx vite preview --port 4173 --host 0.0.0.0" --name "califnco-admin"
```

---

## 📂 Project Structure
```text
/root/SoftwareDeveloperHiring-_Rakha/
├── admin-panel/
│   ├── src/
│   │   ├── App.jsx          # Main enterprise admin dashboard component
│   │   ├── main.jsx         # React root entry
│   │   └── index.css        # Tailwind CSS styles
│   ├── package.json         # Dependencies & scripts
│   └── vite.config.js       # Vite configuration
├── PRD_Califnco_Round1.md   # Product Requirements Document
├── califnco_ai_automation.py# AI marketing & WhatsApp automation pipeline
└── README.md                # Project documentation
