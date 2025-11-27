# MEAN DevOps Assignment — Full Project (Sample)

This repository contains a **complete example MEAN** (MongoDB, Express, Angular-like frontend, Node.js) application prepared for DevOps assignment. It includes Dockerfiles, docker-compose, Nginx reverse proxy, GitHub Actions workflow, and README.

## What is included
- backend: Express + Mongoose CRUD API (`/api/items`)
- frontend: lightweight static JS frontend that calls `/api/*` (placed under `frontend/src`)
- Dockerfiles for frontend and backend
- docker-compose.yml (includes mongo, nginx)
- GitHub Actions workflow to build/push images and SSH-deploy to VM
- nginx default.conf that proxies `/api` to backend and serves frontend
- sample .env for backend

## How to run locally (quick)
1. Ensure Docker is installed.
2. From repo root: `docker compose up -d --build`
3. Visit `http://localhost` — frontend served by nginx, API proxied at `/api`.

## Notes
- Replace `YOUR_DOCKERHUB_USERNAME` in `docker-compose.yml` with your Docker Hub username.
- Set GitHub secrets: `DOCKERHUB_USERNAME`, `DOCKERHUB_TOKEN`, `VM_SSH_HOST`, `VM_SSH_USER`, `VM_SSH_KEY`, `VM_SSH_PORT`.
- The frontend here is a minimal, self-contained static app (no real Angular CLI build artifacts). It is provided to keep the repository lightweight and immediately runnable.
