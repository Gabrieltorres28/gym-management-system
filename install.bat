@echo off
echo ============================================
echo  INSTALADOR - Sistema de Gestion Gimnasio
echo ============================================
echo.

echo [1/5] Instalando dependencias...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: No se pudieron instalar las dependencias
    echo Intenta manualmente: npm install
    pause
    exit /b 1
)

echo.
echo [2/5] Verificando archivo .env...
if not exist .env (
    echo ADVERTENCIA: No existe el archivo .env
    echo Copiando .env.example a .env...
    copy .env.example .env
    echo.
    echo IMPORTANTE: Edita el archivo .env con tus credenciales de PostgreSQL
    echo Presiona cualquier tecla cuando hayas configurado .env...
    pause
)

echo.
echo [3/5] Generando cliente de Prisma...
call npx prisma generate
if %errorlevel% neq 0 (
    echo ERROR: No se pudo generar el cliente de Prisma
    pause
    exit /b 1
)

echo.
echo [4/5] Aplicando migraciones de base de datos...
call npx prisma migrate dev --name init
if %errorlevel% neq 0 (
    echo ERROR: No se pudieron aplicar las migraciones
    echo Verifica que PostgreSQL este corriendo y las credenciales en .env sean correctas
    pause
    exit /b 1
)

echo.
echo [5/5] Instalacion completada!
echo.
echo ============================================
echo  INSTALACION EXITOSA
echo ============================================
echo.
echo Para iniciar el servidor ejecuta:
echo   npm run dev    (desarrollo)
echo   npm start      (produccion)
echo.
echo El sistema estara disponible en: http://localhost:3000
echo.
pause
