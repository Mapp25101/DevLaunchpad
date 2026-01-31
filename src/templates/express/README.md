# {{ projectName }}

REST API server vytvořený pomocí [muj-starter](https://github.com/muj-starter).

## 🚀 Rychlý start

```bash
# Instalace závislostí
npm install

# Spuštění v development módu (s hot-reload)
npm run dev

# Spuštění v production módu
npm start
```

## 📚 API Endpointy

| Metoda | Endpoint | Popis |
|--------|----------|-------|
| GET | `/health` | Health check |
| GET | `/api` | Informace o API |
| GET | `/api/items` | Seznam všech položek |
| GET | `/api/items/:id` | Detail položky |
| POST | `/api/items` | Vytvoření položky |
| PUT | `/api/items/:id` | Aktualizace položky |
| DELETE | `/api/items/:id` | Smazání položky |

## 🔧 Konfigurace

Zkopíruj `.env.example` do `.env` a uprav podle potřeby:

```bash
cp .env.example .env
```

## 🐳 Docker

```bash
# Build image
docker build -t {{ projectName }} .

# Spuštění kontejneru
docker run -p 3000:3000 {{ projectName }}
```

## 📁 Struktura projektu

```
{{ projectName }}/
├── src/
│   ├── index.js          # Vstupní bod aplikace
│   └── routes/
│       └── api.js        # API routes
├── .env.example          # Příklad konfigurace
├── .gitignore
├── Dockerfile
├── package.json
└── README.md
```

## 📝 Licence

MIT © {{ year }}
