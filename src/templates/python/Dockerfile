# {{ projectName }}
# Python skript

FROM python:3.12-slim

# Nastavení pracovního adresáře
WORKDIR /app

# Kopírování requirements
COPY requirements.txt .

# Instalace závislostí
RUN pip install --no-cache-dir -r requirements.txt

# Kopírování zdrojového kódu
COPY . .

# Spuštění aplikace
CMD ["python", "main.py"]
