const eventStorage = {
    async load() {
        return await apiFetch('/events');
    },

    async create(eventData) {
        return await apiFetch('/events', {
            method: 'POST',
            body: JSON.stringify(eventData)
        });
    },

    async update(eventId, eventData) {
        return await apiFetch(`/events/${eventId}`, {
            method: 'PUT',
            body: JSON.stringify(eventData)
        });
    },

    async updateDate(eventId, newDate) {
        return await apiFetch(`/events/${eventId}/date`, {
            method: 'PATCH',
            body: JSON.stringify({ date: newDate })
        });
    },

    async delete(eventId) {
        return await apiFetch(`/events/${eventId}`, {
            method: 'DELETE'
        });
    }
};