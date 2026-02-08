# Task Tracker CLI

A lightweight Node.js Command Line Interface (CLI) application to manage your tasks directly from the terminal. Data is persisted locally in a `data.json` file.

## 🚀 Features
* **Create**: Add tasks with automatic timestamps.
* **Read**: List all tasks or filter by status (todo, pending, done).
* **Update**: Edit task descriptions or toggle completion status.
* **Delete**: Remove tasks from your list by ID.

---

## 💻 Usage Commands

Here is a quick reference for all available commands. Replace `<id>` with the task number and `<task>` with your text.

| Action | Command |
| :--- | :--- |
| **Help** | `node index.js` |
| **Add Task** | `node index.js add "My new task"` |
| **List All** | `node index.js list` |
| **List Pending** | `node index.js list pending` |
| **List Done** | `node index.js list done` |
| **Update Task** | `node index.js update <id> "Updated task description"` |
| **Mark Done** | `node index.js mark-done <id>` |
| **Mark Pending** | `node index.js mark-pending <id>` |
| **Delete Task** | `node index.js delete <id>` |

---

## 🛠️ Setup & Installation

1. **Clone the Repo**
   ```bash
   git clone [https://github.com/yourusername/task-tracker-cli.git](https://github.com/yourusername/task-tracker-cli.git)
   cd task-tracker-cli