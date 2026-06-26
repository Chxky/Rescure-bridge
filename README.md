# 🌍 RescueBridge

**RescueBridge** is a state-of-the-art Early Disaster Warning and Relief Management System designed specifically for the SADC region. It bridges the gap between the Government, Ground Officers, Citizens, and International Donors.

**Licensed under:** Pardon Mahara Nextlytech  
**Contact:** +27 60 670 3346

---

## 🚀 The Ecosystem

The RescueBridge platform consists of four inter-connected platforms:

### 1. Department of Civil Protection (Admin) Dashboard
A high-performance React web application for the central government.
*   **Live Damage Maps:** View geo-tagged disaster reports in real-time.
*   **Evacuation Tracking:** Monitor the capacity and status of regional evacuation centers.
*   **Early Warnings:** Dispatch extreme weather alerts directly to citizens' phones.

### 2. Donor Relief Portal
A specialized transparency portal for international NGOs and foreign aid.
*   **Immutable Tracking:** Track aid packages from dispatch to delivery.
*   **Damage Summaries:** View aggregated, verified data on destroyed infrastructure to allocate funds accurately.
*   **Compliance Reports:** Export 1-click PDF briefings to ensure 100% financial transparency.

### 3. Field Officer App (Flutter Mobile)
A secure, offline-first application for ground teams and rescue workers.
*   **Offline Support:** Officers can record damage and scan aid packages without internet, syncing seamlessly when connectivity returns.
*   **Evacuation Protocol:** Official digital checklist for evacuating wards.

### 4. Citizen App (Flutter Mobile)
A lightweight, accessible app for the general public.
*   **Emergency Guidelines:** Step-by-step survival protocols for floods, cyclones, and droughts.
*   **Damage Reporting:** Upload photos and GPS coordinates of destroyed roads, bridges, and homes directly to the DCP queue.

---

## 🛠️ Technology Stack
*   **Web Dashboards:** React.js, Vite, Ant Design (AntD), Recharts, Leaflet.
*   **Mobile Apps:** Flutter, Provider (State Management), Offline Caching.
*   **Backend Interface:** Firebase Auth, Cloud Firestore (Configured for future Live Sync).

## 🏃‍♂️ How to Run Locally

### Web Dashboards
```bash
# Terminal 1: Admin DCP Dashboard
cd dashboards/admin_dcp
npm install
npm run dev -- --port 3000

# Terminal 2: Donor Relief Portal
cd dashboards/donor
npm install
npm run dev -- --port 3001
```

### Mobile Apps (Web Server Mode)
```bash
# Terminal 3: Citizen App
cd apps/citizen_app
flutter run -d web-server --web-port 3002 --release

# Terminal 4: Field Officer App
cd apps/field_officer_app
flutter run -d web-server --web-port 3003 --release
```

---

## 📈 Future Roadmap (National Scale)
See `SADC_PITCH_DECK.md` for the complete business proposal, regional impact data, and budget required to scale this prototype to a fully-fledged national enterprise deployment.
