@echo off
setlocal
pushd "%~dp0" || exit /b 1
python -m mkdocs serve --strict --open
if errorlevel 1 (
    echo See README.md for local setup.
    pause
    popd
    exit /b 1
)
popd
