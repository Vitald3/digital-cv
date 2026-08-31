#!/bin/sh

# Push the schema to the database (creates tables if they don't exist)
npx prisma db push --accept-data-loss

# Seed the database
npx prisma db seed

# Start the application
npm run start:prod
