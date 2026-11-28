# TaskManager

A RESTful Task Management API built using **Python, FastAPI, SQLAlchemy, and SQLite**.

## About the Project

TaskManager is a hands-on backend development project built to explore how real-world software applications are structured and how their components communicate with each other.

The project focuses on understanding backend architecture, REST API development, database integration, and data persistence through a simple task management system.

Rather than focusing only on writing code, the development process emphasizes understanding the purpose of each component, how API requests are processed, how databases interact with the backend, and how different parts of an application work together.

## Project Motivation

This project was developed as a practical learning experience to build a strong understanding of software development fundamentals, particularly:

- Understanding client-server architecture and request-response cycles.
- Learning how REST APIs are designed and implemented.
- Understanding how a backend communicates with a database.
- Exploring SQLAlchemy and Object Relational Mapping (ORM).
- Understanding data persistence and CRUD operations.
- Learning how different files and modules are organized in a backend application.
- Understanding how individual components integrate to form a working application.

## Technology Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| FastAPI | REST API development |
| SQLAlchemy | Database interaction and ORM |
| SQLite | Persistent data storage |
| Uvicorn | ASGI server |
| Swagger UI | API documentation and testing |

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
```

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

## API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend health check |
| POST | `/tasks` | Create a new task |
| GET | `/tasks` | Retrieve all tasks |
| PUT | `/tasks/{task_id}` | Update task status |

## Database

The application uses SQLite for persistent data storage, with SQLAlchemy managing database interactions.

**Table: `tasks`**

| Column | Description |
|---|---|
| id | Unique task identifier |
| title | Task title |
| status | Task status (Pending by default) |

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

**5. Run the application**

```bash
python -m uvicorn backend.main:app --reload
```

## API Documentation

Once the application is running:

- Swagger UI: http://127.0.0.1:8000/docs
- ReDoc: http://127.0.0.1:8000/redoc

---

**Key Takeaway**

TaskManager represents a practical exploration of backend engineering, focusing on understanding application architecture, API communication, database management, and the integration of different software components into a functional system.