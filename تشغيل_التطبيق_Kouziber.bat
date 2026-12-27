@echo off
setlocal EnableExtensions EnableDelayedExpansion
chcp 65001 >nul
title Kouziber Pedagogical Math - Local Desktop Server (127.0.0.1)
cd /d "%~dp0"

echo ========================================================
echo   منصة الأستاذ إبراهيم قزيبر البيداغوجية للرياضيات
echo   التشغيل المحلي الآمن المتكامل (127.0.0.1:3000 + API)
echo ========================================================
echo.

set "CURRENT_COMMIT="
for /f "delims=" %%i in ('git rev-parse HEAD 2^>nul') do set "CURRENT_COMMIT=%%i"

set "BUILT_COMMIT="
if exist "dist\.build_commit" (
    set /p BUILT_COMMIT=<"dist\.build_commit"
)

set "NEEDS_BUILD=0"
if not exist "dist\index.html" set "NEEDS_BUILD=1"
if defined CURRENT_COMMIT (
    if /i not "!CURRENT_COMMIT!"=="!BUILT_COMMIT!" set "NEEDS_BUILD=1"
)

if "!NEEDS_BUILD!"=="1" (
    echo جاري بناء وتحديث حزمة الإنتاج المتطابقة مع آخر التزام...
    call npm.cmd run build
    if errorlevel 1 (
        echo [خطأ] تعذر إتمام بناء الواجهة. تحقق من السجل أعلاه.
        pause
        exit /b 1
    )
    if defined CURRENT_COMMIT (
        > "dist\.build_commit" echo(!CURRENT_COMMIT!
    )
)

set "NODE_ENV=production"
set "HOST=127.0.0.1"
set "PORT=3000"

echo جاري تشغيل الخادم المحلي المتكامل وفتح نافذة التطبيق على http://127.0.0.1:3000 ...
start "" cmd /c "timeout /t 2 >nul & start msedge --app=http://127.0.0.1:3000 --start-maximized 2>nul || start chrome --app=http://127.0.0.1:3000 --start-maximized 2>nul || start http://127.0.0.1:3000"
call npx.cmd tsx server.ts
