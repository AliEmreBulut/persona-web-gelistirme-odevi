import { useState, useEffect } from 'react';
import type { IEvent } from '../Interfaces/event.interface';
import EventForm from '../Components/EventForm';
import EventList from '../Components/EventList';

export default function EventDashboard() {
    const [events, setEvents] = useState<IEvent[]>([]);

    useEffect(() => {
        const savedEvents = localStorage.getItem('letsmeet_events');
        if (savedEvents) {
            setEvents(JSON.parse(savedEvents));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('letsmeet_events', JSON.stringify(events));
    }, [events]);

    const addEvent = (newEvent: IEvent) => {
        setEvents([...events, newEvent]);
    };

    const deleteEvent = (id: string) => {
        const updatedEvents = events.filter(event => event.id !== id);
        setEvents(updatedEvents);
    };

    const updateEvent = (updatedEvent: IEvent) => {
        const updatedList = events.map(event =>
            event.id === updatedEvent.id ? updatedEvent : event
        );
        setEvents(updatedList);
    };

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-5xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">
                    Let's Meet - Etkinlik Yönetimi
                </h1>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-white p-6 rounded border">
                        <h2 className="text-xl font-semibold mb-6">Yeni Etkinlik</h2>
                        <EventForm onAdd={addEvent} />
                    </div>

                    <div className="md:col-span-2 bg-white p-6 rounded border">
                        <h2 className="text-xl font-semibold mb-4">Yaklaşan Etkinlikler</h2>
                        <EventList events={events} onDelete={deleteEvent} onUpdate={updateEvent} />
                    </div>
                </div>
            </div>
        </div>
    );
}