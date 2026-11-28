from fastapi import FastAPI, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy.orm import Session

from backend.database import engine, Base, get_db
from backend import models

app = FastAPI()

Base.metadata.create_all(bind=engine)


class TaskCreate(BaseModel):
    title: str

class TaskUpdate(BaseModel):
    status: str

@app.get("/")
def home():
    return {"message": "Task Manager Backend"}


@app.post("/tasks")
def create_task(task: TaskCreate, db: Session = Depends(get_db)):
    new_task = models.Task(title=task.title)

    db.add(new_task)
    db.commit()
    db.refresh(new_task)

    return {
        "message": "Task saved successfully",
        "id": new_task.id,
        "title": new_task.title,
        "status": new_task.status
    }


@app.get("/tasks")
def get_tasks(db: Session = Depends(get_db)):
    tasks = db.query(models.Task).all()

    return [
        {
            "id": task.id,
            "title": task.title,
            "status": task.status
        }
        for task in tasks
    ]

@app.put("/tasks/{task_id}")
def update_task(
    task_id: int,
    task: TaskUpdate,
    db: Session = Depends(get_db)
):
    db_task = db.query(models.Task).filter(
        models.Task.id == task_id
    ).first()

    if db_task is None:
        raise HTTPException(status_code=404, detail="Task not found")

    db_task.status = task.status

    db.commit()
    db.refresh(db_task)

    return {
        "message": "Task updated",
        "id": db_task.id,
        "title": db_task.title,
        "status": db_task.status
    }