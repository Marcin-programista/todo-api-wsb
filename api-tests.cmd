@echo off
set API=http://localhost:3000

echo ------------------------------------
echo TEST 1: GET /health
echo ------------------------------------
curl %API%/health
echo.
pause

echo ------------------------------------
echo TEST 2: GET /tasks (pusta lista lub aktualne dane)
echo ------------------------------------
curl %API%/tasks
echo.
pause

echo ------------------------------------
echo TEST 3: POST /tasks (poprawne zadanie)
echo ------------------------------------
curl -X POST %API%/tasks ^
  -H "Content-Type: application/json" ^
  -d "{\"title\":\"Zadanie testowe 1\",\"description\":\"Opis testowy\"}"
echo.
pause

echo ------------------------------------
echo TEST 4: POST /tasks (blad 400 - brak tytulu)
echo ------------------------------------
curl -X POST %API%/tasks ^
  -H "Content-Type: application/json" ^
  -d "{\"description\":\"Brak tytulu\"}"
echo.
pause

echo ------------------------------------
echo TEST 5: GET /tasks (czy pojawilo sie zadanie?)
echo ------------------------------------
curl %API%/tasks
echo.
pause

echo ------------------------------------
echo TEST 6: PUT /tasks/1 (aktualizacja zadania)
echo ------------------------------------
curl -X PUT %API%/tasks/1 ^
  -H "Content-Type: application/json" ^
  -d "{\"completed\":true,\"title\":\"Zaktualizowane zadanie\"}"
echo.
pause

echo ------------------------------------
echo TEST 7: PUT /tasks/999 (blad 404 - nie istnieje)
echo ------------------------------------
curl -X PUT %API%/tasks/999 ^
  -H "Content-Type: application/json" ^
  -d "{\"title\":\"xx\"}"
echo.
pause

echo ------------------------------------
echo TESTY ZAKONCZONE
echo ------------------------------------
pause
