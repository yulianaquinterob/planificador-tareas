const taskStorage = {
    async load() {
        const tasks = await apiFetch('/tasks');
        return tasks || [];
    },

    async create(taskData) {
        return await apiFetch('/tasks', {
            method: 'POST',
            body: JSON.stringify(taskData)
        });
    },

    async update(taskId, taskData) {
        return await apiFetch(`/tasks/${taskId}`, {
            method: 'PUT',
            body: JSON.stringify(taskData)
        });
    },

    async updateStatus(taskId, status) {
        return await apiFetch(`/tasks/${taskId}/status`, {
            method: 'PATCH',
            body: JSON.stringify({ status })
        });
    },

    async delete(taskId) {
        await apiFetch(`/tasks/${taskId}`, {
            method: 'DELETE'
        });
    }
};
