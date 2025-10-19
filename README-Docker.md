Docker quickstart for lx-toolkit

Prerequisites
- Docker Desktop installed and running (Windows/macOS) or Docker Engine on Linux
- pnpm installed locally (only if you need to build locally outside Docker)
- Optional: .env.production with required environment variables

Check Docker is running

Run in your terminal:

```bash
docker version
```

If Docker is running you'll see Client and Server info. If you get a pipe/socket error on Windows, start Docker Desktop.

Build the Docker image

```bash
docker build -t lx-toolkit .
```

Run with docker run

```bash
docker run -d --name lx-toolkit -p 3000:3000 --env-file .env.production lx-toolkit
```

Or run with docker-compose

```bash
docker compose up --build
```

Check logs and health

```bash
docker logs -f lx-toolkit
docker ps
```

If Docker Desktop on Windows cannot connect to the named pipe (error about dockerDesktopLinuxEngine), make sure Docker Desktop is started. If using WSL2, ensure the WSL2 backend is enabled in Docker Desktop settings.

Proxmox note
- For Proxmox, build the image and push to a registry or save as a tarball and load on the Proxmox host.

Troubleshooting
- "open //./pipe/dockerDesktopLinuxEngine: The system cannot find the file specified": Start Docker Desktop.
- Permission errors when binding ports: try different ports or run as administrator.

