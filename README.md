# TaskManager

A RESTful Task Management API developed using **Python, FastAPI, SQLAlchemy, and SQLite**.

The project demonstrates backend application development, REST API design, database integration, and persistent data management through a simple task management system.

## Overview

TaskManager provides API endpoints to create, retrieve, and update tasks. It uses FastAPI to handle HTTP requests, SQLAlchemy for database operations, and SQLite for persistent data storage.

The application follows a modular structure that separates API logic, database connectivity, and data models.

## Technology Stack

| Technology | Purpose |
|---|---|
| Python | Backend development |
| FastAPI | REST API framework |
| SQLAlchemy | Object Relational Mapping (ORM) |
| SQLite | Database management |
| Uvicorn | ASGI server |
| Swagger UI | API documentation and testing |

## Project Structure

```text
TaskManager/
│
├── backend/
│   ├── main.py
│   ├── database.py
│   └── models.py
│
├── frontend/
│
├── .gitignore
└── README.md
```

## Application Architecture

```text
       HTTP Requests
             |
             v
       FastAPI Backend
             |
             v
          SQLAlchemy
             |
             v
       SQLite Database
             |
             v
          tasks.db
```

## API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend health check |
| POST | `/tasks` | Create a new task |
| GET | `/tasks` | Retrieve all tasks |
| PUT | `/tasks/{task_id}` | Update task status |

## Database Design

The application uses SQLite for persistent storage.

**Table: `tasks`**

| Column | Data Type | Description |
|---|---|---|
| id | Integer | Unique task identifier |
| title | String | Task title |
| status | String | Task status (default: Pending) |

SQLAlchemy manages database interactions, while SQLite stores task records locally.

## Installation and Execution

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd TaskManager
```

**2. Create a virtual environment**

```bash
python -m venv venv
```

**3. Activate the environment (Windows PowerShell)**

```powershell
.\venv\Scripts\Activate.ps1
```

**4. Install dependencies**

```bash
pip install fastapi uvicorn sqlalchemy
```

**5. Start the application**

```bash
python -m uvicorn backend.main:app --reload
```

## API Documentation

FastAPI automatically generates interactive API documentation.

Once the server is running, access:

- **Swagger UI:** http://127.0.0.1:8000/docs
- **ReDoc:** http://127.0.0.1:8000/redoc