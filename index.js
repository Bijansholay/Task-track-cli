const args = process.argv.slice(2,5)
const fs = require("fs");

function readTask() {
    const data = fs.readFileSync("./data.json", "utf-8")
    return JSON.parse(data)
};

function writeTask() {
    fs.writeFileSync("./data.json", JSON.stringify(data, null, 2))
}
const data = readTask()
const cmd = args[0]   //cmd = command
const dd = args[1]    //dd = description
const idn = Number(args[2])
if (args == 0) {
    console.log(`  Commands available:
    node index.js list
    node index.js add <task>
    node index.js update <id> <new_task>
    node index.js delete <id>
    node index.js mark-done <id>
    node index.js mark-pending <id>`)
}
else {
    console.log(args);
    if (cmd == "list") {
        if (cmd == "list" && dd == "pending") {
            console.log(data.filter(i => i.status == "pending"));
        }
        else if (cmd == "list" && dd == "todo") {
            console.log(data.filter(i => i.status == "todo"));     //for listing task
        }
        else if (cmd == "list" && dd == "done") {
            console.log(data.filter(i => i.status == "done"));
        }
        else {
            console.log(data)
        }
    }
    else if (cmd == "add") {
        const newTask = {
            "id": data.length + 1,
            "description": dd,
            "status": "pending",
            "createdat": new Date().toLocaleString(),
            "updatedat": new Date().toLocaleString(),
        };
        data.push(newTask)
        writeTask()
        console.log(data)
    }
    else if (cmd == "update") {
        const upd = data
        const updTask = upd.find(i => i.id == idn)
        console.log(updTask)
        if (!updTask) {
            console.log("Task not found!")
        }
        else {
            updTask.description = dd;
            updTask.updatedat = new Date().toLocaleString();
            writeTask()
            console.log(data)
        }
    }
    else if (cmd == "delete") {
        // const delTask = del.find(d => d.id = dd || idn)
        data.splice((idn - 1) || (dd - 1), 1)
        writeTask()
        console.log("Deleted Successfully!")
        console.log(data)
    }
    else if (cmd == "mark-done") {
        const doneTask = data.find(i => i.id == idn)
        if (!doneTask) {
            console.log("Task not found!")
        }
        else {
            doneTask.status = "done";
            doneTask.updatedat = new Date().toLocaleString();
            writeTask()
            console.log(data)
        }
    }
    else if (cmd == "mark-pending") {
        const doneTask = data.find(i => i.id == idn)
        if (!doneTask) {
            console.log("Task not found!")
        }
        else {
            doneTask.status = "pending";
            doneTask.updatedat = new Date().toLocaleString();
            writeTask()
            console.log(data)
        }
    }

else {
    console.log(`Invalid Command!`)
}
}

