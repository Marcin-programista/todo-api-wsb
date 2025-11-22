# TODO API - Menadżer Zadań

**Autor:** [Twoje Imię]  
**Grupa:** [Numer grupy]  
**Data:** [Data]

## Opis projektu

REST API dla menadżera zadań (TODO list) zapisujące dane do pliku `tasks.json`.  
Projekt przygotowany zgodnie z wymaganiami z dokumentu zadania:

- GET `/health`
- GET `/tasks`
- POST `/tasks`
- PUT `/tasks/:id`

Dodatkowo projekt zawiera prosty frontend (HTML/CSS/JS) oraz skrypt testowy `api-tests.cmd` z przykładowymi wywołaniami `curl` (Windows).

## Technologie

- Node.js 18+
- Express.js
- JSON (przechowywanie danych)
- HTML, CSS, JS (frontend)

---

## Instalacja i uruchomienie

### 1. Pobierz projekt

Rozpakuj folder z projektem i przejdź w terminalu do katalogu:

```bash
cd todo-api-wsb
```

### 2. Zainstaluj zależności

```bash
npm install
```

### 3. Uruchom backend

```bash
npm start
```

Domyślnie serwer działa pod adresem:

> http://localhost:3000

### 4. Frontend

Po uruchomieniu backendu, frontend jest serwowany automatycznie z katalogu `public/`.

Otwórz w przeglądarce:

> http://localhost:3000/

Zobaczysz prosty interfejs listy zadań, który komunikuje się z tym API.

---

## Endpointy API

### 1. GET /health

Sprawdza status API.

#### Przykład (curl):

```bash
curl http://localhost:3000/health
```

#### Przykładowa odpowiedź:

```json
{
  "status": "OK",
  "timestamp": "2024-11-15T10:30:00.000Z"
}
```

---

### 2. GET /tasks

Zwraca listę wszystkich zadań z pliku `tasks.json`.

```bash
curl http://localhost:3000/tasks
```

- Gdy są zadania – zwraca tablicę obiektów.
- Gdy plik jest pusty/nie istnieje – zwraca `[]` i automatycznie tworzy plik.

---

### 3. POST /tasks

Dodaje nowe zadanie i zapisuje do pliku.

#### Request body (JSON):

```json
{
  "title": "Nowe zadanie",
  "description": "Opis zadania"
}
```

#### Przykład (curl):

```bash
curl -X POST http://localhost:3000/tasks ^
  -H "Content-Type: application/json" ^
  -d "{"title":"Nowe zadanie","description":"Opis zadania"}"
```

#### Zasady:

- `id` – automatycznie generowane (kolejny numer całkowity),
- `completed` – domyślnie `false`,
- `createdAt` – automatyczny timestamp (ISO 8601),
- dane są zapisywane do `tasks.json`.

---

### 4. PUT /tasks/:id

Modyfikuje istniejące zadanie (aktualizacja tytułu, opisu, completed).

#### Request body (przykład):

```json
{
  "title": "Zaktualizowany tytuł",
  "description": "Nowy opis",
  "completed": true
}
```

#### Przykład (curl):

```bash
curl -X PUT http://localhost:3000/tasks/1 ^
  -H "Content-Type: application/json" ^
  -d "{"title":"Zaktualizowany tytuł","description":"Nowy opis","completed":true}"
```

#### Odpowiedź (200 OK):

```json
{
  "id": 1,
  "title": "Zaktualizowany tytuł",
  "description": "Nowy opis",
  "completed": true,
  "createdAt": "2024-11-15T10:00:00.000Z",
  "updatedAt": "2024-11-15T13:00:00.000Z"
}
```

Jeśli zadanie nie istnieje → `404`:

```json
{
  "error": "Task not found",
  "id": 999
}
```

---

## Testy curl (Windows) – `api-tests.cmd`

W katalogu projektu znajduje się plik:

- `api-tests.cmd` – prosty skrypt wsadowy z kolejnymi wywołaniami `curl`.

### Uruchomienie:

1. Upewnij się, że serwer działa (`npm start`).
2. W tym samym katalogu kliknij dwa razy `api-tests.cmd`  
   lub w terminalu:

```bash
api-tests.cmd
```

Po każdym teście pojawi się pauza – wciśnij `ENTER`, aby przejść dalej.

---

## Struktura projektu

```text
todo-api-wsb/
├── server.js         # Główny plik serwera (Express)
├── tasks.json        # Plik z danymi (JSON)
├── package.json      # Konfiguracja npm
├── api-tests.cmd     # Testy curl dla Windows
├── .gitignore
├── README.md
└── public/           # Frontend
    ├── index.html
    ├── style.css
    └── app.js
```

## Napotkane problemy i rozwiązania

*(Miejsce na Twoje notatki do oddania zadania – uzupełnij samodzielnie)*

