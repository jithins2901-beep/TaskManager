
const API_URL = "http://127.0.0.1:8000/tasks";

// GET: Load all tasks


async function loadTasks() {
    const taskList = document.getElementById("taskList");

    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Unable to fetch tasks");
        }

        const tasks = await response.json();
        
        // Show completed tasks first, pending tasks afterward
        tasks.sort((a, b) => {
            if (a.status === "Completed" && b.status !== "Completed") return -1;
            if (a.status !== "Completed" && b.status === "Completed") return 1;
            return 0;
        });

        taskList.innerHTML = "";

        if (tasks.length === 0) {
            taskList.innerHTML =
                "<p class='empty-message'>No tasks yet. Add your first task!</p>";
            return;
        }

        tasks.forEach(task => {
            const li = document.createElement("li");

            const title = document.createElement("span");
            title.textContent = task.title;
            title.className = "task-title";

            const status = document.createElement("span");
            status.textContent = task.status;
            status.className = task.status === "Completed"
                ? "status completed"
                : "status pending";

            const updateButton = document.createElement("button");
            updateButton.textContent =
                task.status === "Completed" ? "Mark Pending" : "Complete";
            updateButton.onclick = () => updateTask(task.id, task.status);

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.onclick = () => deleteTask(task.id);

            li.append(title, status, updateButton, deleteButton);
            taskList.appendChild(li);
        });

    } catch (error) {
        console.error("Error:", error);

        taskList.innerHTML =
            "<p class='error-message'>Unable to connect to the server. Please try again.</p>";
    }
}



// POST: Add a new task

async function addTask() {
    const input = document.getElementById("taskTitle");
    const title = input.value.trim();

    if (!title) {
        alert("Please enter a task");
        return;
    }

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ title })
        });

        if (!response.ok) {
            throw new Error("Unable to add task");
        }

        input.value = "";
        await loadTasks();

    } catch (error) {
        alert("Failed to add task. Please try again.");
        console.error(error);
    }
}

async function updateTask(id, currentStatus) {
    const newStatus =
        currentStatus === "Completed" ? "Pending" : "Completed";

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ status: newStatus })
        });

        if (!response.ok) {
            throw new Error("Unable to update task");
        }

        await loadTasks();

    } catch (error) {
        alert("Failed to update task.");
        console.error(error);
    }
}

async function deleteTask(id) {
    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Unable to delete task");
        }

        await loadTasks();

    } catch (error) {
        alert("Failed to delete task.");
        console.error(error);
    }
}


// Load tasks when page opens
loadTasks();
