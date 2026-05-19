# 🎵 UNC — Una Necesidad Cuh

Dashboard personal de música estilo cyberpunk. Visualiza tu actividad de Apple Music vía Last.fm.

## Stack
- **Next.js 16** · TypeScript · TailwindCSS
- **SQLite** + Drizzle ORM
- **Last.fm API** (free)
- **Docker Compose**

---

## Deploy en Proxmox VE

### 1. Crear LXC o VM

En Proxmox crea un contenedor Ubuntu 22.04 con:
- 1 CPU, 512MB RAM mínimo (1GB recomendado)
- 4GB disco mínimo
- Red en bridge

### 2. Instalar Docker

```bash
curl -fsSL https://get.docker.com | sh
systemctl enable docker
systemctl start docker
```

### 3. Clonar el proyecto

```bash
git clone https://github.com/tu-usuario/unc-dashboard.git
cd unc-dashboard
```

O sube los archivos vía SCP:
```bash
scp -r ./apple-music-cc-phase0_1 root@IP_PROXMOX:/opt/unc
cd /opt/unc
```

### 4. Configurar variables de entorno

```bash
cp .env.example .env
nano .env
```

Llena:
```
LASTFM_API_KEY=tu_api_key
LASTFM_USERNAME=tu_username
AUTH_SECRET=$(openssl rand -base64 32)
AUTH_PASSWORD=tu_password
```

### 5. Build y deploy

```bash
docker compose up -d --build
```

El build tarda ~3 minutos la primera vez.

### 6. Verificar

```bash
docker compose ps
docker compose logs -f
```

Abre: **http://IP_PROXMOX:3000**

### 7. Sync inicial

Una vez dentro del dashboard, presiona **SYNC** para importar tu historial de Last.fm.

---

## Comandos útiles

```bash
# Ver logs
docker compose logs -f app

# Reiniciar
docker compose restart app

# Actualizar (después de cambios)
docker compose up -d --build

# Backup de la DB
docker cp unc-dashboard:/data/app.db ./backup-$(date +%Y%m%d).db

# Ver la DB
docker exec -it unc-dashboard sqlite3 /data/app.db ".tables"
```

## Acceso desde red local

El dashboard corre en el puerto 3000. Para acceder desde otros dispositivos en tu red:
```
http://IP_DE_TU_PROXMOX:3000
```

Para acceso externo considera usar **Nginx Proxy Manager** o **Cloudflare Tunnel**.

---

## Roadmap completado

- ✅ Now Playing en tiempo real
- ✅ Recent Tracks con album art
- ✅ Top Artists con filtros de período
- ✅ Top Tracks con ranking
- ✅ Heatmap de actividad anual
- ✅ Weekly chart
- ✅ Stats cards
- ✅ Auth / Login
- ✅ Docker + Proxmox deploy
