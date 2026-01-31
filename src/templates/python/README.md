# {{ projectName }}

Python projekt vytvořený pomocí [muj-starter](https://github.com/muj-starter).

## 🚀 Rychlý start

### Vytvoření virtuálního prostředí

```bash
# Vytvoření venv
python -m venv venv

# Aktivace (macOS/Linux)
source venv/bin/activate

# Aktivace (Windows)
venv\Scripts\activate
```

### Instalace závislostí

```bash
pip install -r requirements.txt
```

### Spuštění

```bash
python main.py
```

## 📁 Struktura projektu

```
{{ projectName }}/
├── main.py              # Hlavní skript
├── requirements.txt     # Závislosti
├── .gitignore
├── Dockerfile
└── README.md
```

## 🔧 Vývoj

### Přidání závislostí

```bash
# Instalace nového balíčku
pip install nazev-balicku

# Aktualizace requirements.txt
pip freeze > requirements.txt
```

### Spuštění testů

```bash
# Instalace pytest
pip install pytest

# Spuštění testů
pytest
```

## 🐳 Docker

```bash
# Build image
docker build -t {{ projectName }} .

# Spuštění kontejneru
docker run {{ projectName }}
```

## 📝 Licence

MIT © {{ year }}
