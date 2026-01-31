# {{ projectName }}
# Express REST API

FROM node:20-alpine

# Vytvoření pracovního adresáře
WORKDIR /app

# Kopírování package files
COPY package*.json ./

# Instalace závislostí
RUN npm ci --only=production

# Kopírování zdrojového kódu
COPY . .

# Exponování portu
EXPOSE 3000

# Zdravotní kontrola
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --no-verbose --tries=1 --spider http://localhost:3000/health || exit 1

# Spuštění aplikace
CMD ["node", "src/index.js"]
