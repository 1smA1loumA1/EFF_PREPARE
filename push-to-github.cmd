@echo off
echo ========================================
echo   EFF Exam Prep - Push to GitHub
echo ========================================
echo.

echo Step 1: Create a repository on GitHub
echo ----------------------------------------
echo 1. Go to https://github.com/new
echo 2. Repository name: eff-exam-prep
echo 3. Description: EFF Full Stack Exam Preparation Platform - 20-Day Study Plan
echo 4. Choose Public or Private
echo 5. DO NOT check "Initialize with README"
echo 6. Click "Create repository"
echo.
echo Step 2: Copy your repository URL
echo ----------------------------------------
echo It will look like:
echo https://github.com/YOUR-USERNAME/eff-exam-prep.git
echo.

set /p REPO_URL="Paste your GitHub repository URL here: "

if "%REPO_URL%"=="" (
    echo ERROR: No URL provided!
    pause
    exit /b 1
)

echo.
echo Adding remote repository...
git remote add origin %REPO_URL%

if errorlevel 1 (
    echo.
    echo Remote already exists! Updating URL...
    git remote set-url origin %REPO_URL%
)

echo.
echo Pushing to GitHub...
git push -u origin main

if errorlevel 1 (
    echo.
    echo ========================================
    echo   Push failed! Common solutions:
    echo ========================================
    echo 1. Authentication error?
    echo    - Use Personal Access Token instead of password
    echo    - Generate at: https://github.com/settings/tokens
    echo.
    echo 2. Permission denied?
    echo    - Check repository exists
    echo    - Check you have write access
    echo.
    echo 3. Already pushed?
    echo    - Repository might already have these commits
    echo.
    pause
    exit /b 1
)

echo.
echo ========================================
echo   SUCCESS! Your project is on GitHub!
echo ========================================
echo.
echo View your repository at:
echo %REPO_URL:.git=%
echo.
echo Next time, just use: git push
echo.
pause
