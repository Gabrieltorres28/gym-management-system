#!/bin/bash

echo "============================================"
echo " INSTALADOR - Sistema de Gestión Gimnasio"
echo "============================================"
echo ""

echo "[1/5] Instalando dependencias..."
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: No se pudieron instalar las dependencias"
    echo "Intenta manualmente: npm install"
    exit 1
fi

echo ""
echo "[2/5] Verificando archivo .env..."
if [ ! -f .env ]; then
    echo "ADVERTENCIA: No existe el archivo .env"
    echo "Copiando .env.example a .env..."
    cp .env.example .env
    echo ""
    echo "IMPORTANTE: Edita el archivo .env con tus credenciales de PostgreSQL"
    echo "nano .env  (o usa tu editor favorito)"
    echo ""
    read -p "Presiona Enter cuando hayas configurado .env..."
fi

echo ""
echo "[3/5] Generando cliente de Prisma..."
npx prisma generate
if [ $? -ne 0 ]; then
    echo "ERROR: No se pudo generar el cliente de Prisma"
    exit 1
fi

echo ""
echo "[4/5] Aplicando migraciones de base de datos..."
npx prisma migrate dev --name init
if [ $? -ne 0 ]; then
    echo "ERROR: No se pudieron aplicar las migraciones"
    echo "Verifica que PostgreSQL esté corriendo y las credenciales en .env sean correctas"
    exit 1
fi

echo ""
echo "[5/5] ¡Instalación completada!"
echo ""
echo "============================================"
echo " INSTALACIÓN EXITOSA"
echo "============================================"
echo ""
echo "Para iniciar el servidor ejecuta:"
echo "  npm run dev    (desarrollo)"
echo "  npm start      (producción)"
echo ""
echo "El sistema estará disponible en: http://localhost:3000"
echo ""
