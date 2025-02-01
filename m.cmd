@echo off
powershell -command "Write-Host '=====================================' -ForegroundColor Yellow"
powershell -command "Write-Host 'Starting full database migration process...' -ForegroundColor Cyan"
powershell -command "Write-Host '=====================================' -ForegroundColor Yellow"

REM Step 1: Format Prisma schema
echo Formatting Prisma schema...
call npx prisma format
IF %ERRORLEVEL% NEQ 0 (
    powershell -command "Write-Host 'Prisma formatting failed!' -ForegroundColor Red"
    exit /b 1
)
powershell -command "Write-Host 'Prisma schema formatted successfully!' -ForegroundColor Green"

REM Step 2: Run Prisma migration (apply migrations and generate Prisma Client)
echo Running database migration...
call npx prisma migrate dev --name init
IF %ERRORLEVEL% NEQ 0 (
    powershell -command "Write-Host 'Database migration failed!' -ForegroundColor Red"
    exit /b 1
)
powershell -command "Write-Host 'Database migration and Prisma Client generation completed successfully!' -ForegroundColor Green"

REM Step 3: Seed the database
echo Seeding the database...
call npm run seed
IF %ERRORLEVEL% NEQ 0 (
    powershell -command "Write-Host 'Database seeding failed!' -ForegroundColor Red"
    exit /b 1
)
powershell -command "Write-Host 'Database seeding completed successfully!' -ForegroundColor Green"

REM Optional: Open Prisma Studio
powershell -command "$confirm = Read-Host 'Do you want to open Prisma Studio? (y/n)'; if ($confirm -eq 'y') { Start-Process cmd -ArgumentList '/c npm run prisma:studio' }"

powershell -command "Write-Host '=====================================' -ForegroundColor Yellow"
powershell -command "Write-Host 'Full migration process completed successfully!' -ForegroundColor Cyan"
powershell -command "Write-Host '=====================================' -ForegroundColor Yellow"