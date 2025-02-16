#!/bin/bash

# Starting message
echo -e "\033[1;33m=====================================\033[0m"
echo -e "\033[1;36mStarting full database migration process...\033[0m"
echo -e "\033[1;33m=====================================\033[0m"

# Step 1: Format Prisma schema
echo "Formatting Prisma schema..."
npx prisma format
if [ $? -ne 0 ]; then
    echo -e "\033[1;31mPrisma formatting failed!\033[0m"
    exit 1
fi
echo -e "\033[1;32mPrisma schema formatted successfully!\033[0m"

# Step 2: Run Prisma migration (apply migrations and generate Prisma Client)
echo "Running database migration..."
npx prisma migrate dev --name init
if [ $? -ne 0 ]; then
    echo -e "\033[1;31mDatabase migration failed!\033[0m"
    exit 1
fi
echo -e "\033[1;32mDatabase migration and Prisma Client generation completed successfully!\033[0m"

# Step 3: Seed the database
echo "Seeding the database..."
npm run seed
if [ $? -ne 0 ]; then
    echo -e "\033[1;31mDatabase seeding failed!\033[0m"
    exit 1
fi
echo -e "\033[1;32mDatabase seeding completed successfully!\033[0m"

# Optional: Open Prisma Studio
read -p "Do you want to open Prisma Studio? (y/n): " confirm
if [ "$confirm" == "y" ]; then
    npm run prisma:studio
fi

# Final message
echo -e "\033[1;33m=====================================\033[0m"
echo -e "\033[1;36mFull migration process completed successfully!\033[0m"
echo -e "\033[1;33m=====================================\033[0m"
