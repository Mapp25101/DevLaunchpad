# {{ projectName }}
# Statický web

FROM nginx:alpine

# Kopírování souborů do nginx
COPY . /usr/share/nginx/html/

# Exponování portu
EXPOSE 80

# Nginx běží v popředí
CMD ["nginx", "-g", "daemon off;"]
