#!/bin/bash

# Display welcome message
echo -e "\033[1;36m=====================================\033[0m"
echo -e "\033[1;33mWelcome back Mr Dark9T!!...\033[0m"
echo -e "\033[1;36m=====================================\033[0m"

# Starting build process message
echo -e "\033[1;36mStarting build process...\033[0m"
echo -e "\033[1;36m=====================================\033[0m"

# Run the build process
npm run build && {
    echo -e "\033[1;32m=====================================\033[0m"
    echo -e "\033[1;32mBuild process completed successfully!\033[0m"
    echo -e "\033[1;32m=====================================\033[0m"
} || {
    echo -e "\033[1;31m=====================================\033[0m"
    echo -e "\033[1;31mBuild process failed!\033[0m"
    echo -e "\033[1;31m=====================================\033[0m"
}
