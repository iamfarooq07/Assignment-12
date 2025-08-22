class TodoList {
    constructor(tasks = []) {
        this.tasks = tasks;
    }

    addTask(task) {
        if (task) {
            this.tasks.push(task);
            console.log(`Task added: ${task}`);
        }
    }

    removeTask(task) {
        const index = this.tasks.indexOf(task);
        if (index !== -1) {
            this.tasks.splice(index, 1);
            console.log(`Task removed: ${task}`);
        } else {
            console.log(`Task not found: ${task}`);
        }
    }

    listTasks() {
        console.log("Your tasks:");
        this.tasks.forEach((task, index) => {
            console.log(`${index + 1}. ${task}`);
        });
    }
}

const myTodo = new TodoList();

myTodo.addTask("Learn JavaScript");
myTodo.addTask("Web Development");
myTodo.listTasks();

myTodo.removeTask("Learn JavaScript");
myTodo.listTasks();
