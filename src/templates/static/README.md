# {{ projectName }}

Statický web vytvořený pomocí [muj-starter](https://github.com/muj-starter).

## 🚀 Rychlý start

Stačí otevřít `index.html` v prohlížeči nebo použít lokální server:

```bash
# Pomocí npx (bez instalace)
npx serve

# Nebo pomocí Python
python -m http.server 8000

# Nebo pomocí PHP
php -S localhost:8000
```

## 📁 Struktura projektu

```
{{ projectName }}/
├── index.html          # Hlavní HTML soubor
├── css/
│   └── style.css       # Styly
├── js/
│   └── main.js         # JavaScript
├── .gitignore
├── Dockerfile
└── README.md
```

## 🎨 Vlastnosti

- ✅ Responzivní design
- ✅ CSS proměnné pro snadnou úpravu
- ✅ Smooth scroll navigace
- ✅ Kontaktní formulář
- ✅ Moderní animace
- ✅ Docker ready

## 🐳 Docker

```bash
# Build image
docker build -t {{ projectName }} .

# Spuštění kontejneru
docker run -p 8080:80 {{ projectName }}
```

Poté otevři http://localhost:8080

## 📝 Licence

MIT © {{ year }}
