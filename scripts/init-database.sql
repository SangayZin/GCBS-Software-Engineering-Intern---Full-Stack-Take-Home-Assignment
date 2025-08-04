-- Initialize database tables
-- This script will be automatically executed by Prisma migrations

-- Create extension for UUID generation if needed
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- The actual table creation is handled by Prisma migrations
-- Run: npx prisma migrate dev --name init

-- Sample data can be inserted here if needed for testing
-- INSERT INTO "User" (id, email, name) VALUES 
--   ('sample-user-id', 'test@example.com', 'Test User');
