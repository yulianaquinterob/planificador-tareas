class CalendarManager {
    constructor() {
        this.events = [];
        this.calendar = null;
    }

    async initialize() {
        const loadedEvents = await eventStorage.load();
        if (!Array.isArray(loadedEvents)) {
            throw new Error('Los datos recibidos de eventos no tienen un formato válido.');
        }
        this.events = loadedEvents;
    }

    async addEvent(eventData) {
        const createdEvent = await eventStorage.create(eventData);
        if (!createdEvent) return null;

        this.events.push(createdEvent);
        if (this.calendar) {
            this.calendar.addEvent(this.toCalendarEvent(createdEvent));
        }
        return createdEvent;
    }

    async deleteEvent(eventId) {
        await eventStorage.delete(eventId);
        this.events = this.events.filter(
            event => Number(event.id) !== Number(eventId)
        );

        if (this.calendar) {
            const calendarEvent = this.calendar.getEventById(String(eventId));
            if (calendarEvent) calendarEvent.remove();
        }
    }

    async updateEvent(eventId, eventData) {
        const updatedEvent = await eventStorage.update(eventId, eventData);
        if (!updatedEvent) return null;

        this.events = this.events.map(
            savedEvent => Number(savedEvent.id) === Number(eventId) ? updatedEvent : savedEvent
        );

        if (this.calendar) {
            this.calendar.getEventById(String(eventId))?.remove();
            this.calendar.addEvent(this.toCalendarEvent(updatedEvent));
        }

        return updatedEvent;
    }

    async updateEventDate(eventId, newDate) {
        const updatedEvent = await eventStorage.updateDate(eventId, newDate);
        if (!updatedEvent) return null;

        this.events = this.events.map(
            savedEvent => Number(savedEvent.id) === Number(eventId) ? updatedEvent : savedEvent
        );
        return updatedEvent;
    }

    toCalendarEvent(event) {
        const normalizedTime = (event.time || '').slice(0, 5);
        const hasValidTime = /^([01]\d|2[0-3]):[0-5]\d$/.test(normalizedTime);
        return {
            id: String(event.id),
            title: event.title,
            start: hasValidTime ? `${event.date}T${normalizedTime}:00` : event.date,
            allDay: !hasValidTime
        };
    }
}

const calendarManager = new CalendarManager();
window.calendarManager = calendarManager;
