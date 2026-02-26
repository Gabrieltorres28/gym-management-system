-- Script de datos de prueba para el Sistema de Gestión de Gimnasio
-- Este archivo es OPCIONAL y solo debe usarse en desarrollo/testing

-- IMPORTANTE: Este script asume que ya ejecutaste las migraciones de Prisma
-- Para ejecutarlo: psql -U usuario -d gym_db -f seed.sql

-- Limpiar datos existentes (¡CUIDADO en producción!)
-- TRUNCATE TABLE "payments" CASCADE;
-- TRUNCATE TABLE "members" CASCADE;

-- Insertar socios de ejemplo
INSERT INTO "members" (id, "fullName", dni, phone, email, "membershipType", "startDate", "endDate", status, "createdAt")
VALUES
  (gen_random_uuid(), 'Juan Pérez', '12345678', '11 2345-6789', 'juan.perez@email.com', 'Mensual', NOW() - INTERVAL '20 days', NOW() + INTERVAL '10 days', 'ACTIVE', NOW() - INTERVAL '20 days'),
  (gen_random_uuid(), 'María González', '23456789', '11 3456-7890', 'maria.gonzalez@email.com', 'Trimestral', NOW() - INTERVAL '50 days', NOW() - INTERVAL '20 days', 'EXPIRED', NOW() - INTERVAL '50 days'),
  (gen_random_uuid(), 'Carlos Rodríguez', '34567890', '11 4567-8901', 'carlos.rodriguez@email.com', 'Mensual', NOW() - INTERVAL '15 days', NOW() + INTERVAL '15 days', 'ACTIVE', NOW() - INTERVAL '15 days'),
  (gen_random_uuid(), 'Ana Martínez', '45678901', '11 5678-9012', NULL, 'Semestral', NOW() - INTERVAL '5 days', NOW() + INTERVAL '25 days', 'ACTIVE', NOW() - INTERVAL '5 days'),
  (gen_random_uuid(), 'Luis Fernández', '56789012', '11 6789-0123', 'luis.fernandez@email.com', 'Mensual', NOW() - INTERVAL '40 days', NOW() - INTERVAL '10 days', 'EXPIRED', NOW() - INTERVAL '40 days'),
  (gen_random_uuid(), 'Laura Sánchez', '67890123', '11 7890-1234', 'laura.sanchez@email.com', 'Anual', NOW() - INTERVAL '10 days', NOW() + INTERVAL '20 days', 'ACTIVE', NOW() - INTERVAL '10 days'),
  (gen_random_uuid(), 'Diego López', '78901234', '11 8901-2345', NULL, 'Mensual', NOW() - INTERVAL '35 days', NOW() - INTERVAL '5 days', 'EXPIRED', NOW() - INTERVAL '35 days'),
  (gen_random_uuid(), 'Sofía Ramírez', '89012345', '11 9012-3456', 'sofia.ramirez@email.com', 'Mensual', NOW() - INTERVAL '8 days', NOW() + INTERVAL '22 days', 'ACTIVE', NOW() - INTERVAL '8 days');

-- Insertar algunos pagos de ejemplo
-- Nota: Deberás ajustar los UUIDs manualmente o usar un script más complejo

-- Este script es solo un ejemplo. En producción:
-- 1. NO ejecutes TRUNCATE
-- 2. Ajusta los datos según tu necesidad
-- 3. Usa Prisma para seed en lugar de SQL directo

-- Para seed con Prisma, considera crear un archivo prisma/seed.js
