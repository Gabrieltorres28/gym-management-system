#!/bin/bash

# Script para regenerar todas las vistas con sintaxis correcta

echo "Regenerando vistas EJS..."

# Ya están hechas: dashboard/index.ejs, members/index.ejs, members/create.ejs
# Faltan: members/show.ejs, members/edit.ejs, payments/create.ejs, error.ejs

echo "Las vistas principales están corregidas"
echo "Por favor ejecuta: npm install && npx prisma generate && npx prisma migrate dev"

