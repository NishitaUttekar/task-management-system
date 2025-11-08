# Helper script to bring up DB (via Docker if available) and start backend/frontend in new PowerShell windows.
# Run this script from project root (PowerShell). It will:
# 1. If Docker is installed, run `docker compose up -d` to start Postgres+pgAdmin using the provided docker-compose.yml.
# 2. If Docker isn't present, it will check for psql and prompt you to install Postgres.
# 3. Start backend and frontend in new PowerShell windows so logs are visible.

$root = Split-Path -Parent $MyInvocation.MyCommand.Definition
Write-Host "Project root: $root"

function Run-IfDocker {
    try {
        docker --version > $null 2>&1
        return $true
    } catch {
        return $false
    }
}

if (Run-IfDocker) {
    Write-Host "Docker detected. Bringing up containers..."
    cd $root
    docker compose up -d
    Write-Host "Docker compose started. Waiting 5 seconds for DB to initialize..."
    Start-Sleep -Seconds 5
} else {
    Write-Host "Docker not found. Please install Docker Desktop or install PostgreSQL natively."
    Write-Host "If you want to install PostgreSQL natively, visit: https://www.postgresql.org/download/windows/"
    Write-Host "Press Enter to continue (you can still start backend if you have a DB already running), or Ctrl+C to abort."
    Read-Host | Out-Null
}

# Quick Node DB connectivity test
Write-Host "Testing DB connectivity from Node..."
cd "$root\backend"
$test = node -e "const {Pool}=require('pg'); const pool=new Pool({user:process.env.DB_USER||'postgres', password:process.env.DB_PASSWORD||'password', host:process.env.DB_HOST||'localhost', port:process.env.DB_PORT||5432, database:process.env.DB_NAME||'task_management'}); pool.query('SELECT 1').then(()=>{console.log('DB_OK'); process.exit(0)}).catch(e=>{console.error('DB_ERR', e.message); process.exit(1)});"
if ($LASTEXITCODE -ne 0) {
    Write-Host "Database connectivity test failed. Please ensure Postgres is running and .env is configured correctly."
    Write-Host "You can still open the frontend, but backend won't work until DB is available."
} else {
    Write-Host "Database is reachable. Starting backend and frontend in new windows..."

    # Start backend
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\\backend'; npm start"

    # Start frontend
    Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$root\\frontend'; npm start"
}
