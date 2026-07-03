#!/bin/bash

# --- Color Definitions ---
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0;3m' # No Color
BOLD='\033[1m'

echo -e "${BLUE}${BOLD}====================================================${NC}"
echo -e "${BLUE}${BOLD}      CareerPilot AI - GitHub Migration Assistant    ${NC}"
echo -e "${BLUE}${BOLD}====================================================${NC}"
echo -e ""

# 1. Check if git is installed
if ! command -v git &> /dev/null; then
    echo -e "${RED}[ERROR] Git is not installed on this machine.${NC}"
    echo -e "Please install Git from https://git-scm.com and try again."
    exit 1
fi

# 2. Check if already inside a git repo
if [ -d ".git" ]; then
    echo -e "${YELLOW}[INFO] Git repository is already initialized.${NC}"
else
    echo -e "${GREEN}[1/4] Initializing local Git repository...${NC}"
    git init -b main
    if [ $? -ne 0 ]; then
        # Fallback if git version doesn't support -b
        git init
        git checkout -b main
    fi
fi

# 3. Add files to staging
echo -e "${GREEN}[2/4] Staging files...${NC}"
git add .

# 4. Create initial commit
echo -e "${GREEN}[3/4] Creating initial commit...${NC}"
git commit -m "Initial commit: CareerPilot AI multi-agent workspace"

echo -e ""
echo -e "${YELLOW}[!] IMPORTANT REQUIRED STEP:${NC}"
echo -e "Please ensure you have created an empty repository on GitHub named 'CareerPilot-AI'."
echo -e "If you haven't yet, go here: ${BOLD}https://github.com/new${NC}"
echo -e ""

# Prompt for the repository link
echo -e "Enter your GitHub Username (default is 'MVM1011'): "
read username
if [ -z "$username" ]; then
    username="MVM1011"
fi

REPO_URL="https://github.com/${username}/CareerPilot-AI.git"

# Set remote origin
echo -e "${GREEN}[4/4] Linking local repository to GitHub...${NC}"
# Check if origin already exists, if so, update or remove it
if git remote | grep -q "origin"; then
    git remote remove origin
fi
git remote add origin "$REPO_URL"

echo -e ""
echo -e "${GREEN}====================================================${NC}"
echo -e "${GREEN}${BOLD}🎉 SUCCESS! Your local workspace is fully configured!${NC}"
echo -e "${GREEN}====================================================${NC}"
echo -e ""
echo -e "To push your CareerPilot AI code to your GitHub, copy and run:"
echo -e ""
echo -e "    ${BOLD}git push -u origin main${NC}"
echo -e ""
echo -e "If you receive an authentication prompt, use your ${BOLD}GitHub Personal Access Token (PAT)${NC}."
echo -e "To generate a PAT, visit: ${BLUE}https://github.com/settings/tokens${NC}"
echo -e ""
