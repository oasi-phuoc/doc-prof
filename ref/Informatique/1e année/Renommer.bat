@echo off
setlocal enabledelayedexpansion

REM --- Configuration
set "OLD=INF_WORD_EX"
set "NEW=INF_WORD_LOG1"

REM --- Mode test : 1 = affichage seulement, 0 = effectue les renommages
set "TEST=0"

echo ============================================================
echo Parcours et renommage des fichiers contenant "%OLD%"
echo Dossier de départ : %cd%
echo ============================================================

REM --- Parcours récursif de tous les fichiers contenant OLD
for /r %%F in (*%OLD%*) do (
    set "DIR=%%~dpF"
    set "NAME=%%~nF"
    set "EXT=%%~xF"
    set "NEWNAME=!NAME:%OLD%=%NEW%!!EXT!"

    echo ------------------------------------------------------------
    echo Fichier trouvé : "%%~fF"
    echo Nouveau nom   : "!DIR!!NEWNAME!"

    if "!TEST!"=="1" (
        echo [TEST] ren "%%~fF" "!NEWNAME!"
    ) else (
        pushd "%%~dpF"
        ren "%%~nF%%~xF" "!NEWNAME!"
        popd
    )
)

echo ============================================================
echo Fin du script.
pause
