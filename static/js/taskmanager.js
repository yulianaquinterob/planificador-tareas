class TaskManager {
    constructor() {
        this.tasks = [];
    }

    async initialize() {
        const loadedTasks = await taskStorage.load();
        if (!Array.isArray(loadedTasks)) {
            throw new Error('Los datos recibidos de tareas no tienen un formato válido.');
        }
        this.tasks = loadedTasks;
    }

    getAllTasks() {
        return this.tasks;
    }

    getTasksWithStatus(status) {
        return this.tasks.filter(task => task.status === status);
    }

    async addTask(taskData) {
        const createdTask = await taskStorage.create(taskData);
        if (!createdTask) return null;

        this.tasks.push(createdTask);
        taskView.renderTaskCard(createdTask);
        taskView.updateCountersBadges(this.tasks);
        return createdTask;
    }

    async updateTaskDetails(taskId, taskData) {
        const updatedTask = await taskStorage.update(taskId, taskData);
        if (!updatedTask) return null;

        this.tasks = this.tasks.map(savedTask =>
            Number(savedTask.id) === Number(taskId) ? updatedTask : savedTask
        );
        taskView.removeTaskCard(taskId);
        taskView.renderTaskCard(updatedTask);
        taskView.updateCountersBadges(this.tasks);
        return updatedTask;
    }

    async deleteTask(taskId) { 
        const deletedTask = await taskStorage.delete(taskId);
        this.tasks = this.tasks.filter(task => Number(task.id) !== Number(taskId));
        taskView.removeTaskCard(taskId);
        taskView.updateCountersBadges(this.tasks);
        return deletedTask;
        
    }
    async updateTask(taskId, status) {
        const updatedTask = await taskStorage.updateStatus(taskId, status);
        const task = this.tasks.find(t => Number(t.id) === Number(taskId));
        if (task) {
            task.status = status;
            taskView.updateCountersBadges(this.tasks);
        }
        return updatedTask;
    }

}

const taskManager = new TaskManager();// Instancia global de la clase  para que sea accesible de manera global
window.taskManager = taskManager;