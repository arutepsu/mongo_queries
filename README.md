# MongoDB Queries (Datenbanken Übung)

This repository contains:
- a MongoDB **seed script**
- solution **queries (a–g)**
- **npm one-command run** using Docker (no local MongoDB install needed)

---

## 📦 Prerequisites

You need:
- **Docker** (running)
- **Node.js + npm**

No MongoDB installation on your host machine required.

---

## 📁 Project Structure

```
mongo-queries/
├── scripts/
│   ├── create_db.js      # inserts test data
│   └── run_queries.js    # runs queries a–g
├── package.json
└── README.md
```

---

## 🚀 Quick Start (One Command)

From the **project root**:

```powershell
npm run db:reset
npm run db:run
```

This will:
1. Remove any existing MongoDB container
2. Start MongoDB via Docker
3. Seed the database
4. Execute all queries (a–g)

---

## 📜 Available npm Scripts

| Script | Description |
|------|------------|
| `npm run mongo:start` | Start MongoDB container |
| `npm run mongo:rm` | Remove MongoDB container |
| `npm run db:create` | Insert test data |
| `npm run db:queries` | Run queries a–g |
| `npm run db:reset` | Fresh MongoDB setup |
| `npm run db:run` | Seed + run queries |

---

## 📊 Queries Implemented

| ID | Description |
|----|------------|
| a | Aufträge 2021 mit bestimmten Beschreibungen |
| b | Auftragsbeschreibungen aus 2021 |
| c | Kunden mit Auftrag ≥ 5000 € |
| d | Kunde zu Auftragsnummer 1222 |
| e | Gesamtkosten pro Kunde |
| f | Jahr mit höchstem Umsatz für Onlineshops |
| g | Umsatz pro Auftragstyp im Jahr 2021 |

---

## 🛠 Notes

- MongoDB runs fully inside Docker
- No local MongoDB tools required
- Designed for reproducible university exercises

---

## ✅ Tested On
- Windows 10 / 11
- Docker Desktop
- Node.js 18+

---

## 📌 License
ISC
