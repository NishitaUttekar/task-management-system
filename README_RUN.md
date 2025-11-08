Quick run guide — start the project (Postgres + backend + frontend)

Summary
- This repository requires PostgreSQL running and accessible at the credentials defined in `backend/.env`.
- There is a `docker-compose.yml` included to run Postgres (and pgAdmin) if you prefer Docker.

Options (choose one)

A) Docker (recommended)
1. Install Docker Desktop for Windows: https://www.docker.com/products/docker-desktop
2. Open PowerShell and run (from project root):

```powershell
cd C:\Users\Kavya\Desktop\internpro
docker compose up -d
```

3. Verify containers are running:

```powershell
docker ps
```

4. (Optional) Check tables in DB:

```powershell
docker exec -i internpro-postgres psql -U postgres -d task_management -c "\dt"
```

5. Start backend and frontend (or use `run-project.ps1`):

```powershell
# backend
cd backend
npm start

# frontend (in another shell)
cd frontend
npm start
```

B) Native PostgreSQL
1. Install PostgreSQL from https://www.postgresql.org/download/windows/ (set postgres password to match `backend/.env`, default in repo is `password`).
2. Ensure `psql` is in your PATH. Then run:

```powershell
psql -U postgres -c "CREATE DATABASE task_management;"
psql -U postgres -d task_management -f "C:\Users\Kavya\Desktop\internpro\backend\src\config\schema.sql"
psql -U postgres -d task_management -c "\dt"
```

3. Start backend and frontend:

```powershell
cd backend
npm start

cd frontend
npm start
```

C) Quick DB test

From project root run the following to verify Node can connect to the DB configured in `backend/.env`:

```powershell
cd backend
node -e "const {Pool}=require('pg'); const pool=new Pool({user:'postgres', password:'password', host:'localhost', port:5432, database:'task_management'}); pool.query('SELECT 1').then(()=>{console.log('DB_OK'); process.exit(0)}).catch(e=>{console.error(e); process.exit(1)});"
```

Notes and troubleshooting
- If you see "DB OK" or "DB_OK" the backend should start fine. If not, fix Postgres (service not running, wrong credentials, or firewall blocking).
- If you use Docker and the schema file didn't apply (e.g., persistent volume existed), bring the stack down, remove the `postgres-data` volume, and bring it up again:

```powershell
docker compose down
docker volume rm internpro_postgres-data
docker compose up -d
```

- Backend now waits for DB connectivity before listening for HTTP requests and will print a clear error if the DB isn't reachable.

If you'd like, I can walk you through installing Docker Desktop step-by-step or provide commands to install PostgreSQL via `winget` or `choco`.
