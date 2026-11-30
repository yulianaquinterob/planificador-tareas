document.addEventListener('DOMContentLoaded', async () => {
    const token = localStorage.getItem('token');
    const storedUser = localStorage.getItem('user');

    if (!token || !storedUser) {
        window.top.location.href = './index.html';
        return;
    }

    const user = JSON.parse(storedUser);
    const greetingElement = document.getElementById('user-greeting');
    if (greetingElement) {
        greetingElement.textContent = user.name ? `Hola, ${user.name}` : 'Hola';
    }

    const logoutButton = document.getElementById('btn-logout');
    if (logoutButton) {
        logoutButton.addEventListener('click', () => {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = './index.html';
        });
    }

    if (document.getElementById('dashboard-view')) {
        try {
            window.taskManager = new TaskManager();
            await taskManager.initialize();
            taskManager.getAllTasks().forEach(task => taskView.renderTaskCard(task));
            taskView.updateCountersBadges(taskManager.getAllTasks());
            taskView.initializeDragAndDrop();
            taskForm.initialize();
        } catch (error) {
            console.error('Error al inicializar el tablero:', error);
        }
    }

    if (document.getElementById('calendar')) {
        try {
            await calendarManager.initialize();
            eventView.initialize(calendarManager);
            eventForm.initialize();
        } catch (error) {
            console.error('Error al inicializar el calendario:', error);
        }
    }
});