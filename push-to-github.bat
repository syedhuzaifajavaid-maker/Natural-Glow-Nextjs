@echo off
cd /d "%~dp0"

echo Initializing git repository...
git init
git branch -M main

echo Staging files...
git add .

echo Creating commit...
git commit -m "Natural Glow landing page"

echo Adding remote...
git remote remove origin 2>nul
git remote add origin https://github.com/syedhuzaifajavaid-maker/natural-glow-landing.git

echo Pushing to GitHub...
git push -u origin main

echo Done!
pause
